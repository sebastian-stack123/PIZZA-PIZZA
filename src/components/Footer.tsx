import { CONTACT, HOURS } from '../data/config';
import { ShoppingBag, MessageCircle, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white/50 pt-24 pb-12 overflow-hidden relative border-t border-white/5">
      
      {/* Big CTA */}
      <div className="container mx-auto px-4 md:px-6 mb-24 relative z-10">
        <div className="bg-black rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
          
          <h2 className="text-4xl md:text-6xl font-display uppercase text-white mb-10 relative z-10 max-w-3xl mx-auto leading-none">
            ¿Listo para probar una auténtica pizza artesanal?
          </h2>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10 w-full sm:w-auto">
            <a 
              href={CONTACT.uberEatsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-primary text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-primary-600 transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              Pedir por Uber Eats
            </a>
            
            <a 
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-white/20 transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col items-start text-left">
            <div className="flex flex-col mb-6">
              <span className="font-display text-4xl leading-none tracking-tight text-white block">LA PIZZA</span>
              <span className="text-[10px] tracking-[0.3em] text-white/50 font-bold uppercase block">by Pizza Pizza</span>
            </div>
            <p className="mb-6 leading-relaxed text-xs uppercase tracking-widest">
              Tradición italiana en Costa Rica.
            </p>
            <div className="flex items-center gap-4">
              <a href={CONTACT.instagramLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40 mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3 font-sans text-sm text-white/80">
              {['Inicio', 'Menú', 'Nosotros', 'Galería', 'Contacto'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors block w-fit">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40 mb-6">Horarios</h4>
            <ul className="space-y-3 font-sans text-sm text-white/80">
              {HOURS.map((h, i) => (
                <li key={i} className="flex justify-between max-w-[220px] items-center border-b border-white/10 pb-2 last:border-0 last:pb-0">
                  <span className="font-medium text-white">{h.day}</span>
                  <span className={h.hours === 'Cerrado' ? 'text-white/40 italic' : 'text-white/90'}>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40 mb-6">Dirección</h4>
            <address className="not-italic font-sans text-sm text-white/80 leading-relaxed space-y-2">
              {CONTACT.address.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </address>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 border-dashed text-center text-[10px] uppercase tracking-widest flex flex-col md:flex-row justify-between items-center gap-4 text-white/40">
          <p>© {new Date().getFullYear()} La Pizza by Pizza Pizza.</p>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <span>San José, CR</span>
            <span className="hidden md:inline font-bold">·</span>
            <a 
              href="https://mantaiweb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Creado por MANATAI WEB DESIGNER COMPANY
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
