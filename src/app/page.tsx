import dynamic from 'next/dynamic';
import BootScreen from '@/components/BootScreen';
import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';
import Marquee from '@/components/Marquee';
import Hero from '@/components/sections/Hero';
import StoryTimeline from '@/components/sections/StoryTimeline';
import Services from '@/components/sections/Services';
import Projects from '@/components/sections/Projects';
import SkillsOrbit from '@/components/sections/SkillsOrbit';
import FirstClientOffer from '@/components/sections/FirstClientOffer';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

// Three.js scene loaded only on client (no SSR — saves ~600KB initial JS)
const SceneCanvas = dynamic(() => import('@/components/SceneCanvas'), {
  ssr: false,
  loading: () => null,
});

export default function HomePage() {
  return (
    <>
      <BootScreen />
      <SceneCanvas />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <StoryTimeline />
        <Services />
        <Projects />
        <SkillsOrbit />
        <FirstClientOffer />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
