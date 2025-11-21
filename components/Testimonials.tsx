import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Александр Петров',
    company: 'ООО "ТехноСтрой"',
    text: 'Работаем с LogiTrans уже 3 года. Ни разу не подвели со сроками. Особенно нравится возможность отслеживать груз в реальном времени.',
    rating: 5
  },
  {
    name: 'Елена Смирнова',
    company: 'Fashion Retail Group',
    text: 'Заказывали авиадоставку новой коллекции одежды из Италии. Все пришло в идеальном состоянии и быстрее заявленного срока.',
    rating: 5
  },
  {
    name: 'Дмитрий Волков',
    company: 'ИП Волков',
    text: 'Хорошие цены на сборные грузы. Для малого бизнеса это отличный вариант сэкономить на логистике.',
    rating: 4
  }
];

const stats = [
  { label: 'Доставок в год', value: '12 000+' },
  { label: 'Тонн груза', value: '500 000+' },
  { label: 'Партнеров', value: '350+' },
  { label: 'Своевременно', value: '98.5%' },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 border-b pb-12 border-gray-100">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-brand-600 mb-1">{stat.value}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4">Что говорят наши клиенты</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">"{review.text}"</p>
              <div>
                <div className="font-bold text-gray-900">{review.name}</div>
                <div className="text-sm text-brand-600">{review.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;