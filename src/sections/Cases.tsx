import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingDown, Clock, Users, ChevronLeft, ChevronRight, FileText, Award } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const cases = [
  {
    id: 1,
    title: 'Спасение бизнеса от банкротства',
    situation: 'Долг 3,5 млн руб. перед 2 банками. Угроза банкротства ИП. Арестован расчётный счёт.',
    solution: 'Организована цессия для одного долга (2 млн → 0,9 млн) и мировое соглашение для второго.',
    result: {
      originalDebt: 3500000,
      finalPayment: 1700000,
      savings: 1800000,
      timeframe: '2 года',
    },
    tags: ['Цессия', 'Мировое соглашение', 'ИП'],
    icon: Users,
  },
  {
    id: 2,
    title: 'Освобождение от долгов МФО',
    situation: 'Долг 1,2 млн в МФО. Проценты превысили тело кредита в 3 раза. Ежедневные звонки коллекторов.',
    solution: 'Оспорили незаконные начисления процентов, добились признания части долга необоснованной.',
    result: {
      originalDebt: 1200000,
      finalPayment: 400000,
      savings: 800000,
      timeframe: '4 месяца',
    },
    tags: ['Защита от МФО', 'Оспаривание процентов'],
    icon: FileText,
  },
  {
    id: 3,
    title: 'Сохранение квартиры от ареста',
    situation: 'Исполнительное производство на 8 млн. Арестована единственная квартира семьи с детьми.',
    solution: 'Срочная цессия с привлечением инвестора. Переговоры с приставами о снятии ареста.',
    result: {
      originalDebt: 8000000,
      finalPayment: 3500000,
      savings: 4500000,
      timeframe: '3 месяца',
    },
    tags: ['Цессия', 'Исполнительное производство', 'Сохранение имущества'],
    icon: Award,
  },
  {
    id: 4,
    title: 'Реструктуризация 7 кредитов',
    situation: '7 кредитов в разных банках. Общий долг 4,5 млн. Ежемесячный платёж 180 тыс. — неподъёмно.',
    solution: 'Объединение всех кредитов в один, реструктуризация срока и ставки.',
    result: {
      originalDebt: 4500000,
      finalPayment: 3200000,
      savings: 1300000,
      timeframe: '1 месяц',
    },
    tags: ['Реструктуризация', 'Объединение кредитов'],
    icon: TrendingDown,
  },
];

export function Cases() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCase = () => {
    setCurrentIndex((prev) => (prev + 1) % cases.length);
  };

  const prevCase = () => {
    setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  const currentCase = cases[currentIndex];
  const savingsPercent = Math.round((currentCase.result.savings / currentCase.result.originalDebt) * 100);

  return (
    <section id="cases" ref={ref} className="py-24 bg-navy relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            Реальные истории
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Истории{' '}
            <span className="text-gradient-gold">финансовой эвакуации</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Реальные кейсы наших клиентов. Имена изменены, цифры — нет.
          </p>
        </motion.div>

        {/* Case Carousel */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="relative"
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevCase}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextCase}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Case Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCase.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12"
            >
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Left - Info */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center">
                      <currentCase.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {currentCase.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <span className="text-red-400 text-sm font-medium block mb-2">Ситуация</span>
                      <p className="text-white/70">{currentCase.situation}</p>
                    </div>

                    <div>
                      <span className="text-gold text-sm font-medium block mb-2">Решение</span>
                      <p className="text-white/70">{currentCase.solution}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {currentCase.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/10 text-white/70 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right - Results */}
                <div className="relative">
                  <div className="bg-white rounded-2xl p-6 shadow-2xl">
                    <h4 className="font-heading text-lg font-semibold text-text-primary mb-6 text-center">
                      Результат урегулирования
                    </h4>

                    {/* Before/After */}
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                        <span className="text-text-secondary">Изначальный долг</span>
                        <span className="font-heading text-xl font-bold text-red-600">
                          {currentCase.result.originalDebt.toLocaleString('ru-RU')} ₽
                        </span>
                      </div>

                      <div className="flex justify-center">
                        <TrendingDown className="w-6 h-6 text-emerald-cta" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                        <span className="text-text-secondary">Итоговая сумма</span>
                        <span className="font-heading text-xl font-bold text-emerald-cta">
                          {currentCase.result.finalPayment.toLocaleString('ru-RU')} ₽
                        </span>
                      </div>
                    </div>

                    {/* Savings */}
                    <div className="bg-gradient-gold rounded-xl p-4 text-center mb-4">
                      <span className="text-navy/80 text-sm block mb-1">Экономия клиента</span>
                      <span className="font-heading text-3xl font-bold text-navy">
                        {currentCase.result.savings.toLocaleString('ru-RU')} ₽
                      </span>
                      <span className="text-navy/70 text-sm block mt-1">
                        ({savingsPercent}% от долга)
                      </span>
                    </div>

                    {/* Timeframe */}
                    <div className="flex items-center justify-center gap-2 text-text-secondary">
                      <Clock className="w-4 h-4" />
                      <span>Срок: {currentCase.result.timeframe}</span>
                    </div>

                    {/* Stamp */}
                    <motion.div
                      initial={{ scale: 2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5, type: 'spring' }}
                      className="absolute -top-4 -right-4 w-24 h-24 border-4 border-gold rounded-full flex items-center justify-center transform rotate-12 bg-navy/90"
                    >
                      <span className="text-gold font-heading font-bold text-xs text-center leading-tight">
                        УРЕГУ<br />ЛИРО<br />ВАНО
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {cases.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-gold' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Lead Magnet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <FileText className="w-10 h-10 text-gold" />
            <div className="text-left">
              <p className="text-white font-medium">Хотите узнать больше?</p>
              <p className="text-white/60 text-sm">Скачайте пример реального мирового соглашения</p>
            </div>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-gold text-navy font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Получить
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
