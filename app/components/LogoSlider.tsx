"use client";

import React from "react";
import { motion } from "framer-motion";
import { useDragScroll } from "@/hooks/use-drag-scroll";

const logos = [
  { name: "Brand 1", url: "/logos/logo1.jpg" },
  { name: "Brand 2", url: "/logos/logo2.png" },
  { name: "Brand 3", url: "/logos/logo3.jpg" },
  { name: "Brand 4", url: "/logos/logo4.jpg" },
  { name: "Brand 5", url: "/logos/logo5.jpg" },
  { name: "Brand 6", url: "/logos/logo6.png" },
  { name: "Brand 7", url: "/logos/logo7.jpg" },
  { name: "Brand 8", url: "/logos/logo8.jpg" },
  { name: "Brand 9", url: "/logos/logo9.png" },
  { name: "Brand 10", url: "/logos/logo10.webp" },
  { name: "Brand 11", url: "/logos/logo11.png" },
  { name: "Brand 12", url: "/logos/logo12.jpeg" },
  { name: "Brand 13", url: "/logos/logo13.png" },
];

export function LogoSlider() {
  const duplicatedLogos = [...logos, ...logos];
  const { viewportRef, trackRef, x, isDragging, dragHandlers } = useDragScroll({
    speed: -35,
  });

  return (
    <div
      ref={viewportRef}
      {...dragHandlers}
      className={`relative w-full snap-x snap-mandatory overflow-hidden bg-transparent py-10 touch-pan-y select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-linear-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-linear-to-l from-zinc-950 to-transparent" />

      <motion.div
        ref={trackRef}
        className="flex w-max items-center gap-16 px-8"
        style={{ x }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={index}
            className="flex w-36 shrink-0 items-center justify-center"
          >
            <img
              src={logo.url}
              alt={logo.name}
              className="h-24 w-auto object-contain"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
