import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, FileSignature, LayoutDashboard, Shield, ChevronDown, TrendingDown, Clock, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const services = [
  {
    id: 'cession',
    icon: ArrowRightLeft,
    title: 'Цессия (Переуступка долга)',
    subtitle: 'Флагманская услуга',
    description: 'Передаём ваш долг инвестору, который выкупает его со скидкой. Вы платите меньше, инвестор зарабатывает, банк получает деньги.',
    benefits: [
      'Сокращение долга на 30-70%',
      'Быстрое решение (1-3 месяца)',
      'Законная альтернатива банкротству',
      'Сохранение кредитной истории',
    ],
    stats: {
      reduction: '60%',
      timeframe: '2 мес',
      cases: '250+',
    },
    color: 'gold',
    featured: true,
  },
  {
    id: 'settlement',
    icon: FileSignature,
    title: 'Мировые соглашения в суде',
    description: 'Договариваемся с кредитором о снижении суммы долга и комфортном графике погашения. Официальное закрытие обязательств.',
    benefits: [
      'Списание части долга',
      'Гибкий график платежей',
      'Остановка процентов',
      'Юридическая защита',
    ],
    stats: {
      reduction: '45%',
      timeframe: '3 мес',
      cases: '180+',
    },
    color: 'navy',
    featured: false,
  },
  {
    id: 'restructuring',
    icon: LayoutDashboard,
    title: 'Реструктуризация портфеля',
    description: 'Объединяем несколько кредитов в один с лучшими условиями. Снижаем ежемесячный платёж и общую переплату.',
    benefits: [
      'Один платёж вместо многих',
      'Снижение процентной ставки',
      'Увеличение срока погашения',
      'Улучшение cash flow',
    ],
    stats: {
      reduction: '35%',
      timeframe: '1 мес',
      cases: '120+',
    },
    color: 'emerald',
    featured: false,
  },
  {
    id: 'protection',
    icon: Shield,
    title: 'Правовая защита от коллекторов',
    description: 'Останавливаем незаконное давление коллекторов. Защищаем ваши права и спокойствие семьи.',
    benefits: [
      'Прекращение звонков',
      'Защита от угроз и оскорблений',
      'Жалобы в контролирующие органы',
      'Судебная защита',
    ],
    stats: {
      reduction: '100%',
      timeframe: '2 нед',
      cases: '200+',
    },
    color: 'navy',
    featured: false,
  },
];

export function Services() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });
  const [expandedId, setExpandedId] = useState<string | null>('cession');

  return (
    <section id="services" ref={ref} className="py-24 bg-gradient-to-b from-background via-navy/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Наши инструменты
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Арсенал{' '}
            <span className="text-gradient-gold">инструментов</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Комплексный подход к решению долговых проблем. Подбираем оптимальный инструмент под вашу ситуацию.
          </p>
        </motion.div>

        {/* Services Accordion */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                service.featured
                  ? 'bg-gradient-to-r from-navy to-navy-light border-2 border-gold/50'
                  : 'bg-white border border-gray-200 hover:border-gold/30'
              }`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(expandedId === service.id ? null : service.id)}
                className="w-full p-6 flex items-center gap-4 text-left"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  service.featured ? 'bg-gold/20' :
                  service.color === 'gold' ? 'bg-gold/10' :
                  service.color === 'navy' ? 'bg-navy/10' :
                  'bg-emerald-cta/10'
                }`}>
                  <service.icon className={`w-7 h-7 ${
                    service.featured ? 'text-gold' :
                    service.color === 'gold' ? 'text-gold' :
                    service.color === 'navy' ? 'text-navy' :
                    'text-emerald-cta'
                  }`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className={`font-heading text-xl font-semibold ${
                      service.featured ? 'text-white' : 'text-text-primary'
                    }`}>
                      {service.title}
                    </h3>
                    {service.featured && (
                      <span className="px-3 py-1 bg-gold/20 text-gold text-xs font-semibold rounded-full">
                        {service.subtitle}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mt-1 ${service.featured ? 'text-white/70' : 'text-text-secondary'}`}>
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Quick Stats */}
                  <div className="hidden sm:flex items-center gap-4">
                    <div className="text-center">
                      <TrendingDown className={`w-4 h-4 mx-auto mb-1 ${
                        service.featured ? 'text-gold' : 'text-emerald-cta'
                      }`} />
                      <span className={`text-xs font-semibold ${
                        service.featured ? 'text-white' : 'text-text-primary'
                      }`}>
                        -{service.stats.reduction}
                      </span>
                    </div>
                    <div className="text-center">
                      <Clock className={`w-4 h-4 mx-auto mb-1 ${
                        service.featured ? 'text-gold' : 'text-navy'
                      }`} />
                      <span className={`text-xs font-semibold ${
                        service.featured ? 'text-white' : 'text-text-primary'
                      }`}>
                        {service.stats.timeframe}
                      </span>
                    </div>
                  </div>

                  <ChevronDown className={`w-6 h-6 transition-transform ${
                    service.featured ? 'text-white/50' : 'text-text-secondary'
                  } ${expandedId === service.id ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className={`p-6 pt-0 border-t ${
                      service.featured ? 'border-white/10' : 'border-gray-100'
                    }`}>
                      <div className="grid md:grid-cols-2 gap-8 pt-6">
                        {/* Benefits */}
                        <div>
                          <h4 className={`font-semibold mb-4 ${
                            service.featured ? 'text-white' : 'text-text-primary'
                          }`}>
                            Преимущества
                          </h4>
                          <ul className="space-y-3">
                            {service.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-3">
                                <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                  service.featured ? 'text-gold' :
                                  service.color === 'gold' ? 'text-gold' :
                                  service.color === 'navy' ? 'text-navy' :
                                  'text-emerald-cta'
                                }`} />
                                <span className={service.featured ? 'text-white/80' : 'text-text-secondary'}>
                                  {benefit}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Stats */}
                        <div>
                          <h4 className={`font-semibold mb-4 ${
                            service.featured ? 'text-white' : 'text-text-primary'
                          }`}>
                            Статистика
                          </h4>
                          <div className={`grid grid-cols-3 gap-4 p-4 rounded-xl ${
                            service.featured ? 'bg-white/10' : 'bg-gray-50'
                          }`}>
                            <div className="text-center">
                              <span className={`block text-2xl font-heading font-bold ${
                                service.featured ? 'text-gold' : 'text-emerald-cta'
                              }`}>
                                {service.stats.reduction}
                              </span>
                              <span className={service.featured ? 'text-white/60 text-xs' : 'text-text-secondary text-xs'}>
                                Среднее снижение
                              </span>
                            </div>
                            <div className="text-center">
                              <span className={`block text-2xl font-heading font-bold ${
                                service.featured ? 'text-gold' : 'text-navy'
                              }`}>
                                {service.stats.timeframe}
                              </span>
                              <span className={service.featured ? 'text-white/60 text-xs' : 'text-text-secondary text-xs'}>
                                Срок решения
                              </span>
                            </div>
                            <div className="text-center">
                              <span className={`block text-2xl font-heading font-bold ${
                                service.featured ? 'text-gold' : 'text-gold'
                              }`}>
                                {service.stats.cases}
                              </span>
                              <span className={service.featured ? 'text-white/60 text-xs' : 'text-text-secondary text-xs'}>
                                Успешных кейсов
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
