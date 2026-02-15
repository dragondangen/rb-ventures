import React from 'react';

interface TeamMemberProps {
  name: string;
  role: string;
  desc: string;
  initials: string;
  color: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, desc, initials, color }) => (
  <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300">
    <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center mb-6 text-white text-xl font-bold`}>
      {initials}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-1">{name}</h3>
    <p className="text-blue-600 font-medium text-sm mb-4">{role}</p>
    <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Team = () => {
  const team = [
    {
      name: 'Иван Петров',
      role: 'Основатель, стратегический консультант',
      desc: '15+ лет в консалтинге, экс-сотрудник McKinsey',
      initials: 'ИП',
      color: 'bg-blue-600',
    },
    {
      name: 'Мария Сидорова',
      role: 'Head of Operations',
      desc: 'Эксперт по масштабированию, опыт в 5 стартапах',
      initials: 'МС',
      color: 'bg-indigo-500',
    },
    {
      name: 'Алексей Соколов',
      role: 'Консультант по финтеху',
      desc: 'Бывший продакт-менеджер в Sberbank',
      initials: 'АС',
      color: 'bg-sky-500',
    },
    {
      name: 'Елена Васильева',
      role: 'Консультант по маркетингу',
      desc: 'Запустила 20+ успешных кампаний',
      initials: 'ЕВ',
      color: 'bg-blue-500',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Команда</h1>
        <p className="text-lg text-slate-600">Встречайте экспертов, которые помогут вашему проекту</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {team.map((member, idx) => (
          <TeamMember key={idx} {...member} />
        ))}
      </div>
    </div>
  );
};

export default Team;