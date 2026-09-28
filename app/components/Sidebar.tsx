"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  Award,
  Image as ImageIcon,
  Mail,
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: User, label: "About", href: "#about" },
  { icon: ImageIcon, label: "Gallery", href: "#gallery" },
  { icon: Briefcase, label: "Experience", href: "#experience" },
  { icon: Award, label: "Highlights", href: "#highlights" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

export function Sidebar() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < previousScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > previousScrollY) {
        setIsVisible(false);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 p-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden"
      initial={{ width: "64px" }}
      animate={{
        width: isHovered ? "200px" : "64px",
        x: isVisible ? 0 : "-120%",
      }}
      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {navItems.map((item, index) => (
        <a
          key={item.label}
          href={item.href}
          onClick={(e) => scrollToSection(e, item.href)}
          className="flex items-center gap-4 p-2 rounded-xl hover:bg-white/10 transition-colors group relative"
        >
          <div className="shrink-0 text-zinc-400 group-hover:text-amber-400 transition-colors">
            <item.icon size={24} strokeWidth={1.5} />
          </div>
          <AnimatePresence>
            {isHovered && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="text-sm font-medium text-zinc-300 group-hover:text-amber-500 whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            )}
          </AnimatePresence>
        </a>
      ))}
    </motion.div>
  );
}
