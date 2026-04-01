import { Sparkles, Heart, Trophy, Shield } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Cuidado Personalizado',
      description: 'Cada paciente é único e merece um plano feito sob medida.'
    },
    {
      icon: Trophy,
      title: 'Resultados Reais',
      description: 'Foco em mudanças sustentáveis que transformam vidas.'
    },
    {
      icon: Shield,
      title: 'Baseado em Ciência',
      description: 'Métodos comprovados e atualizados constantemente.'
    },
    {
      icon: Sparkles,
      title: 'Bem-Estar Total',
      description: 'Saúde física e mental caminham juntas.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Por que escolher a <span className="text-green-600">Stefany Savelli?</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Como nutricionista especializada, meu compromisso é ajudar você a conquistar uma relação saudável com a comida, 
            alcançando seus objetivos de forma equilibrada e sem restrições extremas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <value.icon className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote Section */}
        <div className="mt-20 bg-gradient-to-br from-green-600 to-green-700 rounded-3xl p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <svg className="w-12 h-12 mx-auto mb-6 opacity-50" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
            </svg>
            <p className="text-2xl lg:text-3xl font-medium leading-relaxed mb-6">
              "Acredito que a nutrição vai além de dietas. É sobre criar um estilo de vida sustentável que você ama, 
              respeitando seu corpo e suas escolhas."
            </p>
            <div className="text-green-100 font-medium">
              — Stefany Savelli, Nutricionista
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
