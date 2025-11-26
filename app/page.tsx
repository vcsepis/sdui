import Hero from './components/Hero';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Features />
      <SocialProof />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
