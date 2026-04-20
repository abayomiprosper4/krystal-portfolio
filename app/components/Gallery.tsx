"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

// --- DATA STRUCTURES ---

const creativeHubData = [
  {
    id: "toolkit",
    src: "https://picsum.photos/seed/creative1/800/600",
    label: "My Creative Toolkit",
  },
  {
    id: "brands",
    src: "https://picsum.photos/seed/creative2/800/800",
    label: "Brands & Collaborations",
  },
];

const toolkitInfo = {
  categories: ["Strategies", "Execution", "Analytics & Tools"],
  skills: [
    { name: "Social Media Growth", level: "Advanced", pct: "95%", evidence: "EmmaDrumz (52 to 400+ in 6 weeks)" },
    { name: "Event & Activation", level: "Advanced", pct: "90%", evidence: "Feet 'N' Tricks, Fashion Rave" },
    { name: "Influencer Management", level: "Intermediate", pct: "75%", evidence: "CloseUp, Rexona Campaigns" },
    { name: "Campaign Execution", level: "Advanced", pct: "90%", evidence: "Hardunni Soft Croissants" },
  ]
};

const brandsInfo = [
  { client: "Hardunni Ltd.", scope: "FMCG campaign launch", role: "Campaign Manager", outcome: "Multi-channel visibility and engagement lift" },
  { client: "CloseUp", scope: "Influencer Campaign", role: "Campaign Support", outcome: "Creator sourcing and management" },
  { client: "Rexona", scope: "Influencer Campaign", role: "Campaign Support", outcome: "Creator sourcing and management" },
  { client: "Hugelbruder", scope: "Launch and media", role: "Media Head, Copywriting", outcome: "Successful launch events" },
  { client: "Feet 'N' Tricks", scope: "Social media, events", role: "Social Media Manager", outcome: "Regional content, community, calendars" },
  { client: "Akinyemi Law", scope: "Social media mgmt", role: "Manager", outcome: "Content, community, calendars, reporting" },
  { client: "Pulse Nigeria", scope: "Events and awards", role: "Project support", outcome: "Pulse Influencer Awards, Pulse Fiesta" },
  { client: "Microvest, Thrindle, BookingsAfrica", scope: "Campus activation", role: "Team Lead", outcome: "Student market penetration and onboarding" },
];

const impactData = [
  { id: "projects", src: "https://picsum.photos/seed/impact1/800/800", text: "Projects and Events" },
  { id: "social", src: "https://picsum.photos/seed/impact2/800/800", text: "Social Media Management" },
  { id: "activation", src: "https://picsum.photos/seed/impact3/800/800", text: "Brand Activation" },
  { id: "influencer", src: "https://picsum.photos/seed/impact4/800/600", text: "Influencer Management" },
  { id: "campaigns", src: "https://picsum.photos/seed/impact5/800/600", text: "Campaigns" },
  { id: "mobilisation", src: "https://picsum.photos/seed/impact6/800/800", text: "Mobilisation" },
  { id: "pr", src: "https://picsum.photos/seed/impact7/800/600", text: "PR" },
];

const mobilisationEvents = [
  "Sulcata Ent: Campus penetration strategies, student mobilization for Beat of Lagos 2023, RaveTillDawn 2023-2024, Capital Fest 2024.",
  "Feet 'N' Tricks: Crowd mobilization.",
  "Fola David Guinness World Record: Crowd mobilization.",
  "Showmax Activation (2024)",
  "Fashion Rave (2023)",
  "Timeless — Davido (2023)",
  "Vibes on the Beach — Big Wiz (2022)",
  "Cowbell Coffee Campus Revelation (2020)",
  "Palm Play (2019)",
  "Infinix X Party (2019)"
];

// --- MODAL WRAPPER ---

const ModalWrapper = ({ isOpen, close, children, title }: any) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/95 backdrop-blur-xl cursor-pointer" 
          onClick={close} 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 40 }}
          className="relative w-full max-w-5xl max-h-[85vh] bg-zinc-950 border border-zinc-800 rounded-4xl overflow-hidden flex flex-col z-10 shadow-2xl"
        >
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950/50 sticky top-0 z-20">
            <h3 className="font-serif text-2xl md:text-3xl text-white">{title}</h3>
            <button onClick={close} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">✕</button>
          </div>
          <div className="p-6 md:p-8 overflow-y-auto no-scrollbar">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const NestedImpactView = ({ category }: { category: string }) => {
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const brands = ["Brand Alpha", "Brand Beta", "Brand Gamma"];
  const projects = ["Q1 Launch", "Summer Activation"];

  if (activeProject) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
        <button onClick={() => setActiveProject(null)} className="text-amber-500 text-sm mb-4 hover:underline">← Back to Projects</button>
        <h4 className="text-2xl text-white mb-2">{activeProject} Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4 text-zinc-400">
            <p><strong className="text-zinc-200">Overview:</strong> Strategic planning and execution.</p>
            <p><strong className="text-zinc-200">Role:</strong> Campaign Lead</p>
            <p><strong className="text-zinc-200">Timeline:</strong> 4-8 Weeks</p>
            <p><strong className="text-zinc-200">Execution:</strong> Multichannel coordination and logistics.</p>
            <p><strong className="text-zinc-200">Results:</strong> High-impact reach and engagement.</p>
          </div>
          <div className="aspect-video bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-600 border border-zinc-800">
            [Project Flyer Image]
          </div>
        </div>
      </div>
    );
  }

  if (activeBrand) {
    return (
      <div className="animate-in fade-in slide-in-from-right-4">
        <button onClick={() => setActiveBrand(null)} className="text-amber-500 text-sm mb-6 hover:underline">← Back to Brands</button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((proj, i) => (
            <div key={i} onClick={() => setActiveProject(proj)} className="group cursor-pointer p-4 border border-zinc-800 rounded-2xl hover:border-amber-500/50 transition-colors">
              <div className="aspect-video bg-zinc-900 rounded-lg mb-4 flex items-center justify-center text-zinc-700 group-hover:bg-zinc-800 transition-colors">[Flyer Thumbnail]</div>
              <h5 className="text-lg text-white group-hover:text-amber-500 transition-colors">{proj}</h5>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {brands.map((brand, i) => (
        <div key={i} onClick={() => setActiveBrand(brand)} className="cursor-pointer aspect-square bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center hover:bg-zinc-800 hover:border-amber-500/30 transition-all">
          <span className="text-xl text-zinc-500 font-serif">{brand} Logo</span>
        </div>
      ))}
    </div>
  );
};

// --- MAIN COMPONENT ---

export function Gallery() {
  const [activeHub, setActiveHub] = useState<string | null>(null);
  const [activeImpact, setActiveImpact] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate data for infinite scroll
  const duplicatedImpact = [...impactData, ...impactData];

  return (
    <>
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(-50%, 0, 0); } /* Start halfway */
          100% { transform: translate3d(0, 0, 0); }   /* End at start */
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
      `}</style>

      <section id="gallery" className="py-32 relative bg-black overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          
          {/* Creative Hub */}
          <div className="mb-48">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">Portfolio</h2>
              <h3 className="font-serif text-4xl md:text-5xl font-light text-white">
                Creative <span className="italic text-zinc-500">Hub</span>
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl">
              {creativeHubData.map((item, index) => (
                <motion.div
                  key={index}
                  onClick={() => setActiveHub(item.id)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="rounded-[2.5rem] overflow-hidden relative group aspect-4/5 cursor-pointer border border-zinc-800 shadow-2xl"
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                  <div className="absolute inset-0 z-20 flex items-center justify-center p-6">
                     <h4 className="font-serif text-3xl md:text-4xl text-white text-center transform transition-all duration-700 group-hover:scale-110 group-hover:tracking-wider">
                        {item.label}
                     </h4>
                  </div>
                  <Image src={item.src} alt={item.label} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Impact Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-right px-6"
            >
              <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">Activations</h2>
              <h3 className="font-serif text-4xl md:text-5xl font-light text-white">
                Where I Made <span className="italic text-zinc-500">Impact</span>
              </h3>
            </motion.div>

            <div className="relative py-20">
              <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r z-30 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l z-30 pointer-events-none" />

              <div 
                className="marquee-track gap-8 px-4"
                style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {duplicatedImpact.map((item, index) => (
                  <motion.div
                    key={index}
                    onClick={() => setActiveImpact(item.id)}
                    animate={{ y: [0, -50, 0] }} 
                    transition={{
                      duration: 4 + (index % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex-none w-[75vw] md:w-[35vw] lg:w-[25vw] aspect-square rounded-4xl overflow-hidden relative group cursor-pointer border border-zinc-800/50 shadow-2xl"
                  >
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 flex items-center justify-center p-8 text-center">
                      <p className="text-white font-serif italic text-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        {item.text}
                      </p>
                    </div>
                    <div className="absolute inset-0 bg-black/20 z-10" />
                    <Image src={item.src} alt={item.text} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      <ModalWrapper isOpen={activeHub === "toolkit"} close={() => setActiveHub(null)} title="My Creative Toolkit">
        <div className="space-y-12">
          <div>
             <h4 className="text-amber-500 uppercase tracking-widest text-sm mb-6">Skill Map & Expertise</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {toolkitInfo.skills.map(skill => (
                 <div key={skill.name} className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-white text-lg font-medium">{skill.name}</span>
                      <span className="text-amber-500 text-sm font-serif italic">{skill.level}</span>
                    </div>
                    <div className="h-1.5 w-full bg-black rounded-full overflow-hidden mb-4">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: skill.pct }} transition={{ duration: 1.5 }} className="h-full bg-amber-500 rounded-full" />
                    </div>
                    <p className="text-zinc-500 text-sm"><span className="text-zinc-400 font-medium">Evidence:</span> {skill.evidence}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </ModalWrapper>

      <ModalWrapper isOpen={activeHub === "brands"} close={() => setActiveHub(null)} title="Brands & Collaborations">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {brandsInfo.map((brand, i) => (
              <div key={i} className="group p-8 bg-zinc-900 border border-zinc-800 rounded-3xl hover:border-amber-500/30 transition-all">
                <div className="mb-6 border-b border-zinc-800 pb-4">
                   <h4 className="text-2xl text-white font-serif">{brand.client}</h4>
                   <span className="text-amber-500 text-sm uppercase tracking-wider">{brand.scope}</span>
                </div>
                <div className="space-y-2">
                   <p className="text-zinc-400 text-sm"><strong className="text-zinc-200">Role:</strong> {brand.role}</p>
                   <p className="text-zinc-400 text-sm"><strong className="text-zinc-200">Outcome:</strong> {brand.outcome}</p>
                </div>
              </div>
            ))}
         </div>
      </ModalWrapper>

      <ModalWrapper isOpen={activeImpact !== null} close={() => setActiveImpact(null)} title={impactData.find(i => i.id === activeImpact)?.text}>
         {activeImpact === "campaigns" && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 md:p-12">
               <h4 className="text-4xl text-white font-serif mb-2">Hardunni Soft Croissants (2025)</h4>
               <p className="text-amber-500 text-lg mb-10">Campaign Manager</p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-zinc-400 leading-relaxed">
                 <div className="space-y-6">
                   <p><strong className="text-white block text-lg mb-1">Overview</strong> Integrated launch, content strategy, and influencer push for Hardunni Soft Croissants.</p>
                   <p><strong className="text-white block text-lg mb-1">Actions</strong> End-to-end execution, content scheduling, and community management.</p>
                 </div>
                 <div className="space-y-6">
                   <p><strong className="text-white block text-lg mb-1">Timeline</strong> 2025 Launch Window</p>
                   <p><strong className="text-white block text-lg mb-1">Channels</strong> FB, Instagram, TikTok, LinkedIn, Twitter</p>
                   <p className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-500 font-medium">
                      Result: Viral post generated in under 48 hours.
                   </p>
                 </div>
               </div>
            </div>
         )}

         {activeImpact === "mobilisation" && (
            <div className="space-y-8">
              <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-4xl">
                <h4 className="text-2xl text-white mb-3">Crowd & Student Mobilisation</h4>
                <p className="text-zinc-400 leading-relaxed">Extensive work across concerts, festivals, brand activations, and campus strategies to drive massive physical turnout and engagement.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mobilisationEvents.map((event, i) => {
                  const [title, desc] = event.includes(":") ? event.split(":") : [event, ""];
                  return (
                    <div key={i} className="p-6 border border-zinc-800 bg-black/40 rounded-2xl border-l-4 border-l-amber-500 shadow-lg">
                      <h5 className="text-white text-lg font-medium">{title}</h5>
                      {desc && <p className="text-zinc-500 text-sm mt-2 leading-relaxed">{desc.trim()}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
         )}

         {["projects", "social", "activation", "influencer", "pr"].includes(activeImpact || "") && (
            <NestedImpactView category={activeImpact!} />
         )}
      </ModalWrapper>
    </>
  );
}