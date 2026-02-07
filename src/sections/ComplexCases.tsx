import { motion } from 'framer-motion';
import { AlertTriangle, Scale, Gavel, FileWarning, Shield, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const cases = [
  {
    icon: AlertTriangle,
    title: 'Просрочки по нескольким кредитам',
    description: 'Чем больше кредиторов, тем больше возможностей для манёвра и переговоров о дисконте.',
    color: 'gold',
  },
  {
    icon: FileWarning,
    title: 'Долги МФО с грабительскими процентами',
    description: 'Оспариваем незаконные начисления и снижаем нагрузку до законных пределов.',
    color: 'navy',
  },
  {
    icon: Gavel,
    title: 'Исполнительное производство',
    description: 'Останавливаем аресты счетов и имущества, сохраняем жильё и доход.',
    color: 'emerald',
  },
];

const chessMoves = [
  {
    side: 'creditor',
    title: 'Ход кредитора',
    action: 'Подача в суд',
    icon: Scale,
  },
  {
    side: 'our',
    title: 'Наш ответ',
    action: 'Встречное ходатайство об отсрочке + переговоры о цессии',
    icon: Shield,
  },
  {
    side: 'result',
    title: 'Результат',
    action: 'Фиксация долга на 40% ниже заявленного',
    icon: CheckCircle2,
  },
];

export function ComplexCases() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-navy relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            Сложные ситуации
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Сложные случаи —{' '}
            <span className="text-gradient-gold">наша специализация</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Чем сложнее случай, тем больше возможностей для манёвра и переговоров о дисконте
          </p>
        </motion.div>

        {/* Cases Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {cases.map((caseItem, index) => (
            <motion.div
              key={caseItem.title}
              variants={fadeInUp}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-gold/30 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
                caseItem.color === 'gold' ? 'bg-gold/20' :
                caseItem.color === 'navy' ? 'bg-navy-light/50' :
                'bg-emerald-cta/20'
              }`}>
                <caseItem.icon className={`w-7 h-7 ${
                  caseItem.color === 'gold' ? 'text-gold' :
                  caseItem.color === 'navy' ? 'text-white' :
                  'text-emerald-cta'
                }`} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-white mb-3">
                {caseItem.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {caseItem.description}
              </p>
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/30 font-heading font-bold">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Chess Game Case Study */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-10">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold text-white mb-3">
              Шахматная партия: реальный кейс
            </h3>
            <p className="text-white/60">
              Как мы превратили судебное давление в выгодное соглашение
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {chessMoves.map((move, index) => (
              <motion.div
                key={move.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className={`rounded-2xl p-6 ${
                  move.side === 'creditor' ? 'bg-red-500/10 border border-red-500/30' :
                  move.side === 'our' ? 'bg-navy-light border border-gold/30' :
                  'bg-emerald-500/10 border border-emerald-500/30'
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    move.side === 'creditor' ? 'bg-red-500/20' :
                    move.side === 'our' ? 'bg-gold/20' :
                    'bg-emerald-500/20'
                  }`}>
                    <move.icon className={`w-6 h-6 ${
                      move.side === 'creditor' ? 'text-red-400' :
                      move.side === 'our' ? 'text-gold' :
                      'text-emerald-400'
                    }`} />
                  </div>
                  <span className={`text-sm font-medium block mb-2 ${
                    move.side === 'creditor' ? 'text-red-400' :
                    move.side === 'our' ? 'text-gold' :
                    'text-emerald-400'
                  }`}>
                    {move.title}
                  </span>
                  <p className="text-white font-medium">
                    {move.action}
                  </p>
                </div>
                
                {/* Arrow */}
                {index < chessMoves.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <div className="w-6 h-6 border-t-2 border-r-2 border-gold/50 transform rotate-45" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Result Stats */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <span className="block text-3xl font-heading font-bold text-gold">2.5 млн ₽</span>
                <span className="text-white/60 text-sm">Изначальный долг</span>
              </div>
              <div>
                <span className="block text-3xl font-heading font-bold text-emerald-cta">1.5 млн ₽</span>
                <span className="text-white/60 text-sm">Итоговая сумма</span>
              </div>
              <div>
                <span className="block text-3xl font-heading font-bold text-gold">40%</span>
                <span className="text-white/60 text-sm">Экономия</span>
              </div>
              <div>
                <span className="block text-3xl font-heading font-bold text-emerald-cta">3 мес</span>
                <span className="text-white/60 text-sm">Срок урегулирования</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
