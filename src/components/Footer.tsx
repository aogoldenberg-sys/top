import { Phone, Mail, MapPin, Shield, Award, Clock } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Цессия долга', href: '#services' },
    { label: 'Реструктуризация', href: '#services' },
    { label: 'Мировое соглашение', href: '#services' },
    { label: 'Защита от коллекторов', href: '#services' },
  ],
  company: [
    { label: 'О нас', href: '#team' },
    { label: 'Кейсы', href: '#cases' },
    { label: 'Процесс', href: '#process' },
    { label: 'Блог', href: '#blog' },
  ],
  legal: [
    { label: 'Политика конфиденциальности', href: '#' },
    { label: 'Договор оферты', href: '#' },
    { label: 'Карта сайта', href: '/sitemap.xml' },
  ],
};

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-navy font-heading font-bold text-xl">ФБ</span>
              </div>
              <div>
                <span className="font-heading font-bold text-xl block">Финансовое Бюро</span>
                <span className="text-white/60 text-sm">Стратегический выход из долгов</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Профессиональное урегулирование долгов для физических и юридических лиц. 
              Используем механизмы цессии и переуступки прав для сокращения долга на 30-70%.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gold">
                <Shield className="w-5 h-5" />
                <span className="text-sm">Конфиденциально</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Услуги</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Компания</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Контакты</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+79250414603"
                  className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  <span>+7 (925) 041-46-03</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@finbureau.ru"
                  className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold" />
                  <span>info@finbureau.ru</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>Москва, 1-й Красногвардейский пр., 15, Деловой центр</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Clock className="w-5 h-5 text-gold" />
                <span>Пн-Пт: 9:00 - 19:00</span>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold" />
                  <span className="text-sm text-white/60">15+ лет опыта</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-gold" />
                  <span className="text-sm text-white/60">500+ кейсов</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © 2026 Финансовое Бюро. Все права защищены.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-white/50 hover:text-gold transition-colors text-sm"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-navy-dark py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white/40 text-xs text-center">
            Информация на сайте не является публичной офертой. Результаты зависят от конкретной ситуации. 
            Консультация не является юридической услугой. Финансовое Бюро — не кредитная организация.
          </p>
        </div>
      </div>
    </footer>
  );
}
