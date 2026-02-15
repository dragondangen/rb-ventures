import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Target, Users, Check, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-slate-50 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            Стратегический консалтинг для проектов
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Превратим ваш проект в успех
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Помогаем стартапам и компаниям развиваться благодаря стратегическому консалтингу и проверенным методам.
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-blue-600/20"
          >
            Обсудить проект
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-32">
            {[
              {
                icon: <Zap className="w-8 h-8 text-blue-600" />,
                title: 'Для стартапов',
                desc: 'Валидация идеи, построение MVP, привлечение инвестиций',
              },
              {
                icon: <Target className="w-8 h-8 text-blue-600" />,
                title: 'Для компаний',
                desc: 'Масштабирование, выход на новые рынки, цифровая трансформация',
              },
              {
                icon: <Users className="w-8 h-8 text-blue-600" />,
                title: 'Для инвесторов',
                desc: 'Due diligence, анализ рынка, оценка потенциала',
              },
            ].map((card, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-xl border border-slate-100 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                <p className="text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Почему выбирают нас</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {[
              { title: '15+ лет опыта', desc: 'Команда экспертов в консалтинге и развитии проектов' },
              { title: '200+ успешных проектов', desc: 'Доказанные результаты в разных индустриях' },
              { title: 'Индивидуальный подход', desc: 'Каждый проект уникален, как и наше решение' },
              { title: 'Полная прозрачность', desc: 'Честная коммуникация на каждом шаге' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start">
                <div className="flex-shrink-0 mr-4 mt-1">
                   <Check className="w-6 h-6 text-blue-300" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-blue-100">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 text-center text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Готовы начать?</h2>
          <p className="text-lg text-slate-400 mb-10">
            Обсудим вашу идею и найдем лучший путь развития проекта
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
          >
            Начать консультацию
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;