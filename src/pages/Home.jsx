import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Achievements from '../sections/Achievements';
import Education from '../sections/Education';
import Certifications from '../sections/Certifications';
import GitHub from '../sections/GitHub';
import Resume from '../sections/Resume';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Education />
      <Certifications />
      <GitHub />
      <Resume />
      <Contact />
    </main>
  );
}
