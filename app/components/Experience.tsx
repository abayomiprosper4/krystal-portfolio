'use client';

import { motion } from 'framer-motion';

const experiences = [
  { title: "Event & project management", image: "/event-management.jpeg" },
  { title: "End-to-end social media management", image: "/social-media.jpg" },
  { title: "Brand and creative strategy", image: "/creative.jpeg" },
  { title: "Influencer and talent management", image: "/influencer.png" },
  { title: "Brand activation & campus engagement", image: "/bulb.jpg" },
  { title: "PR communication", image: "/social-media.jpg" },
  { title: "Campaign execution (digital + physical)", image: "/5825573.jpg" }
];
 
export function Experience() {
  return (
    <section id="experience" className="py-32 relative bg-zinc-950">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="sticky top-32"
            >
              <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">Expertise</h2>
              <h3 className="font-serif text-5xl md:text-5xl font-light mb-6">
                Where I make <br /><span className="italic text-zinc-500">impact</span>
              </h3>
              <p className="text-zinc-400 font-light">
                A comprehensive approach to digital strategy and brand growth.
              </p>
            </motion.div>
          </div>
          
          <div className="md:w-2/3">
            <div className="space-y-4">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative p-6 md:p-8 rounded-2xl border border-r-4 border-r-white bg-black hover:border-amber-500/30 transition-colors overflow-hidden cursor-pointer"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-40 transition-opacity duration-500 ease-out"
                    style={{ backgroundImage: `url(${exp.image})` }}
                  />

                  <div className="absolute inset-0 bg-linear-to-r from-amber-500/0 via-amber-500/0 to-amber-500/5 group-hover:to-amber-500/10 transition-colors" />
                  
                  <div className="relative z-10 flex items-center gap-6">
                    <span className="font-serif text-3xl text-zinc-800 group-hover:text-amber-500/50 transition-colors">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <h4 className="text-xl md:text-2xl font-light text-zinc-200 group-hover:text-white transition-colors">
                      {exp.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}