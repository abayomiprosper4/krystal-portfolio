"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download } from "lucide-react";
import { FiInstagram, FiLinkedin } from "react-icons/fi";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-32 relative bg-zinc-950 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-50" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">
              Let&apos;s Work Together
            </h2>
            <h3 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light mb-8">
              Start a <span className="italic text-zinc-500">Project</span>
            </h3>
            <p className="text-zinc-400 font-light text-lg mb-12 max-w-md">
              Tell me about your brief, goals, timeline, audience, and budget
              range. I&apos;ll propose a strategy and next steps.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:thebigkristal@gmail.com"
                className="flex items-center gap-4 text-zinc-300 hover:text-amber-400 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-amber-400/50 transition-colors">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <span className="font-light">thebigkristal@gmail.com</span>
              </a>
              <a
                href="tel:+2347035167358"
                className="flex items-center gap-4 text-zinc-300 hover:text-amber-400 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-amber-400/50 transition-colors">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <span className="font-light">+234 703 516 7358</span>
              </a>
              <div className="flex items-center gap-4 text-zinc-300">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <span className="font-light">Lagos, Nigeria</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div className="p-8 rounded-3xl bg-black border border-white/5 mb-8">
              <h4 className="text-xl font-serif text-white mb-6">Connect</h4>
              <div className="flex flex-col gap-4">
                {/* LinkedIn Link */}
                <a
                  href="http://linkedin.com/in/adeshola-john-463846187"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden flex items-center justify-between p-4 rounded-xl border border-transparent hover:border-amber-500/80 hover:scale-105 transition-all duration-300 group"
                >
                  <div className="absolute inset-y-0 left-0 w-[250%] -translate-x-[130%] skew-x-40 group-hover:translate-x-[-20%] bg-amber-500/30 transition-transform duration-700 ease-[cubic-bezier(0.30,0,0.7,1)]" />

                  <div className="relative z-10 flex items-center gap-3 text-zinc-300 group-hover:text-white transition-colors">
                    <FiLinkedin size={20} />
                    <span className="font-light">LinkedIn</span>
                  </div>
                  <span className="relative z-10 text-xs tracking-widest uppercase text-zinc-500 group-hover:text-amber-400 transition-colors">
                    View Profile
                  </span>
                </a>

                {/* Instagram Link */}
                <a
                  href="https://www.instagram.com/thebigkristal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden flex items-center justify-between p-4 rounded-xl border border-transparent hover:border-amber-500/80 hover:scale-105 transition-all duration-300 group"
                >
                  {/* The Diagonal Overlay */}
                  <div className="absolute inset-y-0 left-0 w-[250%] -translate-x-[130%] skew-x-40 group-hover:translate-x-[-20%] bg-amber-500/30 transition-transform duration-700 ease-[cubic-bezier(0.30,0,0.7,1)]" />

                  <div className="relative z-10 flex items-center gap-3 text-zinc-300 group-hover:text-white transition-colors">
                    <FiInstagram size={20} />
                    <span className="font-light">Instagram</span>
                  </div>
                  <span className="relative z-10 text-xs tracking-widest uppercase text-zinc-500 group-hover:text-amber-400 transition-colors">
                    @thebigkristal
                  </span>
                </a>
              </div>
            </div>

            <a
              href="https://file.notion.so/f/f/3c1a161c-0688-812c-a516-0003eb104c1d/742d6caf-525d-4d16-b9cb-347df3e51930/Adeshola_John_FlowCV_Resume_.pdf?table=block&id=37da161c-0688-805d-8018-d1ae402ee72d&spaceId=3c1a161c-0688-812c-a516-0003eb104c1d&expirationTimestamp=1790107200000&signature=sBP_DBxm6Pqj8acPB0iKVZAbToFEUNE7laIyykzvlYM&downloadName=Adeshola_John_FlowCV_Resume_.pdf"
              className="group relative p-8 rounded-3xl bg-amber-500 text-black overflow-hidden flex items-center justify-between"
            >
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              <div className="relative z-10 text-white group-hover:text-black transition-colors">
                <h4 className="text-xl font-medium mb-1">
                  View my Resume
                </h4>
              </div>
              <div className="relative z-10 w-12 h-12 text-white group-hover:text-black rounded-full bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                <Download size={24} strokeWidth={1.5} />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
