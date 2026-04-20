'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const badgeRef = useRef(null);
const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef(null);
  const ctaRef = useRef(null);
  const indicatorRef = useRef(null);
  const indicatorLineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const badge = badgeRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const indicator = indicatorRef.current;
    const indicatorLine = indicatorLineRef.current;

    if (!section || !headline || !bg || !cta) return;

    const ctx = gsap.context(() => {
      // Load animation timeline
      const loadTl = gsap.timeline();

      loadTl.fromTo(
        bg,
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }
      );

      if (badge) {
        loadTl.fromTo(
          badge,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          '-=0.5'
        );
      }

      const lines = headline.querySelectorAll('.hero-line');
      loadTl.fromTo(
        lines,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );

      if (subheadline) {
        loadTl.fromTo(
          subheadline,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          '-=0.5'
        );
      }

      loadTl.fromTo(
        cta,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        '-=0.3'
      );

      if (indicator) {
        loadTl.fromTo(
          indicator,
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          '-=0.2'
        );
      }

      if (indicatorLine) {
        gsap.fromTo(
          indicatorLine,
          { top: '-50%' },
          { top: '100%', duration: 1.5, repeat: -1, ease: 'none' }
        );
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset 
            gsap.set([headline, cta, subheadline, badge], { opacity: 1, x: 0, y: 0 });
            gsap.set(bg, { opacity: 1, scale: 1 });
          },
        },
      });

      // EXIT phase 
      scrollTl.fromTo(
        headline,
        { x: 0, opacity: 1 },
        { x: '-28vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (badge && subheadline) {
        scrollTl.fromTo(
          [badge, subheadline],
          { x: 0, opacity: 1 },
          { x: '-28vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(
        cta,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      if (indicator) {
        scrollTl.to(indicator, { opacity: 0, duration: 0.3 }, 0.7);
      }

      scrollTl.fromTo(
        bg,
        { scale: 1, opacity: 1 },
        { scale: 1.08, opacity: 0.6, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="home" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/60 to-black z-10" />
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/luxury/1920/1080')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
        <div className="absolute top-1/4 left-1/4 w-125 h-125 bg-amber-500/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-150 h-150 bg-zinc-500/20 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-end text-right">
        
        <div
          ref={badgeRef}
          className="inline-block mb-6 px-4 py-1.5 border-b border-b-amber-500/30 bg-amber-500/10 backdrop-blur-md"
        >
          <span className="text-md font-medium tracking-widest uppercase text-amber-400">| THE.BIG.KRYSTAL |</span>
        </div>

        <h1
          ref={headlineRef}
          className="text-5xl text-right md:text-7xl lg:text-8xl font-light tracking-tight mb-6"
        >
          <span className="hero-line block">TURNING</span>
          <span className="hero-line text-gradient-gold">IDEAS </span>
          <span className='hero-line'>INTO</span>
          <span className="hero-line block">EXPERIENCES</span>
        </h1>

        <p
          ref={subheadlineRef}
          className="max-w-2xl text-lg md:text-xl text-zinc-400 font-light leading-relaxed mb-10"
        >
          Digital Strategist, Brand & Event Consultant, and PR/Influencer Manager based in Lagos, Nigeria.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 mr-3"
        >
          <a href="#contact" className="group relative px-8 py-4 bg-white text-black rounded-full overflow-hidden transition-transform hover:scale-105">
            <div className="absolute inset-0 bg-amber-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            <span className="relative font-medium text-sm tracking-wide uppercase z-10 group-hover:text-black transition-colors">Let&apos;s Work Together</span>
          </a>
          <a href="#about" className="px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors backdrop-blur-sm text-sm font-medium tracking-wide uppercase">
            Explore Work
          </a>
        </div>
      </div>

      <div
        ref={indicatorRef}
        className="absolute bottom-14 left-30 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="text-[10px] uppercase tracking-widest text-zinc-500">Scroll</span>
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <div
            ref={indicatorLineRef}
            className="absolute top-0 left-0 w-full h-full bg-amber-400"
          />
        </div>
      </div>
    </section>
  );
}