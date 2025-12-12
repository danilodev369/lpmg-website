import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle, ArrowRight, ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const questions = [
    {
      id: 'corrosion',
      question: 'Seus produtos enfrentam problemas com corrosão ou baixa durabilidade?',
      options: [
        { value: 'high', label: 'Sim, é um problema frequente' },
        { value: 'medium', label: 'Às vezes acontece' },
        { value: 'low', label: 'Raramente' },
        { value: 'none', label: 'Não temos esse problema' }
      ]
    },
    {
      id: 'quality',
      question: 'Como você avalia a consistência da qualidade no tratamento de superfície?',
      options: [
        { value: 'poor', label: 'Inconsistente, precisamos melhorar' },
        { value: 'fair', label: 'Razoável, mas pode melhorar' },
        { value: 'good', label: 'Boa, mas buscamos excelência' },
        { value: 'excellent', label: 'Excelente e padronizada' }
      ]
    },
    {
      id: 'volume',
      question: 'Qual o volume aproximado de produção da sua empresa?',
      options: [
        { value: 'small', label: 'Pequeno (até 1000 peças/mês)' },
        { value: 'medium', label: 'Médio (1000-10000 peças/mês)' },
        { value: 'large', label: 'Grande (10000-100000 peças/mês)' },
        { value: 'very_large', label: 'Muito grande (acima de 100000 peças/mês)' }
      ]
    },
    {
      id: 'industry',
      question: 'Qual o segmento industrial da sua empresa?',
      options: [
        { value: 'automotive', label: 'Automotivo' },
        { value: 'construction', label: 'Construção Civil' },
        { value: 'metalworking', label: 'Metalurgia' },
        { value: 'other', label: 'Outro' }
      ]
    },
    {
      id: 'urgency',
      question: 'Qual a urgência para implementar uma solução de tratamento de superfície?',
      options: [
        { value: 'immediate', label: 'Imediata (este mês)' },
        { value: 'short', label: 'Curto prazo (1-3 meses)' },
        { value: 'medium', label: 'Médio prazo (3-6 meses)' },
        { value: 'long', label: 'Longo prazo (acima de 6 meses)' }
      ]
    }
  ];

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(questions.length);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Formata as respostas do quiz
      const quizAnswersText = Object.entries(answers)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');

      const response = await fetch('https://formspree.io/f/meonglpy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: `Diagnóstico Gratuito - Respostas do Quiz:\n\n${quizAnswersText}`,
          _subject: `Novo diagnóstico de ${formData.name}`,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        setIsComplete(true);
      } else {
        alert('Erro ao enviar. Por favor, tente novamente.');
      }
    } catch (error) {
      console.error('Erro ao enviar quiz:', error);
      alert('Erro ao enviar. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentStep + 1) / (questions.length + 1)) * 100;

  if (isComplete) {
    return (
      <section id="quiz" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex p-6 bg-green-100 rounded-full mb-6"
              >
                <CheckCircle className="w-16 h-16 text-green-600" />
              </motion.div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Obrigado pelo seu interesse!
              </h3>
              <p className="text-xl text-gray-600 mb-8">
                Recebemos suas respostas e em breve nossa equipe entrará em contato com uma solução personalizada para as necessidades da sua empresa.
              </p>
              <Button
                onClick={() => {
                  setCurrentStep(0);
                  setAnswers({});
                  setFormData({ name: '', email: '', phone: '', company: '' });
                  setIsComplete(false);
                }}
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-6 text-lg rounded-full"
              >
                Fazer Novo Diagnóstico
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Diagnóstico <span className="text-blue-900">Gratuito</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Responda algumas perguntas e receba uma solução personalizada para sua empresa.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progresso</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-900 to-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Quiz Content */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <AnimatePresence mode="wait">
              {currentStep < questions.length ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-8">
                    <span className="text-blue-900 font-bold text-sm">
                      Pergunta {currentStep + 1} de {questions.length}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                      {questions[currentStep].question}
                    </h3>
                  </div>

                  <div className="space-y-4 mb-8">
                    {questions[currentStep].options.map((option, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <label
                          className={`flex items-center p-5 rounded-xl border-2 cursor-pointer transition-all hover:shadow-lg ${
                            answers[questions[currentStep].id] === option.value
                              ? 'border-blue-900 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={questions[currentStep].id}
                            value={option.value}
                            checked={answers[questions[currentStep].id] === option.value}
                            onChange={() => handleAnswer(questions[currentStep].id, option.value)}
                            className="w-5 h-5 text-blue-900 focus:ring-blue-900"
                          />
                          <span className="ml-4 text-gray-800 font-medium">
                            {option.label}
                          </span>
                        </label>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex justify-between">
                    <Button
                      onClick={handleBack}
                      variant="outline"
                      disabled={currentStep === 0}
                      className="px-6 py-3 rounded-full"
                    >
                      <ArrowLeft className="mr-2 w-4 h-4" />
                      Voltar
                    </Button>
                    <Button
                      onClick={handleNext}
                      disabled={!answers[questions[currentStep].id]}
                      className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-full"
                    >
                      {currentStep === questions.length - 1 ? 'Finalizar' : 'Próxima'}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      Quase lá! Deixe seus dados
                    </h3>
                    <p className="text-gray-600">
                      Para receber sua solução personalizada, precisamos de algumas informações.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all outline-none"
                        placeholder="Seu nome"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                          E-mail *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleFormChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all outline-none"
                          placeholder="seu@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                          Telefone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleFormChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all outline-none"
                          placeholder="(00) 00000-0000"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                        Empresa *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all outline-none"
                        placeholder="Nome da empresa"
                      />
                    </div>

                    <div className="flex justify-between pt-4">
                      <Button
                        type="button"
                        onClick={handleBack}
                        variant="outline"
                        className="px-6 py-3 rounded-full"
                      >
                        <ArrowLeft className="mr-2 w-4 h-4" />
                        Voltar
                      </Button>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Enviando...' : 'Enviar'}
                        <Send className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quiz;
