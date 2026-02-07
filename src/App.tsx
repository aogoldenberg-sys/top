import { Navigation } from '@/components/Navigation';
import { ChatBot } from '@/components/ChatBot';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { UTP } from '@/sections/UTP';
import { ComplexCases } from '@/sections/ComplexCases';
import { Process } from '@/sections/Process';
import { Services } from '@/sections/Services';
import { Cases } from '@/sections/Cases';
import { Team } from '@/sections/Team';
import { CTA } from '@/sections/CTA';
import { Blog } from '@/sections/Blog';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <Hero />
        <UTP />
        <ComplexCases />
        <Process />
        <Services />
        <Cases />
        <Team />
        <CTA />
        <Blog />
      </main>
      
      <Footer />
      <ChatBot />
    </div>
  );
}

export default App;
