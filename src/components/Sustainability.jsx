import { motion } from 'framer-motion';
import { Leaf, Droplets, Sun, Recycle } from 'lucide-react';

const Sustainability = () => {
  const initiatives = [
    {
      icon: Droplets,
      title: 'Estação de Tratamento de Efluentes',
      description: 'Contamos com estação própria de tratamento de efluentes, garantindo o descarte correto dos resíduos e proteção dos recursos hídricos.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Sun,
      title: 'Energia Solar',
      description: 'Utilizamos placas de energia solar para reduzir nossa pegada de carbono e promover o uso de energia limpa e renovável.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Recycle,
      title: 'Queima de Biomassa',
      description: 'Utilizamos queima de biomassa para o aquecimento dos banhos metálicos, uma alternativa sustentável e eficiente.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="sustainability" className="py-20 bg-gradient-to-b from-green-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <motion.div
          className="absolute top-20 left-20 text-9xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          🌿
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-20 text-9xl"
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          ♻️
        </motion.div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center space-x-3 bg-green-100 px-6 py-3 rounded-full mb-6">
            <Leaf className="w-6 h-6 text-green-700" />
            <span className="text-green-700 font-bold text-lg">SUSTENTABILIDADE</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Compromisso com o <span className="text-green-700">Meio Ambiente</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos pioneiros em sustentabilidade no setor de galvanoplastia. Qualidade com responsabilidade para um futuro mais verde.
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full relative overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${initiative.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${initiative.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <initiative.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {initiative.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {initiative.description}
                </p>

                {/* Bottom Decoration */}
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${initiative.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 rounded-3xl shadow-2xl p-12 text-white text-center relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex p-6 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <Leaf className="w-16 h-16" />
            </motion.div>

            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Qualidade que Respeita o Planeta
            </h3>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Na LPMG, acreditamos que excelência técnica e responsabilidade ambiental caminham juntas. Cada processo é pensado para minimizar impactos e maximizar resultados.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sustainability;

