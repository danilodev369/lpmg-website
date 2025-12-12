import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog.jsx';
import { CheckCircle, Zap, Shield, Ruler, Factory, Settings } from 'lucide-react';

// Conteúdo detalhado para cada serviço
const serviceDetails = {
  'Zincagem Eletrolítica': {
    title: 'Zincagem Eletrolítica: Proteção e Durabilidade Insuperáveis',
    icon: Shield,
    content: [
      {
        type: 'paragraph',
        text: 'A Zincagem Eletrolítica, também conhecida como galvanização a frio, é um processo essencial para a proteção de peças metálicas contra a corrosão. Na LPMG, aplicamos o zinco de forma controlada e precisa, garantindo um revestimento uniforme e de alta aderência.',
      },
      {
        type: 'heading',
        text: 'Vantagens e Aplicações',
      },
      {
        type: 'list',
        items: [
          { icon: Shield, text: 'Resistência Superior à Corrosão: Camadas de 5 a 21 micras que prolongam a vida útil do seu componente.' },
          { icon: Zap, text: 'Acabamento Estético: Oferecemos diversos passivadores (branco, amarelo, preto) para atender às especificações visuais e técnicas.' },
          { icon: Factory, text: 'Flexibilidade de Produção: Nossas linhas automáticas, semi-automáticas e manuais permitem atender grandes volumes e peças com geometrias complexas.' },
          { icon: CheckCircle, text: 'Certificado de Qualidade: Cada lote é acompanhado de um certificado, atestando a conformidade com as normas técnicas mais rigorosas.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Investimos em tecnologia de ponta para assegurar que cada peça tratada pela LPMG não apenas atenda, mas supere as expectativas de mercado em termos de resistência e acabamento.',
      },
    ],
  },
  'Corte a Laser de Alta Precisão': {
    title: 'Corte a Laser: Velocidade, Precisão e Versatilidade em Metais',
    icon: Ruler,
    content: [
      {
        type: 'paragraph',
        text: 'Utilizamos a mais avançada tecnologia de corte a laser para processar chapas metálicas com velocidade e precisão milimétrica. Este processo garante bordas limpas, mínimas deformações e um acabamento superior, reduzindo a necessidade de pós-processamento.',
      },
      {
        type: 'heading',
        text: 'Capacidades Técnicas',
      },
      {
        type: 'list',
        items: [
          { icon: Settings, text: 'Espessuras: Capacidade de corte em materiais de até 19mm.' },
          { icon: Factory, text: 'Dimensões: Mesa de trabalho ampla de 3m x 1,5m, ideal para peças de grande porte.' },
          { icon: CheckCircle, text: 'Materiais: Processamos Aço Inox, Aço Carbono, Alumínio, Latão e Cobre.' },
          { icon: Zap, text: 'Eficiência: Alta velocidade de corte que otimiza o tempo de produção e reduz custos.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Seja para protótipos ou produção em série, nosso serviço de corte a laser é a solução ideal para projetos que exigem o máximo de detalhe e qualidade.',
      },
    ],
  },
  'Dobra CNC Inteligente': {
    title: 'Dobra CNC: Repetibilidade e Força para Peças Complexas',
    icon: Factory,
    content: [
      {
        type: 'paragraph',
        text: 'A Dobra CNC (Comando Numérico Computadorizado) é fundamental para a conformação de peças metálicas com ângulos e raios exatos. Nossa máquina de dobra combina força e inteligência para garantir que cada dobra seja executada com precisão e repetibilidade, mesmo em grandes volumes.',
      },
      {
        type: 'heading',
        text: 'Especificações da Máquina',
      },
      {
        type: 'list',
        items: [
          { icon: Settings, text: 'Força: Capacidade de até 200 toneladas, permitindo dobrar materiais espessos e resistentes.' },
          { icon: Ruler, text: 'Comprimento: Trabalhamos com peças de até 3,2 metros de comprimento.' },
          { icon: CheckCircle, text: 'Precisão: O controle CNC elimina erros humanos, garantindo a consistência dimensional em toda a produção.' },
          { icon: Zap, text: 'Versatilidade: Ampla gama de ferramentas e matrizes para atender a diversos perfis e geometrias.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Da preparação inicial ao produto final, a Dobra CNC da LPMG assegura que seus componentes estruturais e de acabamento tenham o encaixe perfeito.',
      },
    ],
  },
};

const ServiceDetail = ({ serviceTitle, isOpen, setIsOpen }) => {
  const detail = serviceDetails[serviceTitle];

  if (!detail) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <detail.icon className="w-10 h-10 text-blue-900 mb-2" />
          <DialogTitle className="text-3xl font-bold text-gray-900">{detail.title}</DialogTitle>
          <DialogDescription>
            Detalhes aprofundados sobre o serviço de {serviceTitle}.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          {detail.content.map((block, index) => {
            if (block.type === 'paragraph') {
              return (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-gray-700 leading-relaxed"
                >
                  {block.text}
                </motion.p>
              );
            } else if (block.type === 'heading') {
              return (
                <motion.h3
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-2xl font-semibold text-blue-800 border-b pb-2 mt-6"
                >
                  {block.text}
                </motion.h3>
              );
            } else if (block.type === 'list') {
              return (
                <ul key={index} className="space-y-3">
                  {block.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: (index + itemIndex) * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <item.icon className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{item.text}</span>
                    </motion.li>
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceDetail;
