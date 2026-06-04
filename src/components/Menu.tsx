import { motion } from 'motion/react';
import { PIZZA_MENU } from '../data/config';
import { ShoppingBag } from 'lucide-react';
import { CONTACT } from '../data/config';

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-primary relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2 block">Santa Ana, Costa Rica</span>
            <h2 className="text-4xl md:text-5xl font-display uppercase text-white mb-6">
              Menú <span className="text-black">Destacado</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PIZZA_MENU.map((pizza, index) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="glass p-5 rounded-2xl flex flex-col gap-1 group hover:bg-white/10 transition-colors"
            >
              <div className="flex justify-between items-start mb-2 gap-4">
                <h3 className="text-sm font-bold uppercase text-white group-hover:text-black transition-colors">
                  {pizza.name}
                </h3>
                <div className="font-display text-xl text-black shrink-0 leading-none">
                  {pizza.price}
                </div>
              </div>
              
              <p className="text-[10px] text-white/50 uppercase tracking-widest leading-relaxed">
                {pizza.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href={CONTACT.uberEatsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-stone-900 transition-all active:scale-95"
          >
            <ShoppingBag className="w-5 h-5" />
            Ver Menú Completo en Uber Eats
          </a>
        </motion.div>

      </div>
    </section>
  );
}
