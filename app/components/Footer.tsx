'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { MagneticButton } from '../components/MagneticButton';
import { GlassCard } from '../components/GlassCard';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/Textarea';
import { Mail, Calendar, Send, CheckCircle, MapPin } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

// --- 1. MOVE TYPES OUTSIDE ---
interface FormValues {
  name: string;
  email: string;
  budget: string;
  message: string;
}

interface BudgetDropdownProps {
  formData: FormValues;
  setFormData: React.Dispatch<React.SetStateAction<FormValues>>;
}

const BudgetDropdown = ({ formData, setFormData }: BudgetDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { value: "5k-10k", label: "$5,000 - $10,000" },
    { value: "10k-25k", label: "$10,000 - $25,000" },
    { value: "25k-50k", label: "$25,000 - $50,000" },
    { value: "50k+", label: "$50,000+" }
  ];

  const handleSelect = (val: string) => {
    setFormData((prev) => ({ ...prev, budget: val }));
    setIsOpen(false);
  };

  return (
    <div className="form-field relative z-80">
      <label className="block text-sm font-medium text-white mb-2">
        Budget Range
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-12 px-4 rounded-xl bg-[#0B0B0D] border border-white/10 text-white flex items-center justify-between hover:border-amber-500/50 transition-all outline-none"
      >
        <span className={formData.budget ? "text-white" : "text-zinc-500"}>
          {options.find(o => o.value === formData.budget)?.label || "Select budget"}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-amber-500"><FiChevronDown size={18} /></span>
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 5, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.7, 0, 0.84, 0] }}
            className="absolute z-50 w-full bg-[#0B0B0D] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
          >
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className="px-4 py-3 text-white hover:bg-amber-500/10 hover:text-amber-400 cursor-pointer transition-colors border-b border-white/5 last:border-none"
              >
                {option.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState<FormValues>({
    name: '',
    email: '',
    budget: '',
    message: '',
  });

  useEffect(() => {
    const section = sectionRef.current;
    const form = formRef.current;
    const details = detailsRef.current;
    if (!section || !form || !details) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(form, { x: '-6vw', opacity: 0 }, {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none reverse' },
      });

      gsap.fromTo(details, { x: '6vw', opacity: 0 }, {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 60%', toggleActions: 'play none none reverse' },
      });

      const fields = form.querySelectorAll('.form-field');
      gsap.fromTo(fields, { y: 12, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 50%', toggleActions: 'play none none reverse' },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', budget: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section ref={sectionRef} id="contact" className="relative min-h-screen bg-midnight z-20 py-20">
      <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-midnight-light to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={formRef}>
            <h2 className="font-heading font-black text-section text-white mb-4">
              GET IN <span className="text-amber-500">TOUCH</span>
            </h2>
            <p className="text-text-secondary mb-8">Let&apos;s build something great together.</p>

            <GlassCard className="p-8">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white mb-2">Message Sent!</h3>
                  <p className="text-text-secondary">I&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="form-field">
                    <label className="block text-sm font-medium text-white mb-2">Name</label>
                    <Input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required className="bg-white/5 border-white/10 text-white" />
                  </div>

                  <div className="form-field">
                    <label className="block text-sm font-medium text-white mb-2">Email</label>
                    <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required className="bg-white/5 border-white/10 text-white" />
                  </div>

                  <BudgetDropdown formData={formData} setFormData={setFormData} />

                  <div className="form-field">
                    <label className="block text-sm font-medium text-white mb-2">Message</label>
                    <Textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." required rows={4} className="bg-white/5 border-white/10 text-white resize-none" />
                  </div>

                  <div className="form-field">
                    <MagneticButton variant="gold" className="w-full bg-[#A68B4B] hover:bg-amber-500">
                      <span className="flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> Send Message
                      </span>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </GlassCard>
          </div>
          <div ref={detailsRef} className="lg:pt-20">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white mb-1">Email</h4>
                  <a href="mailto:hello@kristal.studio" className="text-text-secondary hover:text-gold transition-colors">hello@kristal.studio</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white mb-1">Availability</h4>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-green-500 text-base">Currently accepting projects</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white mb-1">Location</h4>
                  <p className="text-text-secondary">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <GlassCard className="mt-12 p-6">
              <blockquote className="text-2xl italic mb-4">
                &quot;Working with Kristal greatly transformed our brand presence.&quot;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-32 h-32 rounded-full bg-gold/20 flex items-center justify-center">
                <Image
                  src="/vo.png"
                  alt="Victor Odumuyiwa"
                  width={140}
                  height={140}
                  className="rounded-full"
                ></Image></div>
                <div>
                  <p className="text-white font-medium">Victor Odumuyiwa</p>
                  <p className="text-text-secondary text-sm">Director, NITHUB UNILAG</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-orange-400">KRISTAL</span>
              <span className="text-text-secondary">|</span>
              <span className="text-text-secondary text-sm">Digital Strategy & Creative Direction</span>
            </div>
            <p className="text-text-secondary font-light text-sm">&copy; {new Date().getFullYear()} The Big Kristal. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </section>
  );
}