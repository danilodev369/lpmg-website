import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const BlogArticle = ({ articleId, onBack }) => {
  const articles = {
    'laboratorio-controle-qualidade': {
      title: 'Laboratório de Controle de Qualidade em Zincagem',
      category: 'Qualidade',
      date: '15 Set 2024',
      author: 'Equipe LPMG',
      image: '🔬',
      color: 'from-blue-500 to-cyan-500',
      content: `
        <h2>Laboratório de Controle de Qualidade em Zincagem</h2>
        
        <p>Na indústria moderna, a precisão é fundamental. O laboratório de controle de qualidade é o coração de qualquer operação de zincagem bem-sucedida. Na LPMG, investimos em tecnologia de ponta para garantir que cada peça atenda aos mais altos padrões de qualidade.</p>

        <h3>A Importância do Controle de Qualidade</h3>
        
        <p>O processo de zincagem eletrolítica é complexo e requer monitoramento constante. Nosso laboratório realiza testes rigorosos em cada lote de produção para garantir:</p>
        
        <ul>
          <li>Espessura uniforme da camada de zinco</li>
          <li>Aderência adequada do revestimento</li>
          <li>Resistência à corrosão em condições extremas</li>
          <li>Conformidade com normas internacionais (ASTM, ISO, DIN)</li>
        </ul>

        <h3>Equipamentos de Precisão</h3>
        
        <p>Utilizamos equipamentos de última geração para realizar medições precisas:</p>
        
        <ul>
          <li><strong>Espessômetro de Fluorescência de Raios-X:</strong> Mede a espessura do revestimento com precisão de micrômetros</li>
          <li><strong>Câmara de Neblina Salina:</strong> Simula ambientes corrosivos para testar durabilidade</li>
          <li><strong>Microscópio Eletrônico:</strong> Analisa a estrutura cristalina do revestimento</li>
          <li><strong>Máquina de Tração:</strong> Avalia a resistência mecânica das peças</li>
        </ul>

        <h3>Processo de Teste</h3>
        
        <p>Cada peça passa por um rigoroso processo de teste:</p>
        
        <ol>
          <li>Inspeção visual inicial</li>
          <li>Medição de espessura em múltiplos pontos</li>
          <li>Teste de aderência</li>
          <li>Análise de corrosão acelerada</li>
          <li>Relatório detalhado de conformidade</li>
        </ol>

        <h3>Certificações e Conformidade</h3>
        
        <p>Nosso laboratório está certificado para operar de acordo com as normas internacionais mais rigorosas. Oferecemos relatórios de teste que atendem aos requisitos de:</p>
        
        <ul>
          <li>ASTM B117 (Câmara de neblina salina)</li>
          <li>ISO 1461 (Revestimento de zinco por imersão a quente)</li>
          <li>DIN 50021 (Testes de corrosão)</li>
          <li>ISO 9001 (Gestão da qualidade)</li>
        </ul>

        <h3>Compromisso com a Excelência</h3>
        
        <p>Na LPMG, a qualidade não é negociável. Nosso laboratório de controle de qualidade é um investimento contínuo em tecnologia e treinamento de pessoal. Cada membro da equipe é treinado para identificar desvios e implementar melhorias contínuas.</p>
        
        <p>Se você busca um parceiro confiável para zincagem de alta qualidade, entre em contato conosco. Estamos prontos para discutir como nosso laboratório pode garantir a excelência em seus projetos.</p>
      `
    },
    'tecnologia': {
      title: 'Como a Zincagem protege suas peças contra a corrosão',
      category: 'Tecnologia',
      date: '08 Set 2024',
      author: 'Equipe LPMG',
      image: '🛡️',
      color: 'from-orange-500 to-red-500',
      content: `
        <h2>Como a Zincagem protege suas peças contra a corrosão</h2>
        
        <p>A corrosão é um inimigo silencioso que causa grandes prejuízos em diferentes setores industriais. Anualmente, bilhões de dólares são perdidos devido à deterioração de estruturas metálicas. A zincagem é uma das soluções mais eficazes e econômicas para proteger suas peças contra esse problema.</p>

        <h3>O que é Corrosão?</h3>
        
        <p>A corrosão é um processo eletroquímico natural onde os metais reagem com o oxigênio, água e outros agentes químicos presentes no ambiente. O aço, por exemplo, se oxida rapidamente quando exposto a condições úmidas ou salinas, resultando em ferrugem.</p>

        <h3>Como a Zincagem Funciona</h3>
        
        <p>A zincagem é um processo que reveste o aço com uma camada de zinco. Este revestimento oferece proteção de duas maneiras:</p>
        
        <ul>
          <li><strong>Proteção de Barreira:</strong> A camada de zinco cria uma barreira física entre o aço e o ambiente corrosivo</li>
          <li><strong>Proteção Catódica:</strong> O zinco é mais reativo que o aço, então ele se oxida primeiro, protegendo o metal subjacente</li>
        </ul>

        <h3>Tipos de Zincagem</h3>
        
        <p>Existem vários métodos de zincagem, cada um adequado para diferentes aplicações:</p>
        
        <ul>
          <li><strong>Zincagem por Imersão a Quente:</strong> O aço é mergulhado em zinco fundido, criando uma camada espessa e durável</li>
          <li><strong>Zincagem Eletrolítica:</strong> Usa eletricidade para depositar zinco uniformemente na superfície</li>
          <li><strong>Zincagem por Aspersão:</strong> Zinco fundido é aspergido sobre a superfície</li>
          <li><strong>Zincagem por Difusão:</strong> Zinco é difundido na superfície do aço em alta temperatura</li>
        </ul>

        <h3>Vantagens da Zincagem</h3>
        
        <ul>
          <li>Proteção de longa duração (20+ anos em ambientes moderados)</li>
          <li>Custo-benefício excelente</li>
          <li>Aplicação em estruturas de qualquer tamanho</li>
          <li>Manutenção mínima</li>
          <li>Aparência estética melhorada</li>
          <li>Sustentabilidade (zinco é reciclável)</li>
        </ul>

        <h3>Aplicações Comuns</h3>
        
        <p>A zincagem é amplamente utilizada em:</p>
        
        <ul>
          <li>Estruturas de construção civil</li>
          <li>Componentes automotivos</li>
          <li>Equipamentos agrícolas</li>
          <li>Estruturas de transmissão de energia</li>
          <li>Componentes de máquinas industriais</li>
          <li>Peças expostas ao ambiente marinho</li>
        </ul>

        <h3>Conclusão</h3>
        
        <p>A zincagem é uma solução comprovada e confiável para proteger suas peças contra a corrosão. Com décadas de história de sucesso, ela continua sendo a escolha preferida de engenheiros e fabricantes em todo o mundo. Se você precisa proteger seus componentes metálicos, a LPMG está pronta para oferecer a melhor solução em zincagem.</p>
      `
    },
    'inovacao': {
      title: 'Indústria 4.0 e o Futuro da Galvanoplastia',
      category: 'Inovação',
      date: '01 Set 2024',
      author: 'Equipe LPMG',
      image: '⚙️',
      color: 'from-purple-500 to-pink-500',
      content: `
        <h2>Indústria 4.0 e o Futuro da Galvanoplastia</h2>
        
        <p>A transformação digital está revolucionando a galvanoplastia. A Indústria 4.0 traz consigo novas oportunidades para otimizar processos, aumentar a eficiência e melhorar a qualidade. Na LPMG, estamos na vanguarda dessa transformação.</p>

        <h3>O que é Indústria 4.0?</h3>
        
        <p>A Indústria 4.0, também conhecida como a quarta revolução industrial, refere-se à integração de tecnologias digitais, físicas e biológicas nos processos de manufatura. Isso inclui:</p>
        
        <ul>
          <li>Internet das Coisas (IoT)</li>
          <li>Análise de Dados em Tempo Real</li>
          <li>Inteligência Artificial e Machine Learning</li>
          <li>Computação em Nuvem</li>
          <li>Robótica Avançada</li>
        </ul>

        <h3>Aplicações na Galvanoplastia</h3>
        
        <p>A Indústria 4.0 está transformando a galvanoplastia de várias maneiras:</p>
        
        <h4>Monitoramento em Tempo Real</h4>
        <p>Sensores IoT monitoram continuamente os parâmetros de processo como temperatura, pH, corrente elétrica e espessura de revestimento. Isso permite ajustes imediatos para manter a qualidade.</p>
        
        <h4>Análise Preditiva</h4>
        <p>Algoritmos de machine learning analisam dados históricos para prever falhas de equipamento antes que ocorram, reduzindo o tempo de inatividade.</p>
        
        <h4>Otimização de Processos</h4>
        <p>A IA ajuda a otimizar parâmetros de processo para minimizar desperdício e maximizar eficiência energética.</p>
        
        <h4>Rastreabilidade Completa</h4>
        <p>Cada peça é rastreada através de toda a cadeia de produção, criando um registro digital completo para fins de conformidade e qualidade.</p>

        <h3>Benefícios para os Clientes</h3>
        
        <ul>
          <li><strong>Qualidade Consistente:</strong> Monitoramento contínuo garante qualidade uniforme</li>
          <li><strong>Prazos Mais Curtos:</strong> Processos otimizados reduzem tempo de produção</li>
          <li><strong>Custos Reduzidos:</strong> Eficiência energética e redução de desperdício diminuem custos</li>
          <li><strong>Conformidade Garantida:</strong> Rastreabilidade completa garante conformidade com normas</li>
          <li><strong>Inovação Contínua:</strong> Dados permitem identificar oportunidades de melhoria</li>
        </ul>

        <h3>O Futuro da Galvanoplastia</h3>
        
        <p>Nos próximos anos, esperamos ver:</p>
        
        <ul>
          <li>Integração completa de sistemas de manufatura</li>
          <li>Uso mais extensivo de robótica e automação</li>
          <li>Desenvolvimento de novos revestimentos e processos</li>
          <li>Maior sustentabilidade através de otimização de recursos</li>
          <li>Personalização em massa com eficiência</li>
        </ul>

        <h3>LPMG e a Indústria 4.0</h3>
        
        <p>Na LPMG, estamos investindo em tecnologia de ponta para trazer os benefícios da Indústria 4.0 aos nossos clientes. Nossos sistemas de monitoramento em tempo real, análise de dados avançada e processos otimizados garantem que você receba produtos de qualidade superior, entregues no prazo e dentro do orçamento.</p>
        
        <p>Se você quer um parceiro que entende o futuro da manufatura, a LPMG é sua escolha. Vamos transformar sua cadeia de suprimentos juntos.</p>
      `
    }
  };

  const article = articles[articleId];

  if (!article) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Artigo não encontrado</h2>
          <Button onClick={onBack} className="bg-blue-900 hover:bg-blue-800 text-white">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Voltar ao Blog
          </Button>
        </div>
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center text-blue-900 hover:text-blue-800 font-semibold mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="mr-2 w-5 h-5" />
          Voltar ao Blog
        </motion.button>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          {/* Hero Image */}
          <div className={`bg-gradient-to-br ${article.color} h-96 rounded-3xl flex items-center justify-center text-9xl mb-8 overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10" />
            <span className="relative z-10">{article.image}</span>
          </div>

          {/* Title and Meta */}
          <div>
            <div className={`inline-block bg-gradient-to-r ${article.color} text-white px-4 py-2 rounded-full text-sm font-bold mb-4`}>
              {article.category}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {article.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-6 text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>{article.author}</span>
              </div>
            </div>

            {/* Share Button */}
            <Button
              className="bg-gray-200 hover:bg-gray-300 text-gray-900"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: article.title,
                    text: article.title,
                    url: window.location.href
                  });
                }
              }}
            >
              <Share2 className="mr-2 w-4 h-4" />
              Compartilhar
            </Button>
          </div>
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
          style={{
            '--tw-prose-body': 'rgb(55, 65, 81)',
            '--tw-prose-headings': 'rgb(17, 24, 39)',
            '--tw-prose-links': 'rgb(30, 58, 138)',
            '--tw-prose-bold': 'rgb(17, 24, 39)',
          }}
        />

        {/* Article Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-gray-200"
        >
          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Pronto para levar sua indústria ao próximo nível?
            </h3>
            <p className="text-gray-600 mb-6">
              Entre em contato com nossa equipe para discutir como podemos ajudar com suas necessidades de zincagem e tratamento de superfícies.
            </p>
            <Button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-full"
            >
              Entre em Contato
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BlogArticle;
