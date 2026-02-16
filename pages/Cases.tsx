import React from 'react';

interface CaseCardProps {
  title: string;
  category: string;
  description: string;
  stats: string;
  color: string;
}

const CaseCard: React.FC<CaseCardProps> = ({ title, category, description, stats, color }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className={`h-48 ${color} p-6 flex items-start justify-between`}>
      <span className="text-slate-700 font-medium px-3 py-1 bg-white/50 backdrop-blur-sm rounded-full text-sm">
        {title}
      </span>
      <span className="bg-white text-blue-700 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
        {stats}
      </span>
    </div>
    <div className="p-8">
      <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
        {category}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const Cases = () => {
  const cases = [
    {
      title: 'Fintech стартап: от идеи до Series A',
      category: 'Финтех',
      description: 'Помогли валидировать гипотезу, собрать команду и привлечь 2М инвестиций',
      stats: '+$2M',
      color: 'bg-blue-100', // Uses new red palette
    },
    {
      title: 'Масштабирование SaaS платформы',
      category: 'SaaS',
      description: 'Увеличили выручку на 300% за 18 месяцев благодаря оптимизации продукта',
      stats: '+300%',
      color: 'bg-emerald-100', // Changed from indigo to emerald
    },
    {
      title: 'Выход E-commerce на EU рынок',
      category: 'E-commerce',
      description: 'Локализация, налоговая стратегия, логистика - успешный выход на 5 стран',
      stats: '5 стран',
      color: 'bg-amber-100', // Changed from sky to amber
    },
    {
      title: 'Трансформация традиционного бизнеса',
      category: 'Digital',
      description: 'Перевели оффлайн бизнес в онлайн, создали CRM и увеличили продажи в 2х',
      stats: '+200%',
      color: 'bg-slate-200',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Наше портфолио</h1>
        <p className="text-lg text-slate-600">Истории успеха наших клиентов</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cases.map((item, index) => (
          <CaseCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Cases;