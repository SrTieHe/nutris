import { Utensils, Activity, Brain, Users, Apple, Dumbbell } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Utensils,
      title: 'Plano Alimentar Personalizado',
      description: 'Cardápio completo adaptado às suas necessidades, preferências e rotina diária.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Activity,
      title: 'Avaliação Nutricional',
      description: 'Análise completa da composição corporal e estado nutricional atual.',
      color: 'from-green-600 to-green-700'
    },
    {
      icon: Brain,
      title: 'Reeducação Alimentar',
      description: 'Transforme sua relação com a comida de forma natural e duradoura.',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: Users,
      title: 'Acompanhamento Contínuo',
      description: 'Suporte constante via WhatsApp e consultas de retorno regulares.',
      color: 'from-green-600 to-emerald-700'
    },
    {
      icon: Apple,
      title: 'Nutrição Esportiva',
      description: 'Otimize sua performance e recuperação com estratégias nutricionais.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Dumbbell,
      title: 'Emagrecimento Saudável',
      description: 'Perca peso de forma sustentável, sem dietas restritivas ou milagrosas.',
      color: 'from-emerald-600 to-green-700'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            SERVIÇOS
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Como posso <span className="text-green-600">ajudar você</span>
          </h2>
          <p className="text-lg text-gray-600">
            Serviços especializados para atender suas necessidades e objetivos específicos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 group border border-gray-100"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
