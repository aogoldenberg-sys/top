import { motion } from 'framer-motion';
import { Award, Users, TrendingUp, Briefcase, GraduationCap, Shield } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useCounter } from '@/hooks/useCounter';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  { icon: Briefcase, value: 15, suffix: '+', label: 'лет опыта', color: 'gold' },
  { icon: Users, value: 500, suffix: '+', label: 'успешных кейсов', color: 'navy' },
  { icon: TrendingUp, value: 2, suffix: ' млрд+', label: 'руб. урегулировано', color: 'emerald' },
  { icon: Award, value: 98, suffix: '%', label: 'успешных сделок', color: 'gold' },
];

const expertise = [
  {
    icon: GraduationCap,
    title: 'Юридическая экспертиза',
    description: 'Глубокое знание гражданского, арбитражного и процессуального права.',
  },
  {
    icon: TrendingUp,
    title: 'Финансовый анализ',
    description: 'Понимание банковских механизмов и рынка проблемных активов.',
  },
  {
    icon: Shield,
    title: 'Переговорные навыки',
    description: 'Опыт сложных многосторонних переговоров с кредиторами.',
  },
];

export function Team() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });
  const { count: yearsCount, ref: yearsRef } = useCounter({ end: 15, duration: 2000 });
  const { count: casesCount, ref: casesRef } = useCounter({ end: 500, duration: 2500 });
  const { count: amountCount, ref: amountRef } = useCounter({ end: 2, duration: 2000 });
  const { count: successCount, ref: successRef } = useCounter({ end: 98, duration: 2000 });

  const counterRefs = [yearsRef, casesRef, amountRef, successRef];
  const counterValues = [yearsCount, casesCount, amountCount, successCount];

  return (
    <section id="team" ref={ref} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            Наша команда
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Команда{' '}
            <span className="text-gradient-gold">стратегов</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Visual */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInUp}
            className="relative"
          >
            <div className="relative bg-gradient-navy rounded-3xl p-8 lg:p-12 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 border border-white/30 rounded-full" />
                <div className="absolute bottom-0 left-0 w-48 h-48 border border-white/20 rounded-full" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full" />
              </div>

              {/* Content */}
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-gold rounded-full flex items-center justify-center">
                  <span className="text-navy font-heading font-bold text-4xl">ФБ</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  Финансовое Бюро
                </h3>
                <p className="text-gold font-medium mb-4">Стратегический выход из долгов</p>
                <p className="text-white/70 text-sm max-w-sm mx-auto">
                  Мы не просто юристы. Мы — специалисты по финансовым операциям, 
                  которые нашли свою нишу в создании выгодных выходов из, 
                  казалось бы, безвыходных долговых ситуаций.
                </p>
              </div>

              {/* Floating Stats */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 left-4 bg-white rounded-xl p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold" />
                  <span className="text-text-primary font-semibold text-sm">15+ лет</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-4 right-4 bg-white rounded-xl p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-cta" />
                  <span className="text-text-primary font-semibold text-sm">500+ кейсов</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Text */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInUp}
          >
            <blockquote className="text-xl lg:text-2xl text-text-primary leading-relaxed mb-8 border-l-4 border-gold pl-6">
              «Я не просто юрист. Я — специалист по финансовым операциям, 
              который нашёл свою нишу в создании выгодных выходов из, 
              казалось бы, безвыходных долговых ситуаций.»
            </blockquote>

            <p className="text-text-secondary leading-relaxed mb-8">
              Наш опыт в цессиях и переуступках — ваше стратегическое преимущество. 
              Мы понимаем, как думают банки и коллекторы, потому что работали 
              с обеих сторон баррикад. Это позволяет нам находить решения, 
              которые другие не видят.
            </p>

            {/* Expertise Areas */}
            <div className="space-y-4">
              {expertise.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">{item.title}</h4>
                    <p className="text-text-secondary text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              ref={counterRefs[index]}
              className="bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                stat.color === 'gold' ? 'bg-gold/10' :
                stat.color === 'navy' ? 'bg-navy/10' :
                'bg-emerald-cta/10'
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.color === 'gold' ? 'text-gold' :
                  stat.color === 'navy' ? 'text-navy' :
                  'text-emerald-cta'
                }`} />
              </div>
              <div className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-1">
                {counterValues[index]}{stat.suffix}
              </div>
              <div className="text-text-secondary text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
