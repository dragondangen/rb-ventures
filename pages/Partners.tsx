import React from 'react';
import { MapPin } from 'lucide-react';

const PartnerCard = ({ name, tags }: { name: string; tags: string[] }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <h3 className="text-lg font-bold text-slate-900 mb-4">{name}</h3>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, idx) => (
        <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const Partners = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Партнеры</h1>
        <p className="text-lg text-slate-600">Сеть партнеров по странам и отраслям</p>
      </div>

      <div className="space-y-12">
        {/* Europe */}
        <section>
          <div className="flex items-center mb-6">
            <MapPin className="w-6 h-6 text-blue-600 mr-2" />
            <h2 className="text-xl font-bold text-slate-900">Европа</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PartnerCard name="Berlin Tech Fund" tags={['Инвестиции']} />
            <PartnerCard name="Amsterdam AI Lab" tags={['AI/ML']} />
          </div>
        </section>

        {/* Russia */}
        <section>
          <div className="flex items-center mb-6">
            <MapPin className="w-6 h-6 text-blue-600 mr-2" />
            <h2 className="text-xl font-bold text-slate-900">Россия</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PartnerCard name="Yandex Ventures" tags={['Инвестиции']} />
            <PartnerCard name="Kaspersky Labs" tags={['Безопасность']} />
          </div>
        </section>

        {/* Asia */}
        <section>
          <div className="flex items-center mb-6">
            <MapPin className="w-6 h-6 text-blue-600 mr-2" />
            <h2 className="text-xl font-bold text-slate-900">Азия</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PartnerCard name="Singapore Digital Hub" tags={['Инновации']} />
            <PartnerCard name="Tokyo Startup Ecosystem" tags={['Стартапы']} />
          </div>
        </section>
      </div>

      <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Хотите стать партнером?</h2>
        <p className="text-blue-100 mb-8">Обсудим возможности сотрудничества</p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Напишите нам
        </button>
      </div>
    </div>
  );
};

export default Partners;