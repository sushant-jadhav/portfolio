import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSkills } from './components/ExperienceSkills';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProfileIntro } from './components/ProfileIntro';
import { ProjectShowcase } from './components/ProjectShowcase';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WorkingApproach } from './components/WorkingApproach';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#efeeea] text-[#141413]">
        <Header />
        <main>
          <Hero />
          <ProfileIntro />
          <ProjectShowcase />
          <About />
          <ExperienceSkills />
          <Services />
          <WorkingApproach />
          <Testimonials />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
