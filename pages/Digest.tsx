import React from 'react';
import { FileText, Download } from 'lucide-react';

const Digest = () => {
  const files = [
    {
      title: 'Тренды цифровизации в 2024',
      size: 'PDF • 2.4 MB',
    },
    {
      title: 'Гайд по привлечению инвестиций',
      size: 'PDF • 1.8 MB',
    },
    {
      title: 'Метрики успеха для стартапов',
      size: 'PDF • 3.2 MB',
    },
    {
      title: 'Чек-лист запуска MVP',
      size: 'PDF • 0.9 MB',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Дайджест</h1>
        <p className="text-lg text-slate-600">Полезные материалы для развития вашего проекта</p>
      </div>

      <div className="space-y-4">
        {files.map((file, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition-shadow group">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-100 transition-colors">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{file.title}</h3>
                <p className="text-sm text-slate-500">{file.size}</p>
              </div>
            </div>
            <button className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
              <Download className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Новые материалы еженедельно</h2>
        <p className="text-blue-100 mb-8">Получайте свежие инсайты прямо в Telegram</p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Подписаться
        </button>
      </div>
    </div>
  );
};

export default Digest;