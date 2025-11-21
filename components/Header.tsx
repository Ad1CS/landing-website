import React, { useState, useEffect } from 'react';
import { Menu, X, Truck, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <div className="bg-brand-600 p-2 rounded-lg">
            <Truck className="text-white w-6 h-6" />
          </div>
          <span className={`text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'} md:text-brand-900`}>
            Logi<span className="text-accent-600">Trans</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {['Услуги', 'Преимущества', 'Отзывы'].map((item, idx) => {
            const ids = ['services', 'features', 'testimonials'];
            return (
              <button
                key={item}
                onClick={() => scrollToSection(ids[idx])}
                className={`font-medium hover:text-accent-500 transition ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <a 
            href="tel:+78001234567" 
            className={`hidden md:flex items-center space-x-2 font-bold ${
              isScrolled ? 'text-brand-700' : 'text-white'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>8 (800) 123-45-67</span>
          </a>
          <button 
            onClick={() => scrollToSection('funnel')}
            className="hidden md:block bg-accent-500 hover:bg-accent-600 text-white px-6 py-2 rounded-full font-semibold transition transform hover:scale-105 shadow-lg"
          >
            Рассчитать
          </button>

          <button 
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className={isScrolled ? 'text-gray-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t">
          <div className="flex flex-col p-4 space-y-4">
            {['Услуги', 'Преимущества', 'Отзывы'].map((item, idx) => {
               const ids = ['services', 'features', 'testimonials'];
               return (
                <button
                  key={item}
                  onClick={() => scrollToSection(ids[idx])}
                  className="text-left text-gray-700 font-medium py-2 border-b border-gray-100"
                >
                  {item}
                </button>
               )
            })}
             <button 
              onClick={() => scrollToSection('funnel')}
              className="bg-accent-500 text-white py-3 rounded-lg font-bold text-center mt-2"
            >
              Рассчитать стоимость
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;