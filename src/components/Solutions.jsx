import { motion } from 'framer-motion';
import { Award, Microscope, TestTube, Leaf, Zap, CheckCircle } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      icon: Award,
      title: 'Qualidade Certificada e Inovação Tecnológica',
      description: 'Nosso laboratório de ponta, equipado com Fischerscope X-Ray 215 e Fischer Phascope, garante medições rigorosas e precisão milimétrica. Cada lote é monitorado e acompanhado de certificado de qualidade.',
      highlight: 'Mais de 8 anos de experiência',
      image: '🔬'
    },
    {
      icon: TestTube,
      title: 'Resistência Comprovada: Teste Salt Spray',
      description: 'Submetemos nossos revestimentos ao rigoroso Teste Salt Spray, simulando condições extremas para comprovar a máxima resistência à corrosão.',
      highlight: 'Proteção contra ambientes agressivos',
      image: '🛡️'
    },
    {
      icon: Leaf,
      title: 'Sustentabilidade e Responsabilidade Ambiental',
      description: 'Somos pioneiros em sustentabilidade. Contamos com estação própria de tratamento de efluentes, utilizamos energia solar e queima de biomassa para aquecimento.',
      highlight: 'Qualidade com responsabilidade',
      image: '🌱'
    },
    {
      icon: Zap,
      title: 'Agilidade e Versatilidade',
      description: 'Nossas linhas de produção – Automática, Semi-Automática e Manual – garantem o melhor prazo do mercado e flexibilidade para atender desde grandes volumes até peças complexas.',
      highlight: 'Melhor prazo do mercado',
      image: '⚡'
    }
  ];

  const features = [
    'Revestimento de 5 a 21 micras',
    'Capacidade para grandes volumes',
    'Flexibilidade para peças fora do padrão',
    'Certificado de qualidade em cada lote',
    'Equipamentos de alta precisão',
    'Processo sustentável'
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            A Solução LPMG: <span className="text-blue-900">Excelência Integrada</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Na LPMG, a qualidade é inegociável. Com mais de 8 anos de experiência, somos referência em zincagem, garantindo durabilidade, resistência e acabamento impecável para seus componentes.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full border border-gray-100 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 text-8xl opacity-5 group-hover:opacity-10 transition-opacity">
                  {solution.image}
                </div>

                {/* Icon */}
                <div className="inline-flex p-4 rounded-xl bg-blue-900 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <solution.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {solution.title}
                </h3>
                
                <div className="inline-block bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  {solution.highlight}
                </div>

                <p className="text-gray-600 leading-relaxed">
                  {solution.description}
                </p>

                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-900 to-blue-600 group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl shadow-2xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            Por Que Escolher a LPMG?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all"
              >
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solutions;

