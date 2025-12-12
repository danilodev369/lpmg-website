import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, Settings, BarChart3, Clock } from 'lucide-react';

const Challenges = () => {
  const challenges = [
    {
      icon: AlertCircle,
      title: 'Corrosão e Baixa Durabilidade',
      description: 'Seus produtos perdem valor rapidamente ou não atendem às expectativas de vida útil?',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: TrendingDown,
      title: 'Qualidade Inconsistente',
      description: 'A falta de padronização no tratamento de superfície compromete a reputação da sua marca?',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: Settings,
      title: 'Desafio da Transformação',
      description: 'Sua empresa precisa dar o salto?',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: BarChart3,
      title: 'Falta de Visibilidade e Controle',
      description: 'Você luta para ter dados em tempo real sobre o processo de suas peças?',
      color: 'from-purple-500 to-pink-500'
    },
  
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sua Indústria Enfrenta Estes Desafios?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Se você se identifica com algum destes pontos, a LPMG tem a solução:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full border border-gray-100 overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${challenge.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${challenge.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <challenge.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-900 transition-colors">
                  {challenge.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {challenge.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Challenges;

