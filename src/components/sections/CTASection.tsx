import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useScrollAnimation(sectionRef);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    // Mock submission
    alert(`Ajoyib! ${email} manzili ro'yxatdan o'tkazildi.`);
    setEmail('');
  };

  return (
    <section
      id="signup"
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 animate-gradient-shift bg-300%" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, -180, -360] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-12 sm:p-16 text-center relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-pink-500/10 animate-pulse-glow" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative z-10"
            >
              {/* Icon */}
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-pink-500 mb-8 shadow-2xl shadow-primary/50"
              >
                <Mail className="w-10 h-10 text-white" />
              </motion.div>

              {/* Heading */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Eng yaxshi takliflarni{' '}
                <span className="text-gradient">o'tkazib yubormang</span>
              </h2>

              {/* Description */}
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Hoziroq ro'yxatdan o'ting va har kuni yangi chegirmalar, 
                eksklyuziv takliflar va maxsus bonuslar oling
              </p>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email manzilingiz"
                    required
                    className="flex-1 px-6 py-4 rounded-full glass focus:outline-none focus:ring-2 focus:ring-primary text-lg"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-pink-500 text-white font-semibold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Boshlash
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </form>

              {/* Trust Badge */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
                className="text-sm text-muted-foreground"
              >
                ✓ Bepul ro'yxatdan o'tish{' '}
                <span className="mx-2">•</span>{' '}
                ✓ Kredit karta kerak emas{' '}
                <span className="mx-2">•</span>{' '}
                ✓ Istalgan vaqt bekor qilishingiz mumkin
              </motion.p>
            </motion.div>
          </div>
        </motion.div>

        {/* Extra Trust Elements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-6">
            5 million dan ortiq foydalanuvchilar bizga ishonadi
          </p>
          <div className="flex items-center justify-center gap-4">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-pink-500/20 border-2 border-primary/30 flex items-center justify-center text-primary font-bold"
              >
                {i + 1}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
