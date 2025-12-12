import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';

const AllArticles = ({ onArticleClick, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const articles = [
    {
      id: 'laboratorio-controle-qualidade',
      title: 'Laboratório de Controle de Qualidade em Zincagem',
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

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-20"
    >
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center text-blue-900 hover:text-blue-800 font-semibold mb-12 transition-colors cursor-pointer"
        >
          <ArrowLeft className="mr-2 w-5 h-5" />
          Voltar ao Blog
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Todos os <span className="text-blue-900">Artigos</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore nossa biblioteca completa de artigos sobre zincagem, proteção metálica e inovações industriais.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar artigos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-300 focus:border-blue-900 focus:outline-none transition-colors"
            />
          </div>
        </motion.div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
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

                    {/* Read More Button */}
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        onArticleClick(article.id);
                      }}
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold transition-all"
                    >
                      Ler Artigo Completo
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-xl text-gray-600">
              Nenhum artigo encontrado com "{searchTerm}"
            </p>
            <Button
              onClick={() => setSearchTerm('')}
              variant="outline"
              className="mt-4 border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
            >
              Limpar Busca
            </Button>
          </motion.div>
        )}

        {/* Back to Blog Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Button
            onClick={onBack}
            className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar ao Blog
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AllArticles;
