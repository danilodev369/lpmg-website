import { motion } from 'framer-motion';
import { Droplet, Scissors, Layers, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Services = () => {
  const services = [
    {
      icon: Droplet,
      title: 'Zincagem Eletrolítica',
      description: 'Revestimento que proporciona excelente resistência à corrosão e desgastes, com camadas variando de 5 a 21 micras.',
      features: [
        'Linhas Automática, Semi-Automática e Manual',
        'Capacidade para grandes volumes',
        'Flexibilidade para peças complexas',
        'Certificado de qualidade'
      ],
      gradient: 'from-blue-600 to-cyan-600',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Scissors,
      title: 'Corte a Laser de Alta Precisão',
      description: 'Tecnologia de ponta para corte de diversos metais com velocidade, versatilidade e qualidade superior.',
      features: [
        'Cortes até 19mm de espessura',
        'Mesa de 3m x 1,5m',
        'Aço inox, carbono, alumínio, latão, cobre',
        'Alta precisão e acabamento superior'
      ],
      gradient: 'from-orange-600 to-red-600',
      bgGradient: 'from-orange-50 to-red-50'
    },
    {
      icon: Layers,
      title: 'Dobra CNC Inteligente',
      description: 'Dobras metálicas com alta precisão e repetibilidade para peças grandes e espessas.',
      features: [
        'Capacidade até 200 toneladas',
        'Comprimento até 3,2 metros',
        'Precisão e consistência',
        'Versatilidade para diversos metais'
      ],
      gradient: 'from-purple-600 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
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
            Nossos <span className="text-blue-900">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções completas para tratamento de superfícies e manufatura, otimizando sua cadeia de suprimentos com tecnologia e precisão.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden h-full border border-gray-100">
                {/* Header with Gradient */}
                <div className={`bg-gradient-to-br ${service.gradient} p-8 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
                  
                  <div className="relative z-10">
                    <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient} flex-shrink-0`} />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button - REMOVIDO CONFORME SOLICITADO */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 rounded-3xl shadow-2xl p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">
            Pronto para Transformar Sua Produção?
          </h3>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Nossa equipe está pronta para entender suas necessidades e oferecer a solução perfeita para sua indústria.
          </p>
          <Button
            size="lg"
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            Entre em Contato
            <ArrowRight className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
