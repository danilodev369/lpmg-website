import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Products = ({ onContactClick }) => {
  const products = [
    {
      id: 'zinco-bicromatizado',
      name: 'Zinco Bicromatizado Trivalente',
      subtitle: 'Proteção Premium com Acabamento Dourado',
      image: '/products/zinco-bicromatizado-trivalente.jpg',
      color: 'from-amber-500 to-yellow-500',
      bgColor: 'from-amber-50 to-yellow-50',
      icon: '✨',
      benefits: [
        'Acabamento dourado premium',
        'Excelente resistência à corrosão',
        'Aderência superior',
        'Ideal para aplicações críticas'
      ],
      description: 'Nosso Zinco Bicromatizado Trivalente oferece proteção de classe mundial com um acabamento dourado distintivo. Perfeito para componentes que exigem máxima durabilidade e aparência profissional.',
      applications: 'Automotivo, Aeronáutica, Equipamentos Industriais',
      cta: 'Solicitar Amostra'
    },
    {
      id: 'zinco-niquel',
      name: 'Zinco Níquel Trivalente',
      subtitle: 'Desempenho Excepcional em Ambientes Extremos',
      image: '/products/zinco-niquel-trivalente.jpg',
      color: 'from-slate-500 to-gray-500',
      bgColor: 'from-slate-50 to-gray-50',
      icon: '⚡',
      benefits: [
        'Resistência superior em ambientes salinos',
        'Melhor aderência que zinco puro',
        'Acabamento uniforme e brilhante',
        'Conformidade com normas internacionais'
      ],
      description: 'O Zinco Níquel Trivalente da LPMG é a solução ideal para aplicações em ambientes marinhos e industriais agressivos. Oferece proteção excepcional contra corrosão com acabamento profissional.',
      applications: 'Marítimo, Petroquímico, Infraestrutura',
      cta: 'Conhecer Especificações'
    },
    {
      id: 'zinco-black',
      name: 'Zinco Trivalente Black',
      subtitle: 'Estética Moderna com Proteção Máxima',
      image: '/products/zinco-trivalente-black.jpg',
      color: 'from-gray-900 to-black',
      bgColor: 'from-gray-100 to-gray-200',
      icon: '🖤',
      benefits: [
        'Acabamento preto elegante',
        'Proteção anticorrosiva completa',
        'Estética moderna e sofisticada',
        'Reduz necessidade de pintura adicional'
      ],
      description: 'O Zinco Trivalente Black combina proteção industrial com design contemporâneo. Seu acabamento preto elimina a necessidade de pintura adicional, reduzindo custos e prazos de produção.',
      applications: 'Design Industrial, Eletrônicos, Componentes Decorativos',
      cta: 'Solicitar Orçamento'
    },
    {
      id: 'zinco-branco',
      name: 'Zinco Trivalente Branco',
      subtitle: 'Versatilidade e Confiabilidade Comprovada',
      image: '/products/zinco-trivalente-branco.jpg',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
      icon: '💎',
      benefits: [
        'Acabamento branco brilhante',
        'Máxima compatibilidade com pintura',
        'Proteção de longa duração',
        'Melhor relação custo-benefício'
      ],
      description: 'O Zinco Trivalente Branco é a solução mais versátil e econômica da LPMG. Oferece proteção confiável com acabamento que permite pintura posterior para customização total.',
      applications: 'Construção, Montagem Geral, Aplicações Diversas',
      cta: 'Solicitar Cotação'
    }
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
            <span className="text-blue-900 font-semibold text-sm">SOLUÇÕES PREMIUM</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Zinco Trivalente <span className="text-blue-900">de Classe Mundial</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Conheça nossa linha completa de produtos de zinco trivalente. Cada solução foi desenvolvida para oferecer máxima proteção contra corrosão, durabilidade excepcional e acabamento profissional.
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-lg p-4 shadow-md"
            >
              <div className="text-3xl font-bold text-blue-900 mb-2">20+</div>
              <p className="text-gray-600 text-sm">Anos de Experiência</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg p-4 shadow-md"
            >
              <div className="text-3xl font-bold text-blue-900 mb-2">1000+</div>
              <p className="text-gray-600 text-sm">Clientes Satisfeitos</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-lg p-4 shadow-md"
            >
              <div className="text-3xl font-bold text-blue-900 mb-2">ISO</div>
              <p className="text-gray-600 text-sm">Certificado</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
              className="group"
            >
              <div className={`bg-gradient-to-br ${product.bgColor} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col border border-gray-100`}>
                
                {/* Image Container */}
                <div className={`bg-gradient-to-br ${product.color} h-56 flex items-center justify-center overflow-hidden relative`}>
                  <div className="absolute inset-0 bg-black/5" />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Icon and Name */}
                  <div className="mb-4">
                    <div className="text-4xl mb-3">{product.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 font-medium">
                      {product.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                    {product.description}
                  </p>

                  {/* Benefits */}
                  <div className="mb-4 space-y-2">
                    {product.benefits.slice(0, 2).map((benefit, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Applications */}
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-xs text-gray-600">
                      <span className="font-semibold text-gray-900">Aplicações:</span> {product.applications}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onContactClick}
                    className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${product.color} hover:shadow-lg transition-all flex items-center justify-center space-x-2 group/btn`}
                  >
                    <span>{product.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-8 md:p-12 text-white mb-16"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            Por que Escolher Nossos Produtos?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Proteção Garantida',
                description: 'Todos os nossos produtos passam por testes rigorosos de qualidade e conformidade com normas internacionais.'
              },
              {
                icon: TrendingUp,
                title: 'Desempenho Superior',
                description: 'Tecnologia de ponta garante máxima durabilidade e resistência em ambientes extremos.'
              },
              {
                icon: Zap,
                title: 'Entrega Rápida',
                description: 'Produção otimizada permite prazos curtos sem comprometer a qualidade do produto final.'
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                <feature.icon className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-blue-100">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            Pronto para Transformar Seus Componentes?
          </h3>
          
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Solicite uma consulta gratuita com nossos especialistas. Vamos analisar suas necessidades e recomendar a solução perfeita.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onContactClick}
              className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Solicitar Consulta Gratuita
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              className="border-2 border-blue-900 text-blue-900 hover:bg-blue-50 px-8 py-4 text-lg rounded-full"
            >
              Baixar Catálogo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
