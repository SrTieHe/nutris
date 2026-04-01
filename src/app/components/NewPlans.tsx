import { Check, Sparkles } from 'lucide-react';

export function NewPlans() {
  const plans = [
    {
      name: 'Essencial',
      subtitle: 'Para começar sua transformação',
      price: '149',
      features: [
        'Consulta inicial (60min)',
        'Plano alimentar personalizado',
        '1 consulta de retorno/mês',
        'Suporte via WhatsApp',
        'Material educativo digital',
        'Ajustes mensais do plano'
      ],
      popular: false
    },
    {
      name: 'Premium',
      subtitle: 'O mais completo',
      price: '249',
      features: [
        'Tudo do plano Essencial',
        '2 consultas de retorno/mês',
        'Receituário personalizado',
        'Suporte prioritário',
        'Grupo VIP exclusivo',
        'Lista de compras semanal',
        'Acompanhamento detalhado'
      ],
      popular: true
    },
    {
      name: 'VIP',
      subtitle: 'Acompanhamento total',
      price: '439',
      features: [
        'Tudo do plano Premium',
        'Bioimpedância inclusa',
        'Retornos ilimitados',
        'Consultoria de treino',
        'Plano de suplementação',
        'Videochamadas semanais',
        'Cardápio diário detalhado',
        'Relatório mensal completo',
        'Acesso vitalício ao conteúdo'
      ],
      popular: false
    }
  ];

  const handleClick = (planName: string, price: string) => {
    const message = `Oi! Me interessei pelo plano ${planName} de R$ ${price} e quero saber mais informacoes.`;
    window.open(`https://wa.me/5516993393108?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleGeneralClick = () => {
    window.open('https://wa.me/5516993393108?text=Oi! Quero saber mais sobre os planos.', '_blank');
  };

  return (
    <section id="plans" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            PLANOS
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Invista na sua <span className="text-green-600">melhor versão</span>
          </h2>
          <p className="text-lg text-gray-600">
            Escolha o plano ideal para seus objetivos. Todos incluem acompanhamento profissional e suporte dedicado.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-green-600 to-green-700 text-white shadow-2xl scale-105 border-4 border-green-400'
                  : 'bg-white text-gray-900 shadow-lg hover:shadow-2xl border-2 border-gray-100'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    MAIS POPULAR
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.popular ? 'text-green-100' : 'text-gray-600'}`}>
                  {plan.subtitle}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className={`text-lg ${plan.popular ? 'text-green-100' : 'text-gray-600'}`}>R$</span>
                  <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-lg ${plan.popular ? 'text-green-100' : 'text-gray-600'}`}>/mês</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular ? 'bg-green-500' : 'bg-green-100'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-green-600'}`} />
                    </div>
                    <span className={`text-sm ${plan.popular ? 'text-white' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleClick(plan.name, plan.price)}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular
                    ? 'bg-white text-green-600 hover:bg-green-50 shadow-lg'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Clique Aqui
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Dúvidas sobre qual plano escolher?{' '}
            <button onClick={handleGeneralClick} className="text-green-600 font-semibold hover:underline">
              Fale comigo no WhatsApp
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}