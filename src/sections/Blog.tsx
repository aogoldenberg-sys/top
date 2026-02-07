import { motion } from 'framer-motion';
import { BookOpen, FileText, Shield, Scale, ArrowRight, Download, Play } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const articles = [
  {
    id: 1,
    icon: FileText,
    title: 'Цессия долга: пошаговый алгоритм для физических лиц',
    excerpt: 'Разбираем механизм переуступки прав требования: от поиска инвестора до закрытия обязательств.',
    category: 'Цессия',
    readTime: '8 мин',
    color: 'gold',
  },
  {
    id: 2,
    icon: Shield,
    title: 'Как отличить законного коллектора от мошенника',
    excerpt: 'Признаки незаконных действий коллекторов и способы защиты от мошенничества.',
    category: 'Защита',
    readTime: '5 мин',
    color: 'navy',
  },
  {
    id: 3,
    icon: Scale,
    title: 'Мировое соглашение: как не допустить ошибок',
    excerpt: 'Ключевые пункты договора, на которые нужно обратить внимание перед подписанием.',
    category: 'Суд',
    readTime: '6 мин',
    color: 'emerald',
  },
];

const leadMagnets = [
  {
    title: 'Чек-лист: Подготовка к цессии',
    description: 'Документы, которые понадобятся для переуступки долга',
    icon: FileText,
  },
  {
    title: 'Шаблон мирового соглашения',
    description: 'Образец с комментариями юриста',
    icon: Scale,
  },
];

export function Blog() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="blog" ref={ref} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            Полезные материалы
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Штаб-квартира{' '}
            <span className="text-gradient-gold">знаний</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Статьи, которые учат и помогают принимать взвешенные решения
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Articles */}
          <div className="lg:col-span-2 space-y-6">
            {articles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-6 group cursor-pointer"
              >
                <div className="flex items-start gap-5">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    article.color === 'gold' ? 'bg-gold/10' :
                    article.color === 'navy' ? 'bg-navy/10' :
                    'bg-emerald-cta/10'
                  }`}>
                    <article.icon className={`w-7 h-7 ${
                      article.color === 'gold' ? 'text-gold' :
                      article.color === 'navy' ? 'text-navy' :
                      'text-emerald-cta'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        article.color === 'gold' ? 'bg-gold/10 text-gold' :
                        article.color === 'navy' ? 'bg-navy/10 text-navy' :
                        'bg-emerald-cta/10 text-emerald-cta'
                      }`}>
                        {article.category}
                      </span>
                      <span className="text-text-secondary text-sm">{article.readTime} чтения</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-text-primary mb-2 group-hover:text-gold transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                    <button className="inline-flex items-center gap-2 text-navy font-medium group-hover:text-gold transition-colors">
                      Читать статью
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Podcast Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-navy rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl" />
              <div className="relative z-10 flex items-center gap-5">
                <div className="w-16 h-16 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Play className="w-8 h-8 text-gold" />
                </div>
                <div className="flex-1">
                  <span className="text-gold text-sm font-medium">Подкаст</span>
                  <h3 className="font-heading text-xl font-semibold text-white mb-1">
                    Финансовый разбор
                  </h3>
                  <p className="text-white/70 text-sm">
                    Разбор анонимизированных кейсов и ответы на вопросы слушателей
                  </p>
                </div>
                <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gold text-navy font-semibold rounded-lg hover:opacity-90 transition-opacity">
                  Слушать
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Lead Magnets */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-card p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                Бесплатные материалы
              </h3>
              <div className="space-y-4">
                {leadMagnets.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 bg-gray-50 rounded-xl hover:bg-gold/5 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-text-primary text-sm mb-1 group-hover:text-gold transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-text-secondary text-xs">{item.description}</p>
                      </div>
                      <Download className="w-5 h-5 text-text-secondary group-hover:text-gold transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-gold rounded-2xl p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-navy mb-2">
                Получайте новости
              </h3>
              <p className="text-navy/70 text-sm mb-4">
                Свежие статьи и изменения в законодательстве
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Ваш email"
                  className="w-full px-4 py-3 bg-white/80 rounded-xl text-navy placeholder:text-navy/50 focus:outline-none focus:ring-2 focus:ring-navy/20"
                />
                <button className="w-full py-3 bg-navy text-white font-semibold rounded-xl hover:bg-navy-light transition-colors">
                  Подписаться
                </button>
              </div>
            </motion.div>

            {/* SEO Keywords Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6 }}
              className="bg-navy/5 rounded-2xl p-6"
            >
              <h3 className="font-heading text-sm font-semibold text-text-secondary mb-3">
                Популярные темы
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'альтернатива банкротству',
                  'цессия долга физического лица',
                  'как списать долги без банкротства',
                  'переуступка прав требования',
                  'мировое соглашение с банком',
                  'защита от коллекторов',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white text-text-secondary text-xs rounded-full hover:bg-gold/10 hover:text-gold transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
