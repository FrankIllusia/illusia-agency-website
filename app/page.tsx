import Hero from './components/Hero';
import LogoParallax from './components/LogoParallax';
import Work from './components/Work';
import ParallaxVideo from './components/ParallaxVideo';
import Clients from './components/Clients';
import Services from './components/Services';
import AISection from './components/AISection';
import About from './components/About';
import Team from './components/Team';
import SectionLink from './components/SectionLink';
import StatementBand from './components/StatementBand';

export default function Home() {
  return (
    <>
      <Hero />
      <LogoParallax />
      <About />
      <SectionLink href="/about" label="About us" />
      <StatementBand />
      <Work />
      <SectionLink href="/work" label="See all work" />
      <ParallaxVideo />
      <Clients />
      <Services />
      <SectionLink href="/services" label="See all services" />
      <AISection />
      <Team />
      <SectionLink href="/team" label="Meet the team" />
    </>
  );
}
