import { motion } from 'motion/react';
import { MapPin, MessageCircle, Instagram } from 'lucide-react';
import { CONTACT } from '../data/config';

export default function Contact() {
  return (
    <section id="contacto" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display uppercase mb-6 text-white">
              Visítanos
            </h2>
            <p className="text-white/70 text-sm">
              La Pizza by Pizza Pizza. Estamos en el corazón de Santa Ana.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-center lg:text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-10 lg:pr-12"
          >
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
              <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0 text-white">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-3 block">Dirección</h3>
                <div className="text-white/90 font-sans leading-relaxed text-balance text-base">
                  {CONTACT.address.map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
              <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0 text-white">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-3 block">WhatsApp</h3>
                <a 
                  href={CONTACT.whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white hover:underline text-sm transition-colors inline-block"
                >
                  {CONTACT.whatsapp}
                </a>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
              <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0 text-white">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-3 block">Instagram</h3>
                <a 
                  href={CONTACT.instagramLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white hover:underline text-sm transition-colors inline-block"
                >
                  {CONTACT.instagram}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, opacity: 1 }}
            whileInView={{ opacity: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-full h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden glass p-1 bg-primary"
          >
            {/* Embedded Google Maps link for Santa Ana, Costa Rica approximate location or just a standard embed searching for Santa Ana. We can embed by search query. */}
            <iframe
              title="Mapa de Ubicación"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15721.218386348128!2d-84.1887332!3d9.9328227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0fb7152f20de9%3A0xe546b8564a2a1b9b!2sSanta%20Ana%2C%20San%20Jos%C3%A9%20Province%2C%20Santa%20Ana%2C%20Costa%20Rica!5e0!3m2!1sen!2sus!4v1714413000000!5m2!1sen!2sus"
              className="w-full h-full border-0 grayscale opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:grayscale-0 hover:opacity-100 transition-all duration-700 rounded-[1.35rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
