'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-32 relative bg-black">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">Who I Am</h2>
            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-8 leading-tight">
              Crafting strong narratives & <span className="italic text-zinc-500">high-impact</span> experiences.
            </h3>
            <div className="space-y-6 text-zinc-400 font-light text-lg leading-relaxed">
              <p>
                I specialize in event management, social media strategy, PR, influencer marketing, creative direction, content creation, and campus/community engagement.
              </p>
              <p>
                I help brands craft strong narratives, execute high-impact experiences, and build meaningful connections with their audiences. My work spans entertainment, FMCG, tech, and creator-driven brands, delivering measurable growth in visibility, engagement, and brand equity.
              </p>
              <p>
                I&apos;ve collaborated with top agencies and brands, including <strong className="text-white font-normal">Sulcata Entertainment, Echo House Nigeria, EmmaDrumz Entertainment, Feet &apos;N&apos; Tricks, Tbay</strong>, and several emerging businesses and SMEs.
              </p>
            </div>
            
            <div className="mt-12 p-8 rounded-3xl bg-zinc-900/50 border border-white/5 backdrop-blur-sm">
              <h4 className="text-sm font-medium tracking-widest uppercase text-white mb-4">My Mission</h4>
              <p className="font-serif text-2xl text-zinc-300 italic">
                &quot;To help brands tell compelling stories and connect with their audience in meaningful ways.&quot;
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-3/4 rounded-4xl overflow-hidden relative">
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent z-10" />
              {/* Fallback image, ideally a real portrait */}
              <Image 
                src="/profilepic.png" 
                alt="Adeshola John" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 z-20">
                <p className="text-white font-medium text-lg">Adeshola John</p>
                <p className='text-white/40 text-sm'>A.K.A</p>
                <p className="text-amber-400 text-md uppercase tracking-wider">The.Big.Kristal</p>
              </div>
            </div>
            <div className="absolute -top-8 -right-8 w-32 h-32 border border-amber-500/30 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 border border-zinc-800 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
