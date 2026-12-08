import { lazy, Suspense } from 'react';
import { CursorGlow } from './components/ui/CursorGlow';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { Hero } from './sections/Hero';
import { useCursorTracker } from './hooks/useCursorTracker';

const About = lazy(() =>
  import('./sections/About').then((m) => ({ default: m.About }))
);
const Education = lazy(() =>
  import('./sections/Education').then((m) => ({ default: m.Education }))
);
const Skills = lazy(() =>
  import('./sections/Skills').then((m) => ({ default: m.Skills }))
);
const CoreJava = lazy(() =>
  import('./sections/CoreJava').then((m) => ({ default: m.CoreJava }))
);
const Projects = lazy(() =>
  import('./sections/Projects').then((m) => ({ default: m.Projects }))
);
const Experience = lazy(() =>
  import('./sections/Experience').then((m) => ({ default: m.Experience }))
);
const Certifications = lazy(() =>
  import('./sections/Certifications').then((m) => ({ default: m.Certifications }))
);
const Contact = lazy(() =>
  import('./sections/Contact').then((m) => ({ default: m.Contact }))
);

export default function App() {
  const pointerRef = useCursorTracker();

  return (
    <SmoothScroll>
      <div className="bg-grid-overlay" aria-hidden="true" />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero pointerRef={pointerRef} />
        <Suspense fallback={null}>
          <About />
          <Education />
          <Skills />
          <CoreJava />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
