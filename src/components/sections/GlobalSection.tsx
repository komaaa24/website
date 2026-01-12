import { motion } from 'framer-motion';
import { Globe2, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function GlobalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useScrollAnimation(sectionRef);

  const regions = [
    { name: 'Shimoliy Amerika', countries: 25, deals: '50K+' },
    { name: 'Yevropa', countries: 48, deals: '120K+' },
    { name: 'Osiyo', countries: 42, deals: '180K+' },
    { name: 'Janubiy Amerika', countries: 18, deals: '35K+' },
    { name: 'Afrika', countries: 12, deals: '15K+' },
    { name: 'Okeaniya', countries: 8, deals: '10K+' },
  ];

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background to-secondary/20">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <Globe2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Global qamrov</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Butun{' '}
            <span className="text-gradient">dunyo</span>
            {' '}bir platformada
          </h2>
          <p className="text-xl text-muted-foreground">
            150+ mamlakatda ishlaymiz. Qayerda bo'lmasangiz, eng yaxshi takliflar sizga yetib boradi.
          </p>
        </motion.div>

        {/* World Map Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto mb-16"
        >
          <div className="glass-card p-12 relative overflow-hidden">
            {/* Decorative elements */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-pink-500/20 rounded-full blur-2xl"
            />

            {/* Globe Icon */}
            <div className="flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
                <Globe2 className="w-64 h-64 text-primary/20" />
              </motion.div>
            </div>

            {/* Floating pins */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        scale: 1,
                        y: [0, -10, 0],
                      }
                    : {}
                }
                transition={{
                  delay: i * 0.2,
                  duration: 0.6,
                  y: {
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  },
                }}
                className="absolute"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
              >
                <MapPin className="w-8 h-8 text-primary drop-shadow-lg" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Regions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {regions.map((region, index) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-6 text-center"
            >
              <h3 className="font-semibold mb-2">{region.name}</h3>
              <p className="text-2xl font-bold text-gradient mb-1">{region.deals}</p>
              <p className="text-sm text-muted-foreground">
                {region.countries} ta mamlakat
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
