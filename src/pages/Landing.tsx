import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import TimelineSection from '../components/TimelineSection';
import FeaturesSection from '../components/FeaturesSection';
import StakeholdersSection from '../components/StakeholdersSection';
import ArchitectureSection from '../components/ArchitectureSection';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <TimelineSection />
        <FeaturesSection />
        <StakeholdersSection />
        <ArchitectureSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
