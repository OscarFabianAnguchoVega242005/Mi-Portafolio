export interface Env {
  GITHUB_TOKEN?: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  fork: boolean;
  private: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  stargazers_count: number;
}

interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile';
}

const GITHUB_USERNAME = 'OscarFabianAnguchoVega242005';
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;

function mapRepoToProject(repo: GitHubRepo): Project {
  const language = repo.language || 'Unknown';
  const topics = repo.topics || [];
  
  const techSet = new Set<string>();
  if (language) techSet.add(language);
  topics.forEach(t => techSet.add(t));
  
  const technologies = Array.from(techSet).slice(0, 8);
  
  let category: Project['category'] = 'frontend';
  const nameLower = repo.name.toLowerCase();
  const descLower = (repo.description || '').toLowerCase();
  
  if (topics.includes('flutter') || topics.includes('dart') || language === 'Dart' || 
      nameLower.includes('flutter') || nameLower.includes('mobile') || nameLower.includes('app')) {
    category = 'mobile';
  } else if (topics.includes('backend') || topics.includes('api') || topics.includes('server') ||
             topics.includes('node') || topics.includes('express') || topics.includes('nestjs') ||
             descLower.includes('backend') || descLower.includes('api') || descLower.includes('servidor')) {
    category = 'backend';
  } else if (topics.includes('fullstack') || topics.includes('full-stack') ||
             (technologies.some(t => ['node', 'express', 'python', 'django', 'php', 'laravel', 'java', 'spring'].includes(t.toLowerCase())) &&
              technologies.some(t => ['react', 'vue', 'angular', 'html', 'css', 'javascript', 'typescript'].includes(t.toLowerCase())))) {
    category = 'fullstack';
  }
  
  const featured = repo.stargazers_count > 0 || 
                   topics.includes('featured') || 
                   ['tienda', 'aura', 'dulce', 'umbral'].some(kw => nameLower.includes(kw));
  
  const shortDescription = repo.description 
    ? (repo.description.length > 100 ? repo.description.slice(0, 100) + '...' : repo.description)
    : `Proyecto ${repo.name} - ${language}`;
  
  const description = repo.description 
    ? `${repo.description}. Desarrollado con ${technologies.join(', ')}.`
    : `Proyecto ${repo.name} desarrollado con ${technologies.join(', ')}.`;
  
  return {
    id: repo.id.toString(),
    title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    description,
    shortDescription,
    technologies,
    image: `/projects/${repo.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.jpg`,
    githubUrl: repo.html_url,
    liveUrl: repo.homepage || undefined,
    featured,
    category,
  };
}

const MAX_PAGES = 10;
// TTL de la caché del edge (Cache API). Evita agotar la cuota de GITHUB_TOKEN.
const EDGE_CACHE_TTL_SECONDS = 600;
const CLIENT_CACHE_CONTROL = 'public, max-age=300, stale-while-revalidate=600';

// Tipos mínimos de la Cache API de Cloudflare (caches.default no está en lib.dom).
interface EdgeContext {
  request: Request;
  env: Env;
  waitUntil?: (promise: Promise<unknown>) => void;
}

function edgeCache(): Cache | null {
  const storage = (globalThis as { caches?: CacheStorage & { default?: Cache } }).caches;
  return storage?.default ?? null;
}

async function fetchAllRepos(env: Env): Promise<{ repos: GitHubRepo[]; complete: boolean }> {
  const allRepos: GitHubRepo[] = [];
  const perPage = 100;

  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'Portfolio-App',
  };

  if (env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${env.GITHUB_TOKEN}`;
  }

  for (let page = 1; page <= MAX_PAGES; page++) {
    const response = await fetch(`${GITHUB_API}?sort=updated&per_page=${perPage}&page=${page}&type=public`, {
      headers,
    });

    if (!response.ok) {
      console.error(`GitHub API error (page ${page}):`, response.status);
      return { repos: allRepos, complete: false };
    }

    const repos: GitHubRepo[] = await response.json();
    allRepos.push(...repos);

    if (repos.length < perPage) {
      return { repos: allRepos, complete: true };
    }
  }

  return { repos: allRepos, complete: true };
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequestGet(context: EdgeContext) {
  const cache = edgeCache();
  // Clave de caché fija (sin query string): ?foo=123 no puede saltarse la caché y gastar la cuota.
  const cacheKey = new Request(new URL('/api/github-projects', context.request.url).toString(), { method: 'GET' });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) {
      const hit = new Response(cached.body, cached);
      hit.headers.set('Cache-Control', CLIENT_CACHE_CONTROL);
      hit.headers.set('X-Edge-Cache', 'HIT');
      return hit;
    }
  }

  try {
    const { repos, complete } = await fetchAllRepos(context.env);

    if (!complete && repos.length === 0) {
      return new Response(JSON.stringify({ error: 'GitHub API no disponible' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...corsHeaders },
      });
    }

    const projects = repos
      .filter(repo => !repo.fork && !repo.private)
      .map(mapRepoToProject)
      .sort((a, b) => {
        if (a.featured !== b.featured) return b.featured ? 1 : -1;
        return 0;
      });

    const body = JSON.stringify({ projects, total: projects.length, source: 'github-api' });

    // Solo se guardan en caché respuestas completas.
    if (cache && complete) {
      const toCache = new Response(body, {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': `public, max-age=${EDGE_CACHE_TTL_SECONDS}`,
          ...corsHeaders,
        },
      });
      const put = cache.put(cacheKey, toCache).catch((error: unknown) => console.error('Cache put failed:', error));
      if (context.waitUntil) context.waitUntil(put);
      else await put;
    }

    return new Response(body, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': complete ? CLIENT_CACHE_CONTROL : 'no-store',
        'X-Edge-Cache': 'MISS',
        ...corsHeaders,
      },
    });
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...corsHeaders },
    });
  }
}
