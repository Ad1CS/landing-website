import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80" 
          alt="Логистический склад и грузовики" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/80 to-brand-900/40"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center md:text-left md:flex md:items-center">
        <div className="md:w-2/3 lg:w-1/2 text-white space-y-8">
          <div className="inline-flex items-center bg-accent-500/20 border border-accent-500/50 px-4 py-1.5 rounded-full text-accent-200 text-sm font-semibold uppercase tracking-wider mb-2 backdrop-blur-sm">
            <CheckCircle className="w-4 h-4 mr-2" />
            Гарантия сроков доставки
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Международная логистика <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-orange-300">без границ</span> и задержек
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed">
            Доставим ваш груз из любой точки мира. Берем на себя таможню, страховку и ВЭД. 
            Получите расчет стоимости за 15 минут.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('funnel')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-accent-600 hover:bg-accent-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition flex items-center justify-center shadow-lg shadow-accent-600/30 transform hover:-translate-y-1"
            >
              Рассчитать стоимость
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-lg font-bold text-lg transition flex items-center justify-center"
            >
              Наши услуги
            </button>
          </div>

          <div className="pt-8 flex items-center justify-center md:justify-start space-x-8 border-t border-white/10 mt-8">
            <div>
              <span className="block text-3xl font-bold text-white">15+</span>
              <span className="text-sm text-gray-300">лет опыта</span>
            </div>
            <div>
              <span className="block text-3xl font-bold text-white">10k+</span>
              <span className="text-sm text-gray-300">клиентов</span>
            </div>
            <div>
              <span className="block text-3xl font-bold text-white">50+</span>
              <span className="text-sm text-gray-300">стран</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;