import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="text-xl font-bold mb-4">RB Ventures</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Консалтинговое агентство по развитию проектов. Мы помогаем бизнесу расти и достигать новых высот.
            </p>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Ссылки</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Главная</Link></li>
              <li><Link to="/cases" className="hover:text-white transition-colors">Кейсы</Link></li>
              <li><Link to="/partners" className="hover:text-white transition-colors">Партнеры</Link></li>
              <li><Link to="/digest" className="hover:text-white transition-colors">Дайджест</Link></li>
            </ul>
          </div>

          {/* Contacts Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Контакты</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="mailto:hello@rbventures.ru" className="hover:text-white transition-colors">hello@rbventures.ru</a></li>
              <li><a href="tel:+79991234567" className="hover:text-white transition-colors">+7 (999) 123-45-67</a></li>
              <li>Москва, Россия</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-center items-center text-sm text-slate-500">
          <p>© 2024 RB Ventures. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;