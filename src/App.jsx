
import { Navbar } from './components/Navbar';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-neutral-50 selection:bg-indigo-100 selection:text-indigo-900 font-sans text-neutral-900">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
