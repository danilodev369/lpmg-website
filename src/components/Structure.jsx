import { motion } from 'framer-motion';
import { Factory, Users, Microscope, Plane, Award } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel.jsx';

// Dados dos álbuns de fotos
const albumsData = [
  {
    id: 'instalacoes',
    icon: Factory,
    title: 'Instalações da Empresa',
    description: 'Conheça o ambiente moderno e otimizado onde a excelência é produzida.',
    images: [
      '/images/placeholder-instalacoes-1.jpg',
      '/images/placeholder-instalacoes-2.jpg',
      '/images/placeholder-instalacoes-3.jpg',
    ],
  },
  {
    id: 'equipe',
    icon: Users,
    title: 'Equipe em Ação',
    description: 'O time de especialistas que garante a qualidade e a agilidade em cada etapa do processo.',
    images: [
      '/images/placeholder-equipe-1.jpg',
      '/images/placeholder-equipe-2.jpg',
      '/images/placeholder-equipe-3.jpg',
    ],
  },
  {
    id: 'laboratorio',
    icon: Microscope,
    title: 'Laboratório de Testes',
    description: 'Nosso centro de controle de qualidade, equipado com tecnologia de ponta para precisão milimétrica.',
    images: [
      '/images/placeholder-laboratorio-1.jpg',
      '/images/placeholder-laboratorio-2.jpg',
      '/images/placeholder/laboratorio-3.jpg',
    ],
  },
  {
    id: 'vista-aerea',
    icon: Plane,
    title: 'Vista Aérea da Fábrica',
    description: 'Uma perspectiva completa da nossa estrutura e capacidade produtiva.',
    images: [
      '/images/placeholder-vista-aerea-1.jpg',
      '/images/placeholder-vista-aerea-2.jpg',
    ],
  },
  {
    id: 'certificados',
    icon: Award,
    title: 'Certificados e Prêmios',
    description: 'Reconhecimento da nossa excelência e compromisso com os mais altos padrões de qualidade.',
    images: [
      '/images/placeholder-certificados-1.jpg',
      '/images/placeholder-certificados-2.jpg',
    ],
  },
];

const Structure = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentAlbum, setCurrentAlbum] = useState(null);

  const openAlbum = (album) => {
    setCurrentAlbum(album);
    setIsModalOpen(true);
  };

  return (
    <section id="estrutura" className="py-20 bg-white">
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
            Conheça de perto a capacidade e o compromisso da LPMG com a excelência.
          </p>
        </motion.div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albumsData.map((album, index) => (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
              onClick={() => openAlbum(album)}
            >
              <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100">
                {/* Icon */}
                <div className="inline-flex p-4 rounded-xl bg-blue-900 mb-6 group-hover:scale-105 transition-transform duration-300">
                  <album.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {album.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {album.description}
                </p>
                <span className="text-blue-600 font-semibold flex items-center">
                  Ver Fotos ({album.images.length})
                  <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Photo Album Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[800px] p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle>{currentAlbum?.title}</DialogTitle>
          </DialogHeader>
          <div className="p-6 pt-0">
            {currentAlbum && (
              <Carousel className="w-full">
                <CarouselContent>
                  {currentAlbum.images.map((imagePath, index) => (
                    <CarouselItem key={index}>
                      <div className="p-1">
                        <img 
                          src={imagePath} 
                          alt={`${currentAlbum.title} - Foto ${index + 1}`} 
                          className="w-full h-auto object-cover rounded-lg"
                          // Estilo para garantir que a imagem de placeholder seja visível
                          style={{ minHeight: '300px', backgroundColor: '#e0e0e0' }} 
                        />
                        <p className="text-center text-sm text-gray-500 mt-2">
                          {`Foto ${index + 1}. Caminho: ${imagePath}`}
                        </p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Structure;
