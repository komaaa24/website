import { motion } from 'framer-motion';
import { Heart, Share2, ShoppingCart, Star } from 'lucide-react';
import { useRef, useState } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export function DealsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useScrollAnimation(sectionRef);
  const [likedDeals, setLikedDeals] = useState<Set<number>>(new Set());

  const deals = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      title: 'Premium Wireless Headphones',
      originalPrice: 299,
      price: 149,
      discount: 50,
      rating: 4.8,
      reviews: 1284,
      seller: 'TechStore Pro',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      title: 'Smart Watch Series 8',
      originalPrice: 449,
      price: 299,
      discount: 33,
      rating: 4.9,
      reviews: 2156,
      seller: 'Gadget World',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
      title: 'Designer Sunglasses',
      originalPrice: 199,
      price: 79,
      discount: 60,
      rating: 4.7,
      reviews: 892,
      seller: 'Fashion Hub',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=500&fit=crop',
      title: 'Running Sneakers Pro',
      originalPrice: 159,
      price: 89,
      discount: 44,
      rating: 4.6,
      reviews: 1543,
      seller: 'Sports Elite',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&h=500&fit=crop',
      title: 'Minimalist Backpack',
      originalPrice: 89,
      price: 49,
      discount: 45,
      rating: 4.8,
      reviews: 967,
      seller: 'Urban Style',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop',
      title: 'Portable Camera Drone',
      originalPrice: 799,
      price: 499,
      discount: 38,
      rating: 4.9,
      reviews: 2341,
      seller: 'Sky Vision',
    },
  ];

  const toggleLike = (dealId: number) => {
    setLikedDeals((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(dealId)) {
        newSet.delete(dealId);
      } else {
        newSet.add(dealId);
      }
      return newSet;
    });
  };

  return (
    <section id="deals" ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Bugungi{' '}
            <span className="text-gradient">top takliflar</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Har kuni yangilanadigan chegirmalar — ulgurmasdan ushlab oling!
          </p>
        </motion.div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-pink-500 text-white font-bold text-sm shadow-lg">
                  -{deal.discount}%
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(deal.id);
                    }}
                    className="p-2 rounded-full glass hover:bg-white/30 transition-all duration-300"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedDeals.has(deal.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-white'
                      }`}
                    />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-full glass hover:bg-white/30 transition-all duration-300"
                  >
                    <Share2 className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Seller */}
                <p className="text-sm text-muted-foreground mb-2">{deal.seller}</p>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-3 line-clamp-2 group-hover:text-gradient transition-all duration-300">
                  {deal.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{deal.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({deal.reviews.toLocaleString()} ta sharh)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-gradient">
                        ${deal.price}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        ${deal.originalPrice}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      ${(deal.originalPrice - deal.price).toFixed(0)} tejaysiz
                    </p>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-pink-500 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Savatga qo'shish
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full glass hover:bg-white/20 font-semibold text-lg transition-all duration-300"
          >
            Barcha takliflarni ko'rish
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
