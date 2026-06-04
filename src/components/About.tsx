import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-primary overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=1200" 
                alt="Chef preparando pizza artesanal" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 glass p-6 rounded-3xl shadow-xl max-w-[200px] z-10">
              <div className="text-4xl font-display text-black mb-2">100%</div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-white/50 leading-tight">Pasión por la pizza auténtica</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <div className="inline-block px-4 py-2 rounded-full border border-white/10 text-white/50 font-bold text-[10px] tracking-widest uppercase w-fit mb-6">
              Nuestra Historia
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-display uppercase text-white mb-8 leading-[0.9]">
              La pasión por la <br className="hidden md:block"/>
              <span className="text-black">pizza auténtica</span>
            </h2>
            
            <div className="text-base text-white/70 mb-8 space-y-4 max-w-lg leading-relaxed">
              <p>
                La Pizza by Pizza Pizza nace con la misión de ofrecer una experiencia italiana auténtica en Santa Ana. Cada pizza es preparada artesanalmente utilizando ingredientes cuidadosamente seleccionados, masa de larga fermentación y técnicas tradicionales que garantizan una textura ligera, crujiente y llena de sabor.
              </p>
              <p>
                Nuestra especialidad son las pizzas Napoletanas y Romanas, elaboradas con dedicación para quienes buscan una experiencia gastronómica diferente.
              </p>
            </div>

            <div className="flex items-center gap-8 text-white mt-4">
              <div className="flex flex-col">
                <span className="text-4xl font-display text-black">24h+</span>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Fermentación</span>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-4xl font-display text-black">400°C</span>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Horno Ideal</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
