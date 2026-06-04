import { motion } from 'motion/react';
import { HOURS } from '../data/config';
import { Clock } from 'lucide-react';

export default function Hours() {
  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto glass rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 text-center md:text-left"
            >
              <div className="w-16 h-16 bg-white/5 border border-white/10 text-white rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Clock className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display uppercase text-white mb-4">
                Horarios de Atención
              </h2>
              <p className="text-white/60">
                Te esperamos para disfrutar de la mejor pizza artesanal. Conoce nuestros horarios y visítanos o pide a domicilio.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div className="flex flex-col gap-3 font-sans text-base">
                {HOURS.map((schedule, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center py-3 border-b border-white/5 last:border-0"
                  >
                    <span className={`font-semibold ${schedule.hours === 'Cerrado' ? 'text-white/30' : 'text-white'}`}>
                      {schedule.day}
                    </span>
                    <span className={`${schedule.hours === 'Cerrado' ? 'text-white/30 italic' : 'text-white/90 font-medium'}`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
