import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Phone, TrendingDown, Building2, Landmark, HelpCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const creditorTypes = [
  { id: 'banks', label: 'Банки', icon: Landmark },
  { id: 'mfo', label: 'МФО', icon: Building2 },
  { id: 'collectors', label: 'Коллекторы', icon: TrendingDown },
  { id: 'other', label: 'Другое', icon: HelpCircle },
];

export function CTA() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });
  const [debtAmount, setDebtAmount] = useState(500000);
  const [selectedCreditors, setSelectedCreditors] = useState<string[]>([]);
  const [cessionReady, setCessionReady] = useState<'yes' | 'consult' | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '' });

  const toggleCreditor = (id: string) => {
    setSelectedCreditors((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-gradient-navy relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm font-medium mb-6">
            <Send className="w-4 h-4" />
            Начните сейчас
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Запустите{' '}
            <span className="text-gradient-gold">аудит долга</span>
          </h2>
          <p className="text-white/70 text-lg">
            Анкета стратегической оценки
          </p>
        </motion.div>

        {!isSubmitted ? (
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInUp}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name & Phone */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-3">
                    <User className="w-4 h-4 inline mr-2" />
                    Ваше имя
                  </label>
                  <Input
                    type="text"
                    placeholder="Иван Иванов"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-gold h-12"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-3">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Телефон
                  </label>
                  <Input
                    type="tel"
                    placeholder="+7 (999) 999-99-99"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-gold h-12"
                  />
                </div>
              </div>

              {/* Debt Amount Slider */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  <TrendingDown className="w-4 h-4 inline mr-2" />
                  Общая сумма долга
                </label>
                <div className="bg-white/10 rounded-xl p-6">
                  <div className="text-center mb-4">
                    <span className="font-heading text-3xl font-bold text-gold">
                      {debtAmount.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="10000000"
                    step="100000"
                    value={debtAmount}
                    onChange={(e) => setDebtAmount(Number(e.target.value))}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold"
                  />
                  <div className="flex justify-between text-white/50 text-xs mt-2">
                    <span>100 000 ₽</span>
                    <span>10 000 000 ₽</span>
                  </div>
                </div>
              </div>

              {/* Creditor Types */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  <Building2 className="w-4 h-4 inline mr-2" />
                  Кто ваши кредиторы?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {creditorTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => toggleCreditor(type.id)}
                      className={`p-4 rounded-xl border transition-all ${
                        selectedCreditors.includes(type.id)
                          ? 'bg-gold/20 border-gold text-white'
                          : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <type.icon className={`w-6 h-6 mx-auto mb-2 ${
                        selectedCreditors.includes(type.id) ? 'text-gold' : 'text-white/50'
                      }`} />
                      <span className="text-sm">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cession Question */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  <HelpCircle className="w-4 h-4 inline mr-2" />
                  Готовы рассмотреть цессию (перепродажу долга)?
                </label>
                <div className="grid md:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCessionReady('yes')}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      cessionReady === 'yes'
                        ? 'bg-emerald-500/20 border-emerald-500 text-white'
                        : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <CheckCircle2 className={`w-6 h-6 mb-2 ${
                      cessionReady === 'yes' ? 'text-emerald-400' : 'text-white/50'
                    }`} />
                    <span className="block font-medium">Да, готов</span>
                    <span className="text-sm opacity-70">Хочу узнать условия</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCessionReady('consult')}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      cessionReady === 'consult'
                        ? 'bg-gold/20 border-gold text-white'
                        : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <HelpCircle className={`w-6 h-6 mb-2 ${
                      cessionReady === 'consult' ? 'text-gold' : 'text-white/50'
                    }`} />
                    <span className="block font-medium">Нужна консультация</span>
                    <span className="text-sm opacity-70">Хочу разобраться подробнее</span>
                  </button>
                </div>
              </div>

              {/* Submit Info */}
              <div className="text-center">
                <p className="text-white/60 text-sm mb-6">
                  На основе ваших данных я подготовлю 2-3 возможных сценария с прогнозом по сумме и сроку
                </p>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-gradient-gold text-navy font-semibold text-lg px-12 py-6 hover:opacity-90 transition-opacity"
                >
                  Получить стратегию выхода
                  <Send className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 text-center"
          >
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              Заявка отправлена!
            </h3>
            <p className="text-white/70 mb-6">
              Спасибо за обращение. Я изучу вашу ситуацию и свяжусь с вами в течение 24 часов 
              с персональной стратегией выхода из долгов.
            </p>
            <div className="bg-white/10 rounded-xl p-4 inline-block">
              <span className="text-gold font-semibold">Ваш номер: {formData.phone}</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
