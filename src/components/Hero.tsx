import { motion } from 'motion/react';
import { ShoppingBag, MessageCircle, Instagram, ChevronRight } from 'lucide-react';
import { CONTACT } from '../data/config';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 border border-white/5 mx-4 md:mx-6 rounded-3xl mt-24 mb-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2000"
          alt="Pizza Artesanal Recién Horneada"
          className="w-full h-full object-cover object-center opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-primary/40 md:bg-transparent md:bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-10 md:px-14 relative z-10 pt-20">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-display uppercase leading-[0.85] text-white mb-6"
          >
            Pizza<br />
            Artesanal<br />
            <span className="text-black">Italiana</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm md:text-base text-white/70 mb-10 max-w-sm leading-relaxed"
          >
            100% artesanal en Santa Ana. Especialistas en Pizza Napoletana y Romana con masa madre real.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-stone-200 transition-all active:scale-95"
            >
              Ver Menú
            </a>
            
            <a
              href={CONTACT.uberEatsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-stone-200 transition-all active:scale-95 shadow-xl"
            >
              Pedir Delivery
            </a>

            <div className="flex items-center gap-3 mt-4 sm:mt-0 sm:ml-4">
              <a
                href={CONTACT.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-500 text-white hover:bg-green-600 transition-all shadow-lg"
                aria-label="Contactar por WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={CONTACT.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white hover:opacity-90 transition-all shadow-lg"
                aria-label="Síguenos en Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
