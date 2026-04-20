"use client";

import { motion } from "framer-motion";

const certificates = [
  "Jobberman Soft-Skills Training",
  "Fundamentals of digital marketing - Google Digital Garage",
  "EF SET (B2 Upper Intermediate)",
  "Tbay — Certificate of Recognition",
  "HubSpot Academy: Social Media Certified, Social Media Marketing II Certified, Digital Marketing Certified",
];

export function Education() {
  return (
    <section className="py-32 relative bg-zinc-950">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-8">
              Education
            </h2>
            <div className="p-8 rounded-3xl border border-white/5 border-r-4 border-r-[#C9A45C] bg-linear-to-br from-[#C9A45C]/10 via-black to-black shadow-2xl">
              <h3 className="text-2xl tracking-wide font-serif text-white mb-2">
                Business Administration
              </h3>
              <p className="text-zinc-400 italic font-light">
                University of Lagos — Lagos, Nigeria
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-8">
              Certificates
            </h2>
            <div className="space-y-4">
              {certificates.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors"
                >
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <p className="text-zinc-300 font-light">{cert}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
