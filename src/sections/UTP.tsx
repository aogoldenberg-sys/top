import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, TrendingDown, TrendingUp, Building2, UserCheck, Handshake } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function UTP() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });
  const [sliderValue, setSliderValue] = useState(50);

  const debtAmount = 2000000;
  const currentPayment = Math.round(debtAmount * (sliderValue / 100));
  const ourPayment = Math.round(debtAmount * 0.4 * (sliderValue / 100));
  const savings = currentPayment - ourPayment;

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
            <ArrowRightLeft className="w-4 h-4" />
            Наш подход
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Ваш долг — наш{' '}
            <span className="text-gradient-gold">стратегический актив</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInUp}
          >
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              Большинство видят в долге проблему. Мы — объект для переговоров. 
              Банк готов списать часть долга, если получит деньги быстро. 
              Инвестор готов купить ваш долг с дисконтом, чтобы заработать в будущем.
            </p>
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              Мы сводим стороны и создаём новую, выполнимую реальность для вас. 
              Это и есть <span className="text-navy font-semibold">цессия</span> — наше основное оружие.
            </p>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">Банк получает деньги</h4>
                  <p className="text-text-secondary text-sm">Быстрая ликвидация проблемного актива, отсутствие затрат на взыскание</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow">
                <div className="w-12 h-12 bg-navy/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-6 h-6 text-navy" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">Инвестор зарабатывает</h4>
                  <p className="text-text-secondary text-sm">Покупает долг со скидкой, получает прибыль при погашении</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow">
                <div className="w-12 h-12 bg-emerald-cta/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Handshake className="w-6 h-6 text-emerald-cta" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary mb-1">Вы выходите из долга</h4>
                  <p className="text-text-secondary text-sm">Платите меньше, спокойно, без звонков коллекторов</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Interactive Visualization */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInUp}
            className="bg-white rounded-2xl shadow-elevated p-8"
          >
            <h3 className="font-heading text-xl font-semibold text-text-primary mb-6 text-center">
              Интерактивный калькулятор экономии
            </h3>

            {/* Debt Amount Display */}
            <div className="text-center mb-8">
              <span className="text-text-secondary text-sm">Пример суммы долга</span>
              <div className="font-heading text-3xl font-bold text-navy">
                {debtAmount.toLocaleString('ru-RU')} ₽
              </div>
            </div>

            {/* Slider */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-text-secondary mb-3">
                Процент погашения: <span className="text-navy font-semibold">{sliderValue}%</span>
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold"
              />
              <div className="flex justify-between text-xs text-text-secondary mt-2">
                <span>10%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Comparison */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Current Situation */}
              <div className="bg-red-50 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <span className="text-sm font-medium text-red-700">Сейчас</span>
                </div>
                <div className="font-heading text-2xl font-bold text-red-600">
                  {currentPayment.toLocaleString('ru-RU')} ₽
                </div>
                <span className="text-xs text-red-500">Платёж банку</span>
              </div>

              {/* Our Solution */}
              <div className="bg-emerald-50 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingDown className="w-5 h-5 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-700">С нами</span>
                </div>
                <div className="font-heading text-2xl font-bold text-emerald-cta">
                  {ourPayment.toLocaleString('ru-RU')} ₽
                </div>
                <span className="text-xs text-emerald-600">Платёж через цессию</span>
              </div>
            </div>

            {/* Savings */}
            <div className="bg-gradient-gold rounded-xl p-4 text-center">
              <span className="text-navy/80 text-sm font-medium">Ваша экономия</span>
              <div className="font-heading text-3xl font-bold text-navy">
                {savings.toLocaleString('ru-RU')} ₽
              </div>
              <span className="text-navy/70 text-sm">
                ({Math.round((savings / currentPayment) * 100)}% меньше)
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
