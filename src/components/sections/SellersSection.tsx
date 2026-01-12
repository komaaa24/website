import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function SellersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useScrollAnimation(sectionRef);

  const benefits = [
    {
      icon: Users,
      title: 'Millionlab xaridorlar',
      description: 'Bizning platformamizda 5M+ faol foydalanuvchilar mahsulotlaringizni kutishmoqda',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: TrendingUp,
      title: 'Yuqori konversiya',
      description: 'O\'rtacha 25% yuqori sotuvlar — bizning marketing vositalarimiz tufayli',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: DollarSign,
      title: 'Qulay komissiya',
      description: 'Atigi 5% komissiya — bozordagi eng past tariflardan biri',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: BarChart3,
      title: 'Tahlil vositalari',
      description: 'Real vaqt statistikasi va savdo trendlarini kuzatish',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  // Animated counters
  const [stats, setStats] = useState({
    sellers: 0,
    revenue: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      const targets = {
        sellers: 50000,
        revenue: 2500000,
        satisfaction: 98,
      };

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;

        setStats({
          sellers: Math.floor(targets.sellers * progress),
          revenue: Math.floor(targets.revenue * progress),
          satisfaction: Math.floor(targets.satisfaction * progress),
        });

        if (step >= steps) {
          clearInterval(timer);
          setStats(targets);
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <section id="sellers" ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Bizda{' '}
            <span className="text-gradient">sotish</span>
            {' '}— foydaliroq
          </h2>
          <p className="text-xl text-muted-foreground">
            Platformamizga qo'shiling va global bozorda o'z mahsulotlaringizni soting
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass-card p-8 text-center"
          >
            <div className="text-5xl font-bold text-gradient mb-2">
              {stats.sellers.toLocaleString()}+
            </div>
            <p className="text-muted-foreground">Faol sotuvchilar</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass-card p-8 text-center"
          >
            <div className="text-5xl font-bold text-gradient mb-2">
              ${(stats.revenue / 1000000).toFixed(1)}M+
            </div>
            <p className="text-muted-foreground">Oylik savdo hajmi</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-8 text-center"
          >
            <div className="text-5xl font-bold text-gradient mb-2">
              {stats.satisfaction}%
            </div>
            <p className="text-muted-foreground">Sotuvchilar rozi</p>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-8 flex gap-6"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center shadow-lg`}
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </motion.div>

              <div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="glass-card p-12 text-center max-w-3xl mx-auto"
        >
          <h3 className="text-3xl font-bold mb-4">
            Bugun sotuvchi bo'ling
          </h3>
          <p className="text-xl text-muted-foreground mb-8">
            Ro'yxatdan o'tish bepul. Birinchi oyda 0% komissiya.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-pink-500 text-white font-semibold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300"
          >
            Sotuvchi sifatida qo'shilish
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
