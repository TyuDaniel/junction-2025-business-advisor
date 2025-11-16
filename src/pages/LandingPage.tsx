import Hero from '../components/Landing/Hero';
import HowItWorks from '../components/Landing/HowItWorks';
import WhoIsThisFor from '../components/Landing/WhoIsThisFor';
import ImageSection from '../components/Landing/ImageSection';

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <HowItWorks />
      <WhoIsThisFor />
      <ImageSection />
    </div>
  );
}

