import { motion } from 'framer-motion';
import { Search, FileText, HandshakeIcon, ShieldCheck, ChevronRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Стратегическая разведка',
    description: 'Бесплатный аудит долгов. Составляем полную карту кредиторов, анализируем риски и возможности.',
    details: ['Анализ всех кредитных договоров', 'Проверка законности начислений', 'Оценка перспектив урегулирования'],
    color: 'gold',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Разработка плана',
    description: 'Предлагаем 2-3 варианта решения: цессия, рассрочка, мировое соглашение. Заключаем договор.',
    details: ['Несколько сценариев выхода', 'Прогноз по сумме и срокам', 'Прозрачная комиссия'],
    color: 'navy',
  },
  {
    number: '03',
    icon: HandshakeIcon,
    title: 'Операция «Урегулирование»',
    description: 'Мы ведём все переговоры. Вы получаете регулярные отчёты. Доводим до подписания соглашения.',
    details: ['Переговоры со всеми кредиторами', 'Юридическое сопровождение', 'Еженедельные отчёты'],
    color: 'emerald',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Гарантийное сопровождение',
    description: 'Контролируем исполнение соглашения. Вы спокойны, долг урегулирован навсегда.',
    details: ['Мониторинг платежей', 'Защита от претензий', 'Закрытие исполнительных производств'],
    color: 'gold',
  },
];

export function Process() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="process" ref={ref} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
            <ChevronRight className="w-4 h-4" />
            Как мы работаем
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Процесс: От хаоса к порядку за{' '}
            <span className="text-gradient-gold">4 шага</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Структурированный подход, основанный на 15-летнем опыте и 500+ успешных кейсах
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-navy to-gold transform -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`lg:flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-6 lg:p-8 group">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        step.color === 'gold' ? 'bg-gold/10' :
                        step.color === 'navy' ? 'bg-navy/10' :
                        'bg-emerald-cta/10'
                      }`}>
                        <step.icon className={`w-7 h-7 ${
                          step.color === 'gold' ? 'text-gold' :
                          step.color === 'navy' ? 'text-navy' :
                          'text-emerald-cta'
                        }`} />
                      </div>
                      <div>
                        <span className={`text-sm font-semibold ${
                          step.color === 'gold' ? 'text-gold' :
                          step.color === 'navy' ? 'text-navy' :
                          'text-emerald-cta'
                        }`}>
                          Шаг {step.number}
                        </span>
                        <h3 className="font-heading text-xl font-semibold text-text-primary mt-1">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <ul className="space-y-2">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2 text-sm text-text-secondary">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            step.color === 'gold' ? 'bg-gold' :
                            step.color === 'navy' ? 'bg-navy' :
                            'bg-emerald-cta'
                          }`} />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center Point */}
                <div className="hidden lg:flex lg:w-2/12 justify-center py-8">
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
                      className={`w-16 h-16 rounded-full flex items-center justify-center border-4 ${
                        step.color === 'gold' ? 'bg-gold border-gold/30' :
                        step.color === 'navy' ? 'bg-navy border-navy/30' :
                        'bg-emerald-cta border-emerald-cta/30'
                      }`}
                    >
                      <span className="font-heading font-bold text-white text-xl">
                        {step.number}
                      </span>
                    </motion.div>
                    {/* Pulse Effect */}
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`absolute inset-0 rounded-full ${
                        step.color === 'gold' ? 'bg-gold' :
                        step.color === 'navy' ? 'bg-navy' :
                        'bg-emerald-cta'
                      }`}
                    />
                  </div>
                </div>

                {/* Empty Space for Alternating Layout */}
                <div className="hidden lg:block lg:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-text-secondary mb-6">
            Готовы начать с первого шага? Получите бесплатный аудит долгов
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-navy font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            Начать аудит
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
