import { motion } from 'framer-motion';
import { UserPlus, Search, ShoppingCart, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useScrollAnimation(sectionRef);

  const steps = [
    {
      icon: UserPlus,
      title: 'Ro\'yxatdan o\'ting',
      description: 'Bepul akkaunt yarating va shaxsiy profilingizni sozlang',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Search,
      title: 'Takliflarni toping',
      description: 'Aqlli qidiruv yoki toifalar orqali kerakli mahsulotni kashf eting',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: ShoppingCart,
      title: 'Xarid qiling',
      description: 'Xavfsiz to\'lov qiling va tez yetkazib berishdan bahramand bo\'ling',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Sparkles,
      title: 'Tejang va baham ko\'ring',
      description: 'Bonuslar to\'plang va do\'stlaringiz bilan ulashing',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Qanday{' '}
            <span className="text-gradient">ishlaydi</span>?
          </h2>
          <p className="text-xl text-muted-foreground">
            To'rtta oddiy qadam — va siz allaqachon tejayapsiz
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Step Number */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/30 z-10"
                >
                  {index + 1}
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass-card p-8 h-full"
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-pink-500 text-white font-semibold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300"
          >
            Hoziroq boshlash
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
