import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800",
      alt: "Pizza Margherita Artesanal",
      className: "md:col-span-2 md:row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1579684947550-22e945225d9a?auto=format&fit=crop&q=80&w=800",
      alt: "Preparando masa de pizza",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?auto=format&fit=crop&q=80&w=800",
      alt: "Horno de pizza tradicional",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
      alt: "Pizza con borde crujiente",
      className: "md:col-span-2 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800",
      alt: "Ingredientes frescos",
      className: "md:col-span-1 md:row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
      alt: "Porción de pizza",
      className: "md:col-span-1 md:row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800",
      alt: "Pizza Pepperoni",
      className: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section id="galeria" className="py-24 bg-primary">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display uppercase text-white mb-6">
              Nuestra Esencia
            </h2>
            <p className="text-white/70 text-sm">
              Un vistazo a nuestra cocina, ingredientes y el resultado de nuestra pasión.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group bg-white/5 border border-white/5 ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
