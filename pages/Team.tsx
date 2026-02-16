import React, { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';

interface Member {
  name: string;
  image: string;
  bio: string;
}

interface Section {
  title: string;
  members: Member[];
}

// Helper to convert HTTP URLs to HTTPS via a proxy to avoid Mixed Content errors and encoding issues
const getSecureUrl = (url: string) => {
  const cleanUrl = url.replace(/^https?:\/\//, '');
  return `https://images.weserv.nl/?url=${encodeURIComponent(cleanUrl)}&w=600&q=85&output=jpg`;
};

const teamData: Section[] = [
  {
    title: "Старшие партнеры и члены Совета директоров",
    members: [
      {
        name: "Константин Джимбинов",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2017/01/837A6567.jpg"),
        bio: "Константин является сооснователем и членом Совета директоров RB Partners Group и имеет более чем 25-летний опыт работы в банковском секторе и финансовом консультировании. До создания RB Partners являлся Вице-президентом Банка ВТБ и Руководителем MIS Альфа-Банка. В 1996-2000 гг., являясь Менеджером компании PwC, руководил проектами по оказанию консультационных услуг крупнейшим российским и международным финансовым институтам. Константин является членом Экспертного совета при Московской бирже. Константин с отличием окончил Финансовую Академию при Правительстве РФ, имеет степень кандидата экономических наук, является приглашенным преподавателем Московской школы управления СКОЛКОВО. Константин осуществляет общую координацию деятельности компаний Группы."
      },
      {
        name: "Александр Идрисов",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2022/01/Idrisov-photo-1-1.png"),
        bio: "Александр является независимым директором, Председателем Совета директоров RB Partners Group и одним из ведущих экспертов в области стратегического консультирования и корпоративных финансов в России. В начале 2000-х году был избран Президентом Национальной гильдии инвестиционных и финансовых аналитиков (GIFA) и представлял Российскую Федерацию в Европейской федерации объединений финансовых аналитиков (EFFAS) и Всемирной ассоциации сертифицированных международных инвестиционных аналитиков (ACIIA). Александр является основателем Strategy Partners Group — российского лидера стратегического консалтинга, реализовавшего сотни проектов в интересах корпоративных и государственных клиентов в различных секторах экономики. Александр соучредитель Think Tank — Eurasia Competitiveness Institute (Бельгия). В настоящее время Александр является членом Советов директоров нескольких ведущих компаний в следующих секторах экономики: Строительство и инжиниринг, FMCG, Digital и AI решения."
      },
      {
        name: "Алексей Горячев",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2017/01/837A6483.jpg"),
        bio: "Алексей имеет более чем 25 летний опыт работы в областях инвестиций и финансового консультирования. До присоединения к RB Partners в качестве Старшего партнера, сооснователь и Управляющий партнер RMG Partners (2014-2016гг). Начал свою карьеру экономистом в Госкомстате РФ в 1989 году. В 1990-1991 главный эксперт фондового отдела РТСБ – первой российской биржи, в 1991-1992 сооснователь и директор одной из первых в России инвестиционных компаний “Акции России”, в 1992-1994 — Управляющий Национального инвестиционного фонда, 1994 -2014 ОАО РМГ — Сооснователь, Президент, Председатель Совета директоров. Образование: Финансовая Академия при Правительстве РФ, MBA Kennedy Western University, Executive MBA Сколково, Berkeley HAAS, Harvard Business School. Глава YPO Moscow. Мастер Бизнеса, EY Предприниматель года 2015. Алексей руководит проектами в области сопровождения сделок M&A."
      }
    ]
  },
  {
    title: "Старшие партнеры и партнеры",
    members: [
      {
        name: "Максим Cельцер",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2021/05/Максим-Cельцер.png"),
        bio: "Максим — банкир с более чем 20 — летним опытом прямых инвестиций, слияний и поглощений, рынков капитала и финансовых операций. За эти годы Максим работал над трансграничными сделками с клиентами на развивающихся рынках в Центральной и Восточной Европе, России, Израиле, Сингапуре, Японии и Китае. Максим занимал руководящие должности в Haitong Securities, STJ Advisors, Nomura и Daiwa-SMBC. Максим начал свою банковскую карьеру в казначействе Bank of Montreal в Торонто, а затем перешел в ЕБРР в Лондоне в Группу финансовых организаций. Максим консультировал частные и государственные компании и банки по вопросам привлечения капитала, прямых инвестиций и финансирования сделок."
      },
      {
        name: "Арсений Даббах",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2019/08/Арсений-Даббах.png"),
        bio: "Арсений имеет более 20 лет опыта работы в области продаж, маркетинга и финансов. До присоединения к RB Partners в качестве Партнера, являлся сооснователем и Управляющим партнером RMG Partners. Начал свою карьеру в ИТ отрасли в компании 3М в 1995 году. Работал в маркетинге и продажах в различных технологических компаниях Duracell, Digitex Europe и др. В 2005-2010 сооснователь и Управляющий партнер, инвест-бутик Gurus Capital. 2010-2014 RMG Partners, Директор по корпоративным финансам и руководитель инвестиционного блока. Инвестор и член совета директоров в ряде технологических стартапов. Член совета директоров и руководитель комитета по венчурным инвестициям Национальной Ассоциации Участников Рынка Альтернативных Инвестиций."
      },
      {
        name: "Александр Лукин",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2022/01/aleksandr-lukin.jpg"),
        bio: "Александр имеет более чем 25-летний опыт работы в области финансов. До прихода в RB Partners занимал позиции Заместителя Генерального директора ГК Базовый Элемент, Финансового директора Deutsche UFG, Члена Правления Газпром Медиа, а также руководящие позиции в Группе Спутник и НТВ Плюс. Александр также работал членом Совета директоров компании Element Leasing. Александр окончил МГУ им. Ломоносова, является членом Ассоциации Дипломированных Бухгалтеров (ACCA), Великобритания, имеет квалификацию в области корпоративного управления Chartered Director. Александр руководит проектами в области сопровождения сделок M&A."
      }
    ]
  },
  {
    title: "Консультационный совет",
    members: [
      {
        name: "Стивен Прайс",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2018/02/imgonline-com-ua-Black-White-jfPGQEt3uXenw5zk.jpg"),
        bio: "Стивен имеет более 40 лет опыта работы в финансовом секторе. Его опыт работы включает проекты для Всемирного банка, Международного валютного фонда и Европейского банка реконструкции и развития. До создания RB Partners, Стивен занимал должность Старшего партнера в компании E&Y (Великобритания). В середине 90-х годов, работая в E&Y, он организовал международную группу, предоставляющую услуги в области корпоративного финансирования на развивающихся рынках. Стивен окончил с отличием Университет Лидса (Великобритания)."
      },
      {
        name: "Конг Чи Кеонг",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2018/02/22222-e1598348080194.jpg"),
        bio: "Инвестиционный банкир с более чем 30-летним опытом консультирования в сфере M&A, рынков капитала и привлечения финансирования в Азии. Базируясь в Сингапуре, занимал руководящие должности в японских промышленных корпорациях, таких как «Nomura» и компаниях, связанных с «Temasek», где возглавлял инвестиционно-банковскую деятельность в Юго-Восточной Азии. В настоящее время является управляющим партнером компании «Athena Advisors Ltd.», консультируя крупных транснациональных китайских, корейских и японских клиентов по вопросам M&A и долгового финансирования."
      },
      {
        name: "Майкл Вард",
        image: getSecureUrl("www.rbpartners.ru/wp-content/uploads/2018/02/CVpic1-e1598347851216.jpg"),
        bio: "Профессиональный инвестиционный банкир с более чем 30-летним опытом работы в «Royal Bank of Scotland» (руководитель международного сектора автомобильной промышленности) и в «Nomura Group» (руководитель консультационного отдела европейского автомобильного сектора). Консультировал правительств и корпораций в странах с развивающейся и зрелой экономикой в Европе, Азии и США. С недавнего времени предоставляет независимые консультационные услуги в сфере корпоративных финансов, M&A и стратегического консалтинга ведущим европейским клиентам через компанию «Ward Corporate Finance Ltd», специализируясь на автомобильном секторе."
      }
    ]
  }
];

const Team = () => {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Команда RB Partners</h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Эксперты с многолетним опытом в стратегическом консалтинге, инвестициях и корпоративном управлении.
        </p>
      </div>

      <div className="space-y-20">
        {teamData.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-2xl font-bold text-slate-800 mb-8 border-l-4 border-blue-600 pl-4">
              {section.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.members.map((member, mIdx) => (
                <div 
                  key={mIdx} 
                  className="group bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
                  onClick={() => setSelectedMember(member)}
                >
                  <div className="aspect-[3/4] overflow-hidden relative bg-slate-100">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 text-4xl font-bold">
                      {getInitials(member.name)}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-white font-medium flex items-center">
                        Подробнее <ChevronRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{member.name}</h3>
                    <p className="text-slate-500 text-sm line-clamp-4 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedMember && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedMember(null)}
        >
          <div 
            className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row relative animate-in zoom-in-95 duration-200"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-900 backdrop-blur-sm"
            >
              <X size={24} />
            </button>

            <div className="md:w-2/5 shrink-0 bg-slate-50">
              <img 
                src={selectedMember.image} 
                alt={selectedMember.name} 
                className="w-full h-64 md:h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
               <div className="hidden w-full h-64 md:h-full flex items-center justify-center bg-blue-100 text-blue-600 text-6xl font-bold">
                  {getInitials(selectedMember.name)}
               </div>
            </div>

            <div className="p-8 md:p-10 md:w-3/5">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
                {selectedMember.name}
              </h3>
              <div className="prose prose-slate text-slate-600 leading-relaxed space-y-4">
                {selectedMember.bio.split('. ').map((sentence, i) => (
                  <span key={i}>{sentence}. </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;