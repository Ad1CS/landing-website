import React, { useState } from 'react';
import { CheckCircle, ArrowRight, ArrowLeft, Package, MapPin, User, Mail } from 'lucide-react';

interface FormData {
  transportType: string;
  from: string;
  to: string;
  weight: string;
  name: string;
  phone: string;
  email: string;
}

const FunnelForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    transportType: 'auto',
    from: '',
    to: '',
    weight: '',
    name: '',
    phone: '',
    email: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    // Basic validation
    if (step === 1 && !formData.weight) return;
    if (step === 2 && (!formData.from || !formData.to)) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  const renderProgressBar = () => {
    return (
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
              step >= item ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {item}
            </div>
            {item < 3 && (
              <div className={`w-16 h-1 mx-2 rounded transition-colors duration-300 ${step > item ? 'bg-brand-600' : 'bg-gray-200'}`}></div>
            )}
          </div>
        ))}
      </div>
    );
  };

  if (submitted) {
    return (
      <section id="funnel" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-10 text-center shadow-lg">
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6 animate-bounce" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Заявка успешно принята!</h3>
            <p className="text-lg text-gray-600 mb-6">
              Спасибо, {formData.name}. Мы отправили подтверждение на <b>{formData.email}</b>. 
              <br/>Менеджер свяжется с вами по номеру {formData.phone} в течение 15 минут.
            </p>
            <div className="bg-white p-4 rounded-lg border border-green-100 inline-block text-left text-sm text-gray-500">
                <p>Номер заявки: <span className="font-mono font-bold text-gray-900">#LOG-{Math.floor(Math.random() * 10000)}</span></p>
            </div>
            <div className="mt-8">
                <button 
                  onClick={() => { setSubmitted(false); setStep(1); setFormData({transportType: 'auto', from: '', to: '', weight: '', name: '', phone: '', email: ''}); }}
                  className="text-brand-600 font-semibold hover:text-brand-800 transition"
                >
                  Рассчитать еще одну перевозку
                </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="funnel" className="py-24 bg-brand-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-800 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-brand-700 rounded-full opacity-50 blur-3xl"></div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Рассчитайте стоимость доставки</h2>
          <p className="text-brand-100 text-lg">Заполните форму и получите коммерческое предложение со скидкой 5%</p>
        </div>

        <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-6 md:p-12">
          {renderProgressBar()}

          <form onSubmit={handleSubmit} className="min-h-[320px] flex flex-col justify-between">
            {step === 1 && (
              <div className="space-y-6 animate-in slide-in-from-right duration-300">
                <h3 className="text-2xl font-bold flex items-center text-gray-900"><Package className="mr-3 text-brand-600 w-6 h-6"/> Параметры груза</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                     <label className="block text-sm font-semibold text-gray-700 mb-2">Тип транспорта</label>
                     <div className="relative">
                        <select 
                            name="transportType"
                            value={formData.transportType}
                            onChange={handleChange}
                            className="w-full border-gray-300 border rounded-lg p-4 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none appearance-none bg-white"
                        >
                            <option value="auto">Автоперевозка (Еврофура)</option>
                            <option value="sea">Морской контейнер</option>
                            <option value="air">Авиаперевозка</option>
                            <option value="rail">Ж/Д Контейнер</option>
                            <option value="groupage">Сборный груз</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                     </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Вес груза (кг)</label>
                    <input 
                      type="number" 
                      name="weight"
                      placeholder="Например: 500"
                      value={formData.weight}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-4 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right duration-300">
                 <h3 className="text-2xl font-bold flex items-center text-gray-900"><MapPin className="mr-3 text-brand-600 w-6 h-6"/> Маршрут следования</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Откуда</label>
                      <input 
                        type="text" 
                        name="from"
                        placeholder="Страна, Город отправления"
                        value={formData.from}
                        onChange={handleChange}
                        className="w-full border-gray-300 border rounded-lg p-4 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Куда</label>
                      <input 
                        type="text" 
                        name="to"
                        placeholder="Страна, Город назначения"
                        value={formData.to}
                        onChange={handleChange}
                        className="w-full border-gray-300 border rounded-lg p-4 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                        required
                      />
                    </div>
                 </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right duration-300">
                <h3 className="text-2xl font-bold flex items-center text-gray-900"><User className="mr-3 text-brand-600 w-6 h-6"/> Контакты получателя</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Ваше имя</label>
                      <input 
                        type="text" 
                        name="name"
                        placeholder="Иван Петров"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border-gray-300 border rounded-lg p-4 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Телефон</label>
                      <input 
                        type="tel" 
                        name="phone"
                        placeholder="+7 (999) 000-00-00"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border-gray-300 border rounded-lg p-4 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                        required
                      />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
                        <input 
                            type="email" 
                            name="email"
                            placeholder="ivan@company.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border-gray-300 border rounded-lg p-4 pl-12 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                            required
                        />
                    </div>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-xs text-gray-500">
                   Нажимая кнопку "Получить расчет", вы соглашаетесь с <a href="#" className="underline text-gray-700">политикой конфиденциальности</a> и даете согласие на обработку персональных данных.
                 </div>
              </div>
            )}

            <div className="mt-10 flex justify-between pt-6 border-t border-gray-100">
              {step > 1 ? (
                <button 
                  type="button" 
                  onClick={handleBack}
                  className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold transition"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Назад
                </button>
              ) : (
                <div></div> 
              )}
              
              {step < 3 ? (
                <button 
                  type="button" 
                  onClick={handleNext}
                  className="flex items-center bg-brand-600 hover:bg-brand-700 text-white px-10 py-3 rounded-lg font-bold transition shadow-lg transform active:scale-95"
                >
                  Далее <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              ) : (
                <button 
                  type="submit"
                  className="flex items-center bg-accent-600 hover:bg-accent-700 text-white px-10 py-3 rounded-lg font-bold transition shadow-xl shadow-accent-500/30 transform active:scale-95"
                >
                  Получить расчет
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FunnelForm;