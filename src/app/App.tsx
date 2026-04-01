import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { NewHero } from './components/NewHero';
import { About } from './components/About';
import { Services } from './components/Services';
import { NewPlans } from './components/NewPlans';
import { NewFooter } from './components/NewFooter';

export default function App() {
  useEffect(() => {
    document.title = 'Nutrição com Stefany';
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <NewHero />
      <About />
      <Services />
      <NewPlans />
      <NewFooter />
    </div>
  );
}
