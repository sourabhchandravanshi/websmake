import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef(null);

  const webDevPoints = [
    "AI-powered lead capture — smart chat assistants that qualify visitors 24/7",
    "Automated UI generation — faster builds without sacrificing design quality",
    "Seamless deployment — production-ready on Vercel with zero downtime",
    "Built for conversion — SEO-optimized, mobile-first, and fast by default"
  ];

  const automationPoints = [
    "n8n-powered workflows — lead-to-CRM syncing, follow-ups, and escalations, fully automated",
    "Claude-driven intelligence — AI that qualifies, responds, and routes leads intelligently",
    "Multi-channel integration — email, SMS, and Slack alerts working together",
    "Time saved, not just automated — cut manual follow-up work significantly while responding in seconds, not hours"
  ];

  // Mouse move spotlight effect handler
  const handleMouseMove = (e, ref) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty('--mouse-x', `${x}px`);
    ref.current.style.setProperty('--mouse-y', `${y}px`);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Blur effect when scrolling out
      gsap.to(sectionRef.current, {
        filter: "blur(8px)",
        opacity: 0.6,
        scale: 0.98,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center top",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const Card = ({ title, description, points }) => {
    const cardRef = useRef(null);

    return (
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => handleMouseMove(e, cardRef)}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="group/card relative flex flex-col justify-between p-8 md:p-10 rounded-2xl border border-white/10 bg-[#0a0a0a]/50 hover:bg-[#0c0c0c]/80 hover:border-white/20 transition-all duration-500 overflow-hidden cursor-default w-full"
        style={{
          boxShadow: '0 0 40px rgba(0, 0, 0, 0.5) inset',
        }}
      >
        {/* Glow effect background */}
        <div 
          className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255, 255, 255, 0.04), transparent 40%)'
          }}
        />
        
        <div className="relative z-10">
          {/* Header */}
          <div className="mb-6">
            <h3 className="text-xl md:text-2xl font-light text-white tracking-wide leading-tight group-hover/card:text-gray-100 transition-colors">
              {title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-gray-400 group-hover/card:text-gray-300 transition-colors duration-300 leading-relaxed font-light text-sm md:text-base mb-8 border-l-2 border-white/10 pl-4 group-hover/card:border-white/30">
            {description}
          </p>

          {/* List items */}
          <ul className="flex flex-col gap-4">
            {points.map((point, idx) => {
              const parts = point.split(/ — | - /);
              return (
                <li key={idx} className="flex items-start gap-3 text-gray-400 group-hover/card:text-gray-300 transition-colors duration-300">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/30 group-hover/card:bg-white/80 transition-colors shrink-0" />
                  <span className="text-sm md:text-base leading-relaxed">
                    {parts.length > 1 ? (
                      <>
                        <strong className="text-white font-normal">{parts[0]}</strong>
                        <span className="text-gray-500 mx-1">—</span>
                        <span className="text-gray-400">{parts[1]}</span>
                      </>
                    ) : (
                      point
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative min-h-screen w-full bg-[#050505] py-20 px-6 md:px-12 flex flex-col justify-center overflow-hidden will-change-transform"
    >
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-light text-white mb-4 tracking-tight">Services</h2>
          <p className="text-gray-500 text-sm uppercase tracking-widest font-medium">WHAT WE BUILD • SOLUTIONS THAT WORK</p>
          <div className="w-full h-[1px] bg-white/10 mt-6"></div>
        </div>

        {/* Cards Container */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch mb-12">
          <Card 
            title="AI Website & Webflow Development" 
            description="Custom, high-performance websites built with Next.js, Webflow, and Supabase, engineered from the ground up to think, respond, and convert — not just look good."
            points={webDevPoints}
          />
          <Card 
            title="AI Automation & Workflow Services" 
            description="End-to-end automation systems that connect your website, CRM, and communication tools — so leads get handled the moment they arrive, not hours later."
            points={automationPoints}
          />
        </div>

        {/* Flagship Division Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 md:p-8 rounded-2xl border border-white/15 bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400 block mb-1">
                FLAGSHIP DIVISION ANNOUNCEMENT
              </span>
              <h3 className="text-xl md:text-2xl font-light text-white">
                AI Call Center Automation & Operations Layer
              </h3>
              <p className="text-xs md:text-sm text-gray-400 font-light mt-1">
                "We don't automate a phone call. We automate the operation behind the call."
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              document.getElementById('ai-call-center')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors shrink-0"
          >
            Explore AI Division →
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
