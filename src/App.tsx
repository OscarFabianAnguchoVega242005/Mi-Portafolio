import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About, Projects, Security, Skills } from './components/Sections';
import { Contact, Footer } from './components/Contact';

export default function App() {
  return (
    <>
      <a href="#sobre-mi" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Security />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
