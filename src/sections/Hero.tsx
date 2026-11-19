import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, Users, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCounter } from '@/hooks/useCounter';

// Animated background particles
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      opacity: number;
      value: string;
    }

    const particles: Particle[] = [];
    const values = ['$', '₽', '%', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 14 + 10,
        speedY: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.3 + 0.1,
        value: values[Math.floor(Math.random() * values.length)],
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        ctx.font = `${particle.size}px Montserrat`;
        ctx.fillStyle = `rgba(212, 175, 55, ${particle.opacity})`;
        ctx.fillText(particle.value, particle.x, particle.y);

        particle.y += particle.speedY;
        if (particle.y > canvas.height) {
          particle.y = -20;
          particle.x = Math.random() * canvas.width;
        }
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function Hero() {
  const { count: yearsCount, ref: yearsRef } = useCounter({ end: 15, duration: 2000 });
  const { count: casesCount, ref: casesRef } = useCounter({ end: 500, duration: 2500 });
  const { count: savingsCount, ref: savingsRef } = useCounter({ end: 2, duration: 2000, decimals: 0 });

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-navy overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy-light to-navy" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <ParticleBackground />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]"
        >
          {/* Left Column - Text */}
          <div className="text-center lg:text-left">
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm font-medium">
                <TrendingDown className="w-4 h-4" />
                Сокращаем долг на 30-70%
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
            >
              Финансовое
              <span className="block text-gradient-gold">Бюро</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl sm:text-2xl text-white/90 font-medium mb-4"
            >
              Стратегический выход из долгов
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Используем механизмы цессии и переуступки прав, чтобы сократить ваш долг 
              на 30-70% — до того, как банки передадут его коллекторам.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-gradient-gold text-navy font-semibold text-lg px-8 py-6 hover:opacity-90 transition-all hover:shadow-lg hover:shadow-gold/20 group"
              >
                Рассчитать сценарий выхода
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white text-lg px-8 py-6"
              >
                Узнать больше
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center lg:justify-start gap-6"
            >
              <div ref={yearsRef} className="flex items-center gap-2 text-white/80">
                <Award className="w-5 h-5 text-gold" />
                <span className="text-sm">
                  <span className="font-bold text-gold text-lg">{yearsCount}+</span> лет опыта
                </span>
              </div>
              <div ref={casesRef} className="flex items-center gap-2 text-white/80">
                <Users className="w-5 h-5 text-gold" />
                <span className="text-sm">
                  <span className="font-bold text-gold text-lg">{casesCount}+</span> кейсов
                </span>
              </div>
              <div ref={savingsRef} className="flex items-center gap-2 text-white/80">
                <Shield className="w-5 h-5 text-gold" />
                <span className="text-sm">
                  <span className="font-bold text-gold text-lg">{savingsCount} млрд+</span> руб. урегулировано
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div
            variants={fadeInUp}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative">
              {/* Main Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="w-80 h-80 xl:w-96 xl:h-96 border-2 border-gold/30 rounded-full flex items-center justify-center"
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                  className="w-64 h-64 xl:w-80 xl:h-80 border border-gold/20 rounded-full flex items-center justify-center"
                >
                  <div className="w-48 h-48 xl:w-64 xl:h-64 bg-gradient-gold rounded-full flex items-center justify-center shadow-2xl shadow-gold/30">
                    <div className="text-center">
                      <span className="block text-navy font-heading font-bold text-5xl xl:text-6xl">70%</span>
                      <span className="block text-navy/80 text-sm font-medium mt-1">экономия</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-emerald-cta/20 rounded-lg flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-emerald-cta" />
                  </div>
                  <div>
                    <span className="block text-text-primary font-semibold text-sm">Долг снижен</span>
                    <span className="block text-emerald-cta font-bold">-45%</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="block text-text-primary font-semibold text-sm">Защита</span>
                    <span className="block text-gold font-bold">100%</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
