import { motion } from 'motion/react';
import { Flame, Star, Wheat } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Star className="w-8 h-8 text-black" />,
      title: "100% Artesanal",
      description: "Cada pizza se prepara al momento utilizando técnicas tradicionales italianas. Cuidamos cada detalle desde el amasado hasta el horneado."
    },
    {
      icon: <Flame className="w-8 h-8 text-black" />,
      title: "Pizza Napoletana y Romana",
      description: "Recetas inspiradas en la auténtica tradición italiana. Bordes inflados y crujientes o bases delgadas y firmes, tú eliges la experiencia."
    },
    {
      icon: <Wheat className="w-8 h-8 text-black" />,
      title: "Masa Madre Real",
      description: "Uno de los pocos lugares que utiliza masa madre auténtica con larga fermentación para lograr un sabor profundo y una textura excepcionalmente ligera y digerible."
    }
  ];

  return (
    <section className="py-24 bg-primary relative z-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass p-8 rounded-3xl flex flex-col items-center text-center gap-4 group hover:bg-white/10 transition-colors"
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300 mb-2">
                {feature.icon}
              </div>
              <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest">{feature.title}</h3>
              <p className="text-sm leading-tight text-white/70 max-w-xs">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
