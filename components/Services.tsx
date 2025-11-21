import React from 'react';
import { Truck, Ship, Plane, Train } from 'lucide-react';

const services = [
  {
    title: 'Автоперевозки',
    description: 'Быстрая доставка грузов по России и Европе. Собственный парк современных автомобилей.',
    icon: <Truck className="w-10 h-10 text-brand-600" />,
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Морские перевозки',
    description: 'Экономичная доставка контейнеров из Китая, США и других стран. Работаем со всеми портами.',
    icon: <Ship className="w-10 h-10 text-brand-600" />,
    image: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Авиаперевозки',
    description: 'Срочная доставка грузов в любую точку мира за 1-3 дня. Идеально для ценных грузов.',
    icon: <Plane className="w-10 h-10 text-brand-600" />,
    image: 'https://images.unsplash.com/photo-1436491865332-7a6153217e27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Ж/Д перевозки',
    description: 'Надежная транспортировка крупногабаритных грузов на дальние расстояния.',
    icon: <Train className="w-10 h-10 text-brand-600" />,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb714d225?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4">Наши услуги</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Мы предлагаем полный спектр логистических решений для вашего бизнеса. 
            От одной коробки до негабаритного оборудования.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="mb-4 bg-brand-50 w-16 h-16 rounded-full flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;