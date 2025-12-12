import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { useState, useEffect } from 'react';

const Gallery = () => {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const albums = [
    {
      id: 'instalacoes-da-empresa',
      title: 'Instalações da Empresa',
      description: 'Conheça nossas modernas instalações e infraestrutura de ponta',
      icon: '🏭',
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      id: 'equipe-em-acao',
      title: 'Equipe em Ação',
      description: 'Profissionais dedicados garantindo qualidade em cada processo',
      icon: '👥',
      color: 'from-green-600 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      id: 'laboratorio-de-testes',
      title: 'Laboratório de Testes',
      description: 'Equipamentos de alta precisão para garantir qualidade certificada',
      icon: '🔬',
      color: 'from-purple-600 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      id: 'vista-aerea-da-fabrica',
      title: 'Vista Aérea da Fábrica',
      description: 'Perspectiva completa de nossas instalações',
      icon: '🚁',
      color: 'from-orange-600 to-red-600',
      bgColor: 'from-orange-50 to-red-50'
    },
    {
      id: 'certificados-e-premios',
      title: 'Certificados e Prêmios',
      description: 'Reconhecimento de nossa excelência e comprometimento',
      icon: '🏆',
      color: 'from-yellow-600 to-amber-600',
      bgColor: 'from-yellow-50 to-amber-50'
    }
  ];

  // Carrega as imagens do álbum selecionado
  useEffect(() => {
    if (selectedAlbum) {
      setIsLoading(true);
      setCurrentImageIndex(0);
      
      // Carrega as imagens do diretório usando import.meta.glob
      const loadImages = async () => {
        try {
          // Importa dinamicamente todas as imagens do diretório
          const imageModules = import.meta.glob('/public/gallery/**/*.{jpg,jpeg,png,gif,webp}', { eager: true });
          
          // Filtra apenas as imagens do álbum selecionado
          const albumImages = Object.entries(imageModules)
            .filter(([path]) => path.includes(`/gallery/${selectedAlbum.id}/`))
            .map(([, module]) => module.default || module)
            .filter(img => img); // Remove undefined
          
          // Se não encontrar com glob, tenta carregar do diretório público
          if (albumImages.length === 0) {
            // Fallback: tenta carregar imagens conhecidas
            const imageNames = ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '1.png', '2.png', '3.png'];
            const loadedImages = [];
            
            for (const name of imageNames) {
              const imagePath = `/gallery/${selectedAlbum.id}/${name}`;
              try {
                // Tenta carregar a imagem
                const img = new Image();
                img.src = imagePath;
                
                // Aguarda o carregamento
                await new Promise((resolve, reject) => {
                  img.onload = () => {
                    loadedImages.push(imagePath);
                    resolve();
                  };
                  img.onerror = reject;
                });
              } catch (err) {
                // Imagem não encontrada, continua
              }
            }
            
            setImages(loadedImages);
          } else {
            setImages(albumImages);
          }
        } catch (error) {
          console.error('Erro ao carregar imagens:', error);
          setImages([]);
        }
        setIsLoading(false);
      };
      
      loadImages();
    }
  }, [selectedAlbum]);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleCloseModal = () => {
    setSelectedAlbum(null);
    setImages([]);
    setCurrentImageIndex(0);
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-white to-gray-50">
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
            Nossa <span className="text-blue-900">Estrutura</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore nossas instalações, equipe e certificações que garantem a excelência em cada processo.
          </p>
        </motion.div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {albums.map((album, index) => (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedAlbum(album)}
              className="cursor-pointer group"
            >
              <div className={`bg-gradient-to-br ${album.bgColor} rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full border border-gray-100`}>
                {/* Header with Gradient */}
                <div className={`bg-gradient-to-br ${album.color} p-8 text-white relative overflow-hidden min-h-32 flex flex-col justify-center items-center`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
                  
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {album.icon}
                    </div>
                    <h3 className="text-2xl font-bold">
                      {album.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-gray-600 mb-6 leading-relaxed text-center">
                    {album.description}
                  </p>

                  {/* Click to View Button */}
                  <div className="flex items-center justify-center space-x-2 text-blue-900 font-semibold group-hover:text-blue-700 transition-colors">
                    <ImageIcon className="w-5 h-5" />
                    <span>Clique para visualizar</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal de Galeria */}
      {selectedAlbum && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Modal Header */}
            <div className={`bg-gradient-to-r ${selectedAlbum.color} text-white p-6 flex justify-between items-center`}>
              <div>
                <h3 className="text-3xl font-bold">{selectedAlbum.title}</h3>
                <p className="text-white/80 mt-2">{selectedAlbum.description}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCloseModal}
                className="p-2 hover:bg-white/20 rounded-full transition-all"
                aria-label="Fechar galeria"
              >
                <X className="w-8 h-8" />
              </motion.button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gray-50 min-h-96">
              {isLoading ? (
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4" />
                  <p className="text-gray-600">Carregando imagens...</p>
                </div>
              ) : images.length === 0 ? (
                <div className="text-center">
                  <ImageIcon className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg font-semibold mb-2">
                    Nenhuma imagem disponível
                  </p>
                  <p className="text-gray-500 text-sm max-w-md">
                    As imagens deste álbum serão adicionadas em breve. Você pode adicionar arquivos de imagem ao diretório <code className="bg-gray-200 px-2 py-1 rounded text-xs">public/gallery/{selectedAlbum.id}/</code>
                  </p>
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={images[currentImageIndex]}
                    alt={`Foto ${currentImageIndex + 1}`}
                    className="max-w-full max-h-96 object-contain rounded-lg shadow-lg"
                  />
                  
                  {/* Navigation Buttons */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handlePrevImage}
                    className="absolute left-4 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleNextImage}
                    className="absolute right-4 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all"
                    aria-label="Próxima foto"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-900" />
                  </motion.button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {currentImageIndex + 1} / {images.length}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-100 px-8 py-4 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCloseModal}
                className={`px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r ${selectedAlbum.color} hover:shadow-lg transition-all`}
              >
                Fechar
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;
