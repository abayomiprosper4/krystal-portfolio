'use client';

import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const highlights = [
  {
    title: "Campaign Manager for Hardunni Soft Croissants (2025)",
    description: "Led integrated launch, content, and influencer push."
  },
  {
    title: "Influencer Campaigns",
    description: "Managed successful influencer campaigns for Hugelbruder, CloseUp and Rexona."
  },
  {
    title: "Social Media Growth",
    description: "Grew TikTok for EmmaDrumz from 52 to 400+ in 6 weeks and created a viral post in under 48 hours."
  },
  {
    title: "Brand Activations",
    description: "End-to-end event and brand activations for Feet 'N' Tricks, Hugelbruder, Malta Guinness, and more."
  }
];

function HighlightCard({ item, index }: { item: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);


  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });


  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1000 }} // 3D depth
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.05 }} 
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="h-full p-8 rounded-4xl bg-zinc-900/95 border border-white/5 hover:bg-zinc-900/80 transition-colors group cursor-pointer"
      >
        <div 
          className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors"
          style={{ transform: "translateZ(40px)" }}
        >
          {/* Pulsating inner circle */}
          <motion.div 
            animate={isHovered ? { scale: [1, 1.6, 1] } : { scale: 1 }}
            transition={{ 
              duration: 1.2, 
              repeat: isHovered ? Infinity : 0, 
              ease: "easeInOut" 
            }}
            className="w-2 h-2 rounded-full bg-amber-400" 
          />
        </div>
        
        <h4 
          className="text-xl font-medium text-white mb-3"
          style={{ transform: "translateZ(30px)" }}
        >
          {item.title}
        </h4>
        
        <p 
          className="text-zinc-400 font-light leading-relaxed"
          style={{ transform: "translateZ(20px)" }}
        >
          {item.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function Highlights() {
  return (
    <section id="highlights" className="py-32 relative bg-linear-to-br from-white to-white/80 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">Featured Work</h2>
          <h3 className="font-serif text-black text-4xl md:text-5xl lg:text-6xl font-light">
            Career <span className="italic text-amber-500">Highlights</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {highlights.map((item, index) => (
            <HighlightCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}