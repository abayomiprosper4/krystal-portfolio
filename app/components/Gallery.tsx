"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { useDragScroll } from "@/hooks/use-drag-scroll";

// --- DATA STRUCTURES ---

const creativeHubData = [
  {
    id: "toolkit",
    src: "/creativetoolkit.jpeg",
    label: "My Creative Toolkit",
  },
  {
    id: "brands",
    src: "/brands.jpeg",
    label: "Brands & Collaborations",
  },
];

const toolkitInfo = {
  categories: ["Strategies", "Execution", "Analytics & Tools"],
  skills: [
    {
      name: "Social Media Growth",
      level: "Advanced",
      pct: "95%",
      evidence: "EmmaDrumz (52 to 400+ in 6 weeks)",
    },
    {
      name: "Event & Activation",
      level: "Advanced",
      pct: "90%",
      evidence: "Feet 'N' Tricks, Fashion Rave",
    },
    {
      name: "Influencer Management",
      level: "Intermediate",
      pct: "75%",
      evidence: "CloseUp, Rexona Campaigns",
    },
    {
      name: "Campaign Execution",
      level: "Advanced",
      pct: "90%",
      evidence: "Hardunni Soft Croissants",
    },
  ],
};

const toolkitCapabilities = [
  {
    number: "01",
    title: "Strategy",
    items: [
      "Social media strategy",
      "Campaign planning and management",
      "PR strategy and digital awareness",
      "Branding and brand awareness strategies",
      "Event planning and management",
    ],
  },
  {
    number: "02",
    title: "Execution",
    items: [
      "Social media management and community management",
      "Content creation and copywriting",
      "Influencer sourcing, relationships, and campaign decks",
      "Event management, vendor coordination, program execution",
      "Brand activation and on-ground mobilisation",
      "Budgeting, logistics, and publicity management",
    ],
  },
  {
    number: "03",
    title: "Analytics and Tools",
    items: [
      "KPI design, reporting, and optimisation",
      "Google Workspace, Google Analytics, and Google Ads",
      "Meta Business Suite",
      "Instagram, TikTok, Twitter, LinkedIn, Facebook, and YouTube",
      "Canva, CapCut, and Figma",
      "Notion and HubSpot",
    ],
  },
  {
    number: "04",
    title: "Creative",
    items: ["Mobile videography", "Content calendar development"],
  },
];

const brandsInfo = [
  {
    client: "Hardunni Ltd.",
    scope: "FMCG campaign launch",
    role: "Campaign Manager",
    outcome: "Multi-channel visibility and engagement lift",
  },
  {
    client: "CloseUp",
    scope: "Influencer Campaign",
    role: "Campaign Support",
    outcome: "Creator sourcing and management",
  },
  {
    client: "Rexona",
    scope: "Influencer Campaign",
    role: "Campaign Support",
    outcome: "Creator sourcing and management",
  },
  {
    client: "Hugelbruder",
    scope: "Launch and media",
    role: "Media Head, Copywriting",
    outcome: "Successful launch events",
  },
  {
    client: "Feet 'N' Tricks",
    scope: "Social media, events",
    role: "Social Media Manager",
    outcome: "Regional content, community, calendars",
  },
  {
    client: "Akinyemi Law",
    scope: "Social media mgmt",
    role: "Manager",
    outcome: "Content, community, calendars, reporting",
  },
  {
    client: "Pulse Nigeria",
    scope: "Events and awards",
    role: "Project support",
    outcome: "Pulse Influencer Awards, Pulse Fiesta",
  },
  {
    client: "Microvest, Thrindle, BookingsAfrica",
    scope: "Campus activation",
    role: "Team Lead",
    outcome: "Student market penetration and onboarding",
  },
];

const impactData = [
  {
    id: "projects",
    src: "https://picsum.photos/seed/impact1/800/800",
    text: "Projects and Events",
  },
  {
    id: "social",
    src: "https://picsum.photos/seed/impact2/800/800",
    text: "Social Media Management",
  },
  {
    id: "activation",
    src: "https://picsum.photos/seed/impact3/800/800",
    text: "Brand Activation",
  },
  {
    id: "influencer",
    src: "https://picsum.photos/seed/impact4/800/600",
    text: "Influencer Management",
  },
  {
    id: "campaigns",
    src: "https://picsum.photos/seed/impact5/800/600",
    text: "Campaigns",
  },
  {
    id: "mobilisation",
    src: "https://picsum.photos/seed/impact6/800/800",
    text: "Mobilisation",
  },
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
  "Infinix X Party (2019)",
];

type ProjectEntry = {
  name: string;
  period: string;
  details?: {
    overview: string;
    role: string;
    timeline: string;
    sections: { title: string; content: string }[];
    media: { src: string; label: string; alt: string }[];
  };
};

type ProjectOrganization = {
  name: string;
  period: string;
  image: string;
  projects: ProjectEntry[];
};

const projectOrganizations: ProjectOrganization[] = [
  {
    name: "Sulcata Ent",
    period: "2019–2025",
    image: "/logos/logo2.png",
    projects: [
      {
        name: "Feet 'N' Tricks Predator Energy Freestyle Football",
        period: "2024–2025",
        details: {
          overview:
            "A Feet 'N' Tricks Predator Energy freestyle football activation, listed in the portfolio for 2024–2025.",
          role: "Event and brand activation support; crowd mobilisation.",
          timeline: "2024–2025",
          sections: [
            {
              title: "Execution",
              content:
                "End-to-end event activation and on-ground audience mobilisation.",
            },
            {
              title: "Results",
              content:
                "Project-specific attendance, reach, or engagement outcomes have not been recorded in the current portfolio.",
            },
          ],
          media: [
            {
              src: "/event-management.jpeg",
              label: "Event management",
              alt: "Event management portfolio visual",
            },
            {
              src: "/mobilization.png",
              label: "On-ground mobilisation",
              alt: "On-ground mobilisation portfolio visual",
            },
          ],
        },
      },
      { name: "Beat of Lagos", period: "2023" },
      { name: "RaveTillDawn", period: "2023–2024" },
      { name: "Capital Fest", period: "2024" },
    ],
  },
  {
    name: "Echo House Nigeria",
    period: "2024–2025",
    image: "/logos/logo4.jpg",
    projects: [
      {
        name: "Hugelbruder 5 Portfolio Launch",
        period: "2025",
        details: {
          overview: "Portfolio launch project for Hugelbruder in 2025.",
          role: "Media Head, Copywriting.",
          timeline: "2025",
          sections: [
            {
              title: "Channels / Workstreams",
              content: "Launch and media, including copywriting.",
            },
          ],
          media: [
            {
              src: "/flier-1.jpeg",
              label: "Launch media 01",
              alt: "Hugelbruder portfolio launch media",
            },
            {
              src: "/flier-2.jpeg",
              label: "Launch media 02",
              alt: "Hugelbruder portfolio launch media",
            },
          ],
        },
      },
      {
        name: "Akinyemi Law Songwriter Contest Awards",
        period: "2025",
        details: {
          overview: "Songwriter Contest Awards project for Akinyemi Law.",
          role: "Manager, social media management.",
          timeline: "2025",
          sections: [],
          media: [
            {
              src: "/flier-3.jpeg",
              label: "Awards media 01",
              alt: "Akinyemi Law Songwriter Contest Awards media",
            },
            {
              src: "/flier-4.jpeg",
              label: "Awards media 02",
              alt: "Akinyemi Law Songwriter Contest Awards media",
            },
          ],
        },
      },
    ],
  },
  {
    name: "Fans N Bants",
    period: "2025–Present",
    image: "/logos/logo11.png",
    projects: [
      {
        name: "Project 01",
        period: "2025–Present",
        details: {
          overview: "Project overview to be added.",
          role: "Role details to be added.",
          timeline: "2025–Present",
          sections: [
            { title: "Events", content: "Event details to be added." },
            { title: "Execution", content: "Execution details to be added." },
            { title: "Results", content: "Results to be added." },
          ],
          media: [
            {
              src: "/flier-5.jpeg",
              label: "Project media 01",
              alt: "Fans N Bants project media",
            },
            {
              src: "/flier-6.jpeg",
              label: "Project media 02",
              alt: "Fans N Bants project media",
            },
          ],
        },
      },
    ],
  },
  {
    name: "Tbay",
    period: "2023–2024",
    image: "/logos/logo12.jpeg",
    projects: [
      {
        name: "Project 01",
        period: "2023–2024",
        details: {
          overview: "Project overview to be added.",
          role: "Role details to be added.",
          timeline: "2023–2024",
          sections: [
            { title: "Events", content: "Event details to be added." },
            { title: "Execution", content: "Execution details to be added." },
            { title: "Results", content: "Results to be added." },
          ],
          media: [
            {
              src: "/flier-7.jpeg",
              label: "Project media 01",
              alt: "Tbay project media",
            },
            {
              src: "/flier-8.jpeg",
              label: "Project media 02",
              alt: "Tbay project media",
            },
          ],
        },
      },
    ],
  },
  {
    name: "Rwazi Inc.",
    period: "2023",
    image: "/rwazi.png",
    projects: [
      {
        name: "Project 01",
        period: "2023",
        details: {
          overview: "Project overview to be added.",
          role: "Role details to be added.",
          timeline: "2023",
          sections: [
            { title: "Events", content: "Event details to be added." },
            { title: "Execution", content: "Execution details to be added." },
            { title: "Results", content: "Results to be added." },
            { title: "Assets", content: "Asset details to be added." },
          ],
          media: [
            {
              src: "/flier-9.jpeg",
              label: "Project media 01",
              alt: "Rwazi Inc. project media",
            },
            {
              src: "/flier-10.jpeg",
              label: "Project media 02",
              alt: "Rwazi Inc. project media",
            },
          ],
        },
      },
    ],
  },
];

// --- MODAL WRAPPER ---

const ModalWrapper = ({ isOpen, close, children, title }: any) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/95 backdrop-blur-xl cursor-pointer"
          onClick={close}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          className="relative w-full max-w-5xl max-h-[85vh] bg-zinc-950 border border-zinc-800 rounded-4xl overflow-hidden flex flex-col z-10 shadow-2xl"
        >
          <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950/50 sticky top-0 z-20">
            <h3 className="font-serif text-2xl md:text-3xl text-white">
              {title}
            </h3>
            <button
              onClick={close}
              className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              ✕
            </button>
          </div>
          <div className="p-6 md:p-8 overflow-y-auto no-scrollbar">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const ProjectsAndEventsView = () => {
  const [activeOrganization, setActiveOrganization] = useState<string | null>(
    null,
  );
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const organization = projectOrganizations.find(
    (item) => item.name === activeOrganization,
  );
  const selectedProject = organization?.projects.find(
    (item) => item.name === activeProject,
  );

  if (organization && selectedProject?.details) {
    const { details } = selectedProject;
    const projectIndex = organization.projects.findIndex(
      (item) => item.name === selectedProject.name,
    );

    return (
      <motion.div
        key={selectedProject.name}
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -18 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="space-y-7"
      >
        <button
          onClick={() => {
            setActiveProject(null);
            if (organization.projects.length === 1) {
              setActiveOrganization(null);
            }
          }}
          className="text-sm text-amber-500 transition-colors hover:text-amber-300"
        >
          {organization.projects.length === 1
            ? "← All organizations"
            : `← ${organization.name} projects`}
        </button>

        <div className="border-b border-zinc-800 pb-6">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-500">
            {organization.name} / Project{" "}
            {String(projectIndex + 1).padStart(2, "0")}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h4 className="max-w-3xl font-serif text-3xl leading-tight text-white md:text-4xl">
              {selectedProject.name}
            </h4>
            <span className="shrink-0 border border-amber-500/30 px-3 py-2 font-mono text-xs text-amber-400">
              {details.timeline}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-7">
            <section>
              <h5 className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                Overview
              </h5>
              <p className="max-w-2xl font-serif text-xl leading-relaxed text-zinc-200">
                {details.overview}
              </p>
            </section>

            <div className="grid grid-cols-1 gap-5 border-y border-zinc-800 py-5 sm:grid-cols-2">
              <section>
                <h5 className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Role
                </h5>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {details.role}
                </p>
              </section>
              <section>
                <h5 className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Timeline
                </h5>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {details.timeline}
                </p>
              </section>
            </div>

            {details.sections.map((section) => (
              <section
                key={section.title}
                className={
                  section.title === "Results"
                    ? "border-l-2 border-amber-500/70 bg-amber-500/5 py-3 pl-5 pr-4"
                    : ""
                }
              >
                <h5
                  className={`mb-2 font-mono text-xs uppercase tracking-widest ${section.title === "Results" ? "text-amber-500" : "text-zinc-500"}`}
                >
                  {section.title}
                </h5>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          <aside>
            <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
              <h5 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Media
              </h5>
              <span className="font-mono text-xs text-zinc-600">
                {String(details.media.length).padStart(2, "0")} visuals
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {details.media.map((media, index) => (
                <motion.figure
                  key={media.src}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="group relative aspect-4/3 overflow-hidden border border-zinc-800 bg-zinc-900"
                >
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-4 pb-3 pt-10 font-mono text-xs uppercase tracking-widest text-white">
                    0{index + 1} / {media.label}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </aside>
        </div>
      </motion.div>
    );
  }

  if (organization) {
    return (
      <div>
        <button
          onClick={() => setActiveOrganization(null)}
          className="mb-6 text-sm text-amber-500 transition-colors hover:text-amber-300"
        >
          ← All organizations
        </button>
        <div className="mb-7 flex flex-col gap-2 border-b border-zinc-800 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <h4 className="font-serif text-3xl text-white md:text-4xl">
            {organization.name}
          </h4>
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500">
            {organization.period}
          </span>
        </div>
        {organization.projects.length ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {organization.projects.map((project, index) => (
              <motion.button
                key={project.name}
                type="button"
                disabled={!project.details}
                onClick={() => setActiveProject(project.name)}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: "easeOut" },
                  },
                }}
                whileHover={project.details ? { y: -3 } : undefined}
                whileTap={project.details ? { scale: 0.99 } : undefined}
                className={`group relative min-h-40 overflow-hidden border border-zinc-800 bg-zinc-900/60 p-5 text-left transition-colors duration-300 ${project.details ? "cursor-pointer hover:border-amber-500/50" : "cursor-default"}`}
              >
                <span className="font-mono text-xs text-amber-500/80">
                  EVENT / {String(index + 1).padStart(2, "0")}
                </span>
                <h5 className="mt-8 font-serif text-2xl text-white transition-colors group-hover:text-amber-300">
                  {project.name}
                </h5>
                <span className="mt-2 block text-sm text-zinc-500">
                  {project.period}
                </span>
                {project.details && (
                  <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-500">
                    Open case study <span aria-hidden="true">↗</span>
                  </span>
                )}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-amber-500 transition-all duration-500 group-hover:w-full" />
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <div className="border border-dashed border-zinc-800 bg-zinc-900/20 px-6 py-10 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-500/80">
              Project archive
            </span>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
              Project titles for this collaboration haven’t been added yet.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {projectOrganizations.map((item, index) => (
        <motion.button
          key={item.name}
          type="button"
          onClick={() => {
            setActiveOrganization(item.name);
            setActiveProject(
              item.projects.length === 1 ? item.projects[0].name : null,
            );
          }}
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: "easeOut" },
            },
          }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          className="group relative min-h-36 overflow-hidden border border-zinc-800 bg-white/10 p-5 text-left transition-colors duration-300 hover:border-amber-500/50 sm:p-6"
        >
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 600px) 100vw, 50vw"
            aria-hidden="true"
            className="pointer-events-none object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-br from-black/80 via-black/65 to-black/40"
          />
          <span className="absolute right-5 top-5 z-10 font-mono text-xs text-zinc-400 transition-colors group-hover:text-amber-500">
            0{index + 1}
          </span>
          <span className="relative z-10 block pr-10 font-serif text-2xl text-white transition-transform duration-300 group-hover:translate-x-1">
            {item.name}
          </span>
          <span className="relative z-10 mt-3 block text-sm text-zinc-300">
            {item.period}
          </span>
          <span className="relative z-10 mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-500">
            View projects <span aria-hidden="true">↗</span>
          </span>
          <span className="absolute bottom-0 left-0 z-10 h-px w-0 bg-amber-500 transition-all duration-500 group-hover:w-full" />
        </motion.button>
      ))}
    </motion.div>
  );
};

const NestedImpactView = ({ category }: { category: string }) => {
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const brands = ["Brand Alpha", "Brand Beta", "Brand Gamma"];
  const projects = ["Q1 Launch", "Summer Activation"];

  if (category === "projects") {
    return <ProjectsAndEventsView />;
  }

  if (activeProject) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
        <button
          onClick={() => setActiveProject(null)}
          className="text-amber-500 text-sm mb-4 hover:underline"
        >
          ← Back to Projects
        </button>
        <h4 className="text-2xl text-white mb-2">{activeProject} Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4 text-zinc-400">
            <p>
              <strong className="text-zinc-200">Overview:</strong> Strategic
              planning and execution.
            </p>
            <p>
              <strong className="text-zinc-200">Role:</strong> Campaign Lead
            </p>
            <p>
              <strong className="text-zinc-200">Timeline:</strong> 4-8 Weeks
            </p>
            <p>
              <strong className="text-zinc-200">Execution:</strong> Multichannel
              coordination and logistics.
            </p>
            <p>
              <strong className="text-zinc-200">Results:</strong> High-impact
              reach and engagement.
            </p>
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
        <button
          onClick={() => setActiveBrand(null)}
          className="text-amber-500 text-sm mb-6 hover:underline"
        >
          ← Back to Brands
        </button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((proj, i) => (
            <div
              key={i}
              onClick={() => setActiveProject(proj)}
              className="group cursor-pointer p-4 border border-zinc-800 rounded-2xl hover:border-amber-500/50 transition-colors"
            >
              <div className="aspect-video bg-zinc-900 rounded-lg mb-4 flex items-center justify-center text-zinc-700 group-hover:bg-zinc-800 transition-colors">
                [Flyer Thumbnail]
              </div>
              <h5 className="text-lg text-white group-hover:text-amber-500 transition-colors">
                {proj}
              </h5>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {brands.map((brand, i) => (
        <div
          key={i}
          onClick={() => setActiveBrand(brand)}
          className="cursor-pointer aspect-square bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center hover:bg-zinc-800 hover:border-amber-500/30 transition-all"
        >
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
  const { viewportRef, trackRef, x, isDragging, dragHandlers } = useDragScroll({
    speed: 24,
    initialOffsetRatio: 0.5,
  });

  // Duplicate data for infinite scroll
  const duplicatedImpact = [...impactData, ...impactData];

  return (
    <>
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
              <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">
                Portfolio
              </h2>
              <h3 className="font-serif text-4xl md:text-5xl font-light text-white">
                Creative <span className="italic text-zinc-500">Hub</span>
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 mx-auto md:grid-cols-2 gap-14 max-w-6xl">
              {creativeHubData.map((item, index) => (
                <motion.div
                  key={index}
                  onClick={() => setActiveHub(item.id)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="rounded-4xl overflow-hidden relative group aspect-video cursor-pointer border border-zinc-800 shadow-2xl"
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                  <div className="absolute inset-0 z-20 flex items-center justify-center p-6">
                    <h4 className="font-serif text-2xl md:text-3xl text-white text-center transform transition-all duration-700 group-hover:scale-110 group-hover:tracking-wider">
                      {item.label}
                    </h4>
                  </div>
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Impact Section */}
          <div className="relative left-1/2 w-screen -translate-x-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-right px-6 max-w-7xl"
            >
              <h2 className="text-sm font-medium tracking-widest uppercase text-amber-500 mb-4">
                Activations
              </h2>
              <h3 className="font-serif text-4xl md:text-5xl font-light text-white">
                Where I Made{" "}
                <span className="italic text-zinc-500">Impact</span>
              </h3>
            </motion.div>

            <div className="relative py-10">
              <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r z-30 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l z-30 pointer-events-none" />

              <div
                ref={viewportRef}
                {...dragHandlers}
                onClick={(event) => {
                  const clickedCard =
                    event.target instanceof Element
                      ? event.target.closest<HTMLElement>("[data-impact-id]")
                      : null;
                  const hitCard =
                    clickedCard ??
                    document
                      .elementFromPoint(event.clientX, event.clientY)
                      ?.closest<HTMLElement>("[data-impact-id]");
                  const impactId = hitCard?.dataset.impactId;

                  if (impactData.some((item) => item.id === impactId)) {
                    setActiveImpact(impactId!);
                  }
                }}
                className={`snap-x snap-mandatory overflow-hidden py-16 touch-pan-y select-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <motion.div
                  ref={trackRef}
                  style={{ x }}
                  className="flex w-max gap-8 px-4"
                >
                  {duplicatedImpact.map((item, index) => (
                    <motion.div
                      key={index}
                      data-impact-id={item.id}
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
                      <Image
                        src={item.src}
                        alt={item.text}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ModalWrapper
        isOpen={activeHub === "toolkit"}
        close={() => setActiveHub(null)}
        title="My Creative Toolkit"
      >
        <div className="space-y-12">
          <div>
            <div className="mb-7 flex flex-col gap-2 border-b border-zinc-800 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h4 className="text-amber-500 uppercase tracking-widest text-sm mb-2">
                  The Creative Toolkit
                </h4>
                <p className="font-serif text-2xl text-white md:text-3xl">
                  From first brief to final report.
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-600">
                04 disciplines
              </span>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="grid grid-cols-1 gap-3 md:grid-cols-2"
            >
              {toolkitCapabilities.map((category) => (
                <motion.article
                  key={category.number}
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: "easeOut" },
                    },
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden border border-zinc-800 bg-zinc-900/40 p-5 transition-colors duration-300 hover:border-amber-500/40 md:p-6"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-mono text-xs text-amber-500/80">
                      {category.number}
                    </span>
                    <span className="h-px flex-1 bg-zinc-800 transition-colors duration-300 group-hover:bg-amber-500/40" />
                    <h5 className="font-serif text-xl text-white">
                      {category.title}
                    </h5>
                  </div>
                  <ul className="space-y-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-amber-500/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          </div>

          <div>
            <h4 className="text-amber-500 uppercase tracking-widest text-sm mb-6">
              Skill Map & Expertise
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {toolkitInfo.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800"
                >
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-white text-lg font-medium">
                      {skill.name}
                    </span>
                    <span className="text-amber-500 text-sm font-serif italic">
                      {skill.level}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-black rounded-full overflow-hidden mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.pct }}
                      transition={{ duration: 1.5 }}
                      className="h-full bg-amber-500 rounded-full"
                    />
                  </div>
                  <p className="text-zinc-500 text-sm">
                    <span className="text-zinc-400 font-medium">Evidence:</span>{" "}
                    {skill.evidence}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ModalWrapper>

      <ModalWrapper
        isOpen={activeHub === "brands"}
        close={() => setActiveHub(null)}
        title="Brands & Collaborations"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {brandsInfo.map((brand, i) => (
            <div
              key={i}
              className="group p-8 bg-zinc-900 border border-zinc-800 rounded-3xl hover:border-amber-500/30 transition-all"
            >
              <div className="mb-6 border-b border-zinc-800 pb-4">
                <h4 className="text-2xl text-white font-serif">
                  {brand.client}
                </h4>
                <span className="text-amber-500 text-sm uppercase tracking-wider">
                  {brand.scope}
                </span>
              </div>
              <div className="space-y-2">
                <p className="text-zinc-400 text-sm">
                  <strong className="text-zinc-200">Role:</strong> {brand.role}
                </p>
                <p className="text-zinc-400 text-sm">
                  <strong className="text-zinc-200">Outcome:</strong>{" "}
                  {brand.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ModalWrapper>

      <ModalWrapper
        isOpen={activeImpact !== null}
        close={() => setActiveImpact(null)}
        title={impactData.find((i) => i.id === activeImpact)?.text}
      >
        {activeImpact === "campaigns" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 md:p-12">
            <h4 className="text-4xl text-white font-serif mb-2">
              Hardunni Soft Croissants (2025)
            </h4>
            <p className="text-amber-500 text-lg mb-10">Campaign Manager</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-zinc-400 leading-relaxed">
              <div className="space-y-6">
                <p>
                  <strong className="text-white block text-lg mb-1">
                    Overview
                  </strong>{" "}
                  Integrated launch, content strategy, and influencer push for
                  Hardunni Soft Croissants.
                </p>
                <p>
                  <strong className="text-white block text-lg mb-1">
                    Actions
                  </strong>{" "}
                  End-to-end execution, content scheduling, and community
                  management.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  <strong className="text-white block text-lg mb-1">
                    Timeline
                  </strong>{" "}
                  2025 Launch Window
                </p>
                <p>
                  <strong className="text-white block text-lg mb-1">
                    Channels
                  </strong>{" "}
                  FB, Instagram, TikTok, LinkedIn, Twitter
                </p>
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
              <h4 className="text-2xl text-white mb-3">
                Crowd & Student Mobilisation
              </h4>
              <p className="text-zinc-400 leading-relaxed">
                Extensive work across concerts, festivals, brand activations,
                and campus strategies to drive massive physical turnout and
                engagement.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mobilisationEvents.map((event, i) => {
                const [title, desc] = event.includes(":")
                  ? event.split(":")
                  : [event, ""];
                return (
                  <div
                    key={i}
                    className="p-6 border border-zinc-800 bg-black/40 rounded-2xl border-l-4 border-l-amber-500 shadow-lg"
                  >
                    <h5 className="text-white text-lg font-medium">{title}</h5>
                    {desc && (
                      <p className="text-zinc-500 text-sm mt-2 leading-relaxed">
                        {desc.trim()}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {["projects", "social", "activation", "influencer", "pr"].includes(
          activeImpact || "",
        ) && <NestedImpactView category={activeImpact!} />}
      </ModalWrapper>
    </>
  );
}
