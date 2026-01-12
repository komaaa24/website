import { motion } from 'framer-motion';

export function TrustSection() {
  const brands = [
    'Amazon',
    'eBay',
    'AliExpress',
    'Walmart',
    'Target',
    'Best Buy',
  ];

  return (
    <section className="py-16 border-y border-white/10 bg-gradient-to-r from-transparent via-primary/5 to-transparent">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted-foreground text-sm uppercase tracking-wider">
            Ishonchli hamkorlar
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex items-center justify-center h-20 glass-card cursor-pointer group"
            >
              <span className="text-xl font-semibold text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
