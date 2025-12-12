import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Blog = ({ onArticleClick, onViewAllClick }) => {
  const articles = [
    {
      id: 'laboratorio-controle-qualidade',
      title: 'Laboratório de Controle de Qualidade em Zincagem | LPMG',
      excerpt: 'Conheça o laboratório de zincagem da LPMG: medições precisas garantem qualidade. Na indústria moderna, a precisão é fundamental...',
      category: 'Qualidade',
      date: '15 Set 2024',
      author: 'Equipe LPMG',
      image: '🔬',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'tecnologia',
      title: 'Como a Zincagem protege suas peças contra a corrosão',
      excerpt: 'A corrosão é um inimigo silencioso, mas causa grandes prejuízos em diferentes setores industriais. Descubra como a zincagem...',
      category: 'Tecnologia',
      date: '08 Set 2024',
      author: 'Equipe LPMG',
      image: '🛡️',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'inovacao',
      title: 'Indústria 4.0 e o Futuro da Galvanoplastia',
      excerpt: 'A transformação digital está revolucionando a galvanoplastia. Entenda como a Indústria 4.0 otimiza processos e aumenta a eficiência...',
      category: 'Inovação',
      date: '01 Set 2024',
      author: 'Equipe LPMG',
      image: '⚙️',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-white to-gray-50">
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
            Nosso <span className="text-blue-900">Blog</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore artigos especializados sobre zincagem, proteção metálica e inovações industriais para aprimorar seu conhecimento e negócios.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => onArticleClick(article.id)}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                {/* Image/Icon Header */}
                <div className={`bg-gradient-to-br ${article.color} h-48 flex items-center justify-center text-8xl relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                    {article.image}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Category Badge */}
                  <div className={`inline-block bg-gradient-to-r ${article.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3 w-fit`}>
                    {article.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors line-clamp-2 flex-1">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <div className="flex items-center text-blue-900 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                    Ler mais
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button
            onClick={onViewAllClick}
            size="lg"
            variant="outline"
            className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-6 text-lg rounded-full transition-all hover:scale-105"
          >
            Ver Todos os Artigos
            <ArrowRight className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
