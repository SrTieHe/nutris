import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <img src="/logo.jpeg" alt="Stefany Savelli Logo" className="h-16 w-auto object-contain" />
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('home')} className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Início
            </button>
            <button onClick={() => scrollTo('about')} className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Sobre
            </button>
            <button onClick={() => scrollTo('services')} className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Serviços
            </button>
            <button onClick={() => scrollTo('plans')} className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Planos
            </button>
            <button 
              onClick={() => scrollTo('plans')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Começar Agora
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-100">
            <button onClick={() => scrollTo('home')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded-lg">
              Início
            </button>
            <button onClick={() => scrollTo('about')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded-lg">
              Sobre
            </button>
            <button onClick={() => scrollTo('services')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded-lg">
              Serviços
            </button>
            <button onClick={() => scrollTo('plans')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded-lg">
              Planos
            </button>
            <button 
              onClick={() => scrollTo('plans')}
              className="block w-full bg-green-600 text-white px-4 py-3 rounded-lg font-medium"
            >
              Começar Agora
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}