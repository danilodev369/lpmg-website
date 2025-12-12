import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ArrowUp } from 'lucide-react';
import logo from '../assets/lpmg_logo.png';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const links = {
    services: [
      { label: 'Zincagem Eletrolítica', href: '#services' },
      { label: 'Corte a Laser', href: '#services' },
      { label: 'Dobra CNC', href: '#services' },
      { label: 'Indústria 4.0', href: '#services' }
    ],
    company: [
      { label: 'Sobre Nós', href: '#home' },
      { label: 'Sustentabilidade', href: '#sustainability' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contato', href: '#contact' }
    ]
  };

  const socialLinks = [
    { icon: Instagram, url: '#', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Facebook, url: '#', label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: Linkedin, url: '#', label: 'LinkedIn', color: 'hover:text-blue-700' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div>
            <img src={logo} alt="LPMG Logo" className="h-16 w-auto mb-6 brightness-0 invert" />
            <p className="text-gray-400 mb-6 leading-relaxed">
              Excelência em zincagem eletrolítica e soluções integradas para tratamento de superfícies com tecnologia e sustentabilidade.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-3 bg-white/10 backdrop-blur-sm rounded-lg ${social.color} transition-all`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Serviços</h4>
            <ul className="space-y-3">
              {links.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all mr-0 group-hover:mr-2" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Empresa</h4>
            <ul className="space-y-3">
              {links.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all mr-0 group-hover:mr-2" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-blue-500" />
                <span className="text-sm">
                  Rua David de Souza Franco, 100<br />
                  Distrito Industrial<br />
                  Guaranésia-MG, CEP 37810-000
                </span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 flex-shrink-0 text-blue-500" />
                <div className="text-sm">
                  <div>(35) 3555-1714</div>
                  <div>(11) 91390-0559</div>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 flex-shrink-0 text-blue-500" />
                <a href="mailto:comercial@lpmgbr.com.br" className="text-sm hover:text-white transition-colors">
                  comercial@lpmgbr.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} LPMG - Zincagem e Tratamento de Superfícies. Todos os direitos reservados.
            </p>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-blue-900 hover:bg-blue-800 rounded-full transition-all shadow-lg hover:shadow-xl"
              aria-label="Voltar ao topo"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

