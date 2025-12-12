import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import logo from '../assets/lpmg_logo.png';

const Header = ({ onBackToHome }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', href: '#home' },
    { label: 'Serviços', href: '#services' },
    { label: 'Sustentabilidade', href: '#sustainability' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contato', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    // Se clicar em "Início" e estiver em um artigo, voltar para home
    if (href === '#home' && onBackToHome) {
      onBackToHome();
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('#home')}
            className="flex items-center space-x-2 transition-transform hover:scale-105 bg-transparent border-none cursor-pointer"
          >
            <img src={logo} alt="LPMG Logo" className="h-12 w-auto" />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                className="text-gray-700 hover:text-blue-900 font-medium transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <Button 
              onClick={() => scrollToSection('#quiz')}
              className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-full transition-all hover:shadow-lg"
            >
              Diagnóstico Gratuito
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700 hover:text-blue-900 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                  className="text-gray-700 hover:text-blue-900 font-medium transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
              <Button 
                onClick={() => scrollToSection('#quiz')}
                className="bg-blue-900 hover:bg-blue-800 text-white w-full py-3 rounded-full"
              >
                Diagnóstico Gratuito
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

