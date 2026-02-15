import React from 'react';
import { Calendar } from 'lucide-react';

const Events = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-[60vh] flex flex-col">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Мероприятия</h1>
        <p className="text-lg text-slate-600">Встречи и вебинары с экспертами</p>
      </div>

      <div className="flex-grow flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-16 text-center max-w-2xl w-full">
          <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-slate-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            Мероприятия пока не планируются
          </h3>
          <p className="text-slate-500 mb-8">
            Но они скоро появятся! Следите за новостями
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Подписаться
          </button>
        </div>
      </div>
    </div>
  );
};

export default Events;