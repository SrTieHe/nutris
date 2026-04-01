import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function NewFooter() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Stefany Savelli</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Nutricionista especializada em emagrecimento saudável, nutrição esportiva e reeducação alimentar. 
              Transformando vidas através da alimentação consciente.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-green-400 transition-colors">Início</a></li>
              <li><a href="#about" className="hover:text-green-400 transition-colors">Sobre</a></li>
              <li><a href="#services" className="hover:text-green-400 transition-colors">Serviços</a></li>
              <li><a href="#plans" className="hover:text-green-400 transition-colors">Planos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contato</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>(16) 99339-3108</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>contato@stefanysavelli.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 Stefany Savelli - Nutricionista CRN 78081/P. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
