import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import FunnelForm from './components/FunnelForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AIQuoteAssistant from './components/AIQuoteAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      <Header />
      <main>
        <Hero />
        <Services />
        <FunnelForm />
        <div id="features" className="py-16 bg-white">
             {/* Simple Features/Benefits Section */}
             <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-12 text-brand-900">Почему выбирают нас</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 border border-gray-100 rounded-xl bg-brand-50/50">
                        <h3 className="text-xl font-bold mb-3 text-brand-700">Скорость</h3>
                        <p className="text-gray-600">Оптимизированные маршруты позволяют доставлять грузы на 20% быстрее конкурентов.</p>
                    </div>
                    <div className="p-6 border border-gray-100 rounded-xl bg-brand-50/50">
                        <h3 className="text-xl font-bold mb-3 text-brand-700">Надежность</h3>
                        <p className="text-gray-600">Полное страхование грузов и GPS-трекинг на всем пути следования.</p>
                    </div>
                    <div className="p-6 border border-gray-100 rounded-xl bg-brand-50/50">
                        <h3 className="text-xl font-bold mb-3 text-brand-700">Поддержка 24/7</h3>
                        <p className="text-gray-600">Персональный менеджер всегда на связи для решения любых вопросов.</p>
                    </div>
                </div>
             </div>
        </div>
        <Testimonials />
      </main>
      <Footer />
      <AIQuoteAssistant />
    </div>
  );
};

export default App;