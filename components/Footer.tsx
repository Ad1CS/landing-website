import React from 'react';
import { Truck, Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Truck className="text-accent-500 w-8 h-8" />
              <span className="text-2xl font-bold">Logi<span className="text-accent-500">Trans</span></span>
            </div>
            <p className="text-gray-400 mb-6">
              Надежный партнер в мире логистики. Мы соединяем бизнесы и людей по всему миру.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Услуги</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-accent-500 transition">Международные перевозки</a></li>
              <li><a href="#" className="hover:text-accent-500 transition">Таможенное оформление</a></li>
              <li><a href="#" className="hover:text-accent-500 transition">Складская логистика</a></li>
              <li><a href="#" className="hover:text-accent-500 transition">Страхование грузов</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-6">Компания</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-accent-500 transition">О нас</a></li>
              <li><a href="#" className="hover:text-accent-500 transition">Карьера</a></li>
              <li><a href="#" className="hover:text-accent-500 transition">Новости</a></li>
              <li><a href="#" className="hover:text-accent-500 transition">Контакты</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-lg font-bold mb-6">Контакты</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent-500 mr-3 mt-0.5" />
                <span>г. Москва, Пресненская наб., 12,<br/>Башня Федерация</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent-500 mr-3" />
                <a href="tel:+78001234567" className="hover:text-white">8 (800) 123-45-67</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent-500 mr-3" />
                <a href="mailto:info@logitrans.ru" className="hover:text-white">info@logitrans.ru</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} LogiTrans. Все права защищены.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;