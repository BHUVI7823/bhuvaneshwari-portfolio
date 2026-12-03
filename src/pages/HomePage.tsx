import { Hero } from '../components/Hero';
import { Achievements } from '../components/Achievements';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Certifications } from '../components/Certifications';
import { Education } from '../components/Education';
import { Contact } from '../components/Contact';

export function HomePage() {
  return (
    <main>
      <Hero />
      <Achievements />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
    </main>
  );
}
