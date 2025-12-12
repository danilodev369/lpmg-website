import './App.css';
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Challenges from './components/Challenges';
import Solutions from './components/Solutions';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Sustainability from './components/Sustainability';
import Quiz from './components/Quiz';
import Blog from './components/Blog';
import BlogArticle from './components/BlogArticle';
import AllArticles from './components/AllArticles';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedArticleId, setSelectedArticleId] = useState(null);

  const handleArticleClick = (articleId) => {
    setSelectedArticleId(articleId);
    setCurrentView('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAllArticles = () => {
    setCurrentView('allArticles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromArticle = () => {
    // Se veio de "Ver Todos os Artigos", volta para lá
    // Caso contrário, volta para home
    setCurrentView('allArticles');
    setSelectedArticleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedArticleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Header onBackToHome={handleBackToHome} />
      <main>
        {currentView === 'home' ? (
          <>
            <Hero />
            <Challenges />
            <Solutions />
            <Services />
            <Products onContactClick={handleContactClick} />
            <Gallery />
            <Sustainability />
            <Quiz />
            <Blog onArticleClick={handleArticleClick} onViewAllClick={handleViewAllArticles} />
            <Contact />
          </>
        ) : currentView === 'allArticles' ? (
          <AllArticles articleId={selectedArticleId} onArticleClick={handleArticleClick} onBack={handleBackToHome} />
        ) : currentView === 'article' ? (
          <BlogArticle articleId={selectedArticleId} onBack={handleBackFromArticle} />
        ) : null}
      </main>
      <Footer />
    </div>
  );
}

export default App;
