import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/config';

export default function Testimonials() {
  return (
    <section id="opiniones" className="py-24 bg-primary text-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display uppercase mb-6">
              Lo que dicen nuestros clientes
            </h2>
            <div className="flex items-center justify-center gap-2 text-black">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass p-8 rounded-[2rem] flex flex-col items-center text-center relative"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4 text-xs font-bold font-display uppercase">
                {review.name.charAt(0)}
              </div>
              
              <div className="flex text-black mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current mx-0.5" />
                ))}
              </div>
              
              <p className="text-white/80 text-sm italic font-serif leading-relaxed flex-grow mb-6">
                "{review.text}"
              </p>
              
              <div className="text-xs uppercase tracking-widest font-bold text-white/50">— {review.name}</div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
