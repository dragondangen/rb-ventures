import React from 'react';
import { Mail, Phone, Send, MapPin, Clock } from 'lucide-react';

const Contacts = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Контакты</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info Cards */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email</p>
            <a href="mailto:hello@rbventures.ru" className="text-xl font-semibold text-slate-900 hover:text-blue-600 flex items-center">
              hello@rbventures.ru
            </a>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Телефон</p>
            <a href="tel:+79991234567" className="text-xl font-semibold text-slate-900 hover:text-blue-600">
              +7 (999) 123-45-67
            </a>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Telegram</p>
            <a href="https://t.me/rbventures" className="text-xl font-semibold text-slate-900 hover:text-blue-600">
              @rbventures
            </a>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Офис</p>
            <p className="text-xl font-semibold text-slate-900">Москва, Россия</p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex items-center text-blue-800">
            <Clock className="w-5 h-5 mr-3" />
            <span className="font-medium">Работаем: пн-пт 9:00-18:00 МСК</span>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Обсудить проект</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Имя *</label>
              <input type="text" id="name" className="w-full px-4 py-3 bg-white rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="Ваше имя" />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Телефон *</label>
              <input type="tel" id="phone" className="w-full px-4 py-3 bg-white rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="+7 (999) 123-45-67" />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
              <input type="email" id="email" className="w-full px-4 py-3 bg-white rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="your@email.com" />
            </div>

            <div>
              <label htmlFor="telegram" className="block text-sm font-medium text-slate-700 mb-1">Telegram (опционально)</label>
              <input type="text" id="telegram" className="w-full px-4 py-3 bg-white rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="@yourprofile" />
            </div>

            <div>
              <label htmlFor="project" className="block text-sm font-medium text-slate-700 mb-1">О проекте *</label>
              <textarea id="project" rows={4} className="w-full px-4 py-3 bg-white rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none" placeholder="Расскажите о вашей идее, стадии проекта, целях..."></textarea>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
              <Send className="w-5 h-5 mr-2" />
              Отправить заявку
            </button>
            <p className="text-center text-slate-500 text-sm">✓ Ответим в течение 24 часов</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contacts;