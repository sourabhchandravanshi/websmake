import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Experience Data with HTML formatting for highlights
const experienceData = [
  {
    id: 1,
    title: "AI & API Integrations / Open Source",
    year: "2025–Present",
    role: "Contributor",
    description: "Integrated <span class='text-white font-medium'>AI models and third-party APIs</span> (Claude, Stripe, Twilio) into client automation systems, while contributing to AI-focused and web development <span class='text-white font-medium'>open-source projects</span>.",
    image: null
  },
  {
    id: 2,
    title: "AI Chatbot & Lead Capture Systems",
    year: "2025–2026",
    role: "AI Developer",
    description: "Designed and deployed <span class='text-white font-medium'>AI-powered chat assistants</span> embedded directly into client websites, enabling <span class='text-white font-medium'>24/7 lead qualification</span>, <span class='text-white font-medium'>instant response times</span>, and a major cut in manual follow-up workload.",
    image: null
  },
  {
    id: 3,
    title: "AI Automation Workflows (n8n)",
    year: "2024–2026",
    role: "Automation Developer",
    description: "Built <span class='text-white font-medium'>n8n-based automation systems</span> connecting the <span class='text-white font-medium'>Claude API, Supabase, Twilio, and Slack</span> — automating lead follow-ups, SMS escalation, and CRM syncing to cut manual work for client businesses.",
    image: null
  },
  {
    id: 4,
    title: "Websmake — AI-Powered Web Development Agency",
    year: "2024–Present",
    role: "Founder & Lead Developer",
    description: "Founded Websmake, an agency building <span class='text-white font-medium'>AI-integrated websites</span> on <span class='text-white font-medium'>Next.js and Supabase</span>, combining modern design with <span class='text-white font-medium'>intelligent lead-capture systems</span> for small and mid-sized businesses.",
    image: null
  },
  {
    id: 5,
    title: "Modern Web Stack Transition (Next.js)",
    year: "2023–2024",
    role: "Web Developer",
    description: "Shifted from traditional CMS platforms to a <span class='text-white font-medium'>custom-coded Next.js stack</span>, building <span class='text-white font-medium'>faster, more scalable sites</span> while continuing to support WordPress and Webflow clients who needed CMS flexibility.",
    image: null
  },
  {
    id: 6,
    title: "Custom Website Development for Clients",
    year: "2021–2023",
    role: "Web Developer",
    description: "Delivered <span class='text-white font-medium'>end-to-end website builds</span> across WordPress and Webflow, from <span class='text-white font-medium'>design-to-code conversion</span> to e-commerce integration, across multiple industries with a focus on <span class='text-white font-medium'>clean UI and mobile performance</span>.",
    image: null
  },
  {
    id: 7,
    title: "WordPress & Webflow Web Development",
    year: "2020–2022",
    role: "Freelance Web Developer",
    description: "Started freelancing building responsive <span class='text-white font-medium'>WordPress and Webflow websites</span> for small businesses — <span class='text-white font-medium'>custom themes</span>, <span class='text-white font-medium'>on-page SEO</span>, and fast-turnaround sites for local service providers.",
    image: null
  }
];

const ExperienceSection = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Blur effect when scrolling out to Contact
      // Starts only when 50% of the section has scrolled past the top
      gsap.to(sectionRef.current, {
        filter: "blur(8px)",
        opacity: 0.6,
        scale: 0.98,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center top", // Starts when center of section hits top of viewport (50% scrolled out)
          end: "bottom top",
          scrub: true
        }
      });

      gsap.from(".experience-item", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 90%",
          toggleActions: "play none none reverse"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative min-h-screen w-full bg-[#050505] py-20 px-6 md:px-12 overflow-hidden will-change-transform"
      onMouseMove={handleMouseMove}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Title */}
        <h2 className="text-4xl md:text-6xl font-light text-white mb-12 tracking-tight">Experience</h2>

        {/* Company Header */}
        <div className="mb-8 pl-4 md:pl-12">
          <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">Webs Make Inc</h3>
            <span className="text-gray-500 text-sm uppercase tracking-widest font-medium">2026 - Present • Remote</span>
          </div>
          <div className="w-full h-[1px] bg-white/10"></div>
        </div>

        {/* Experience List */}
        <div className="flex flex-col pl-8 md:pl-20">
          {experienceData.map((item) => (
            <div
              key={item.id}
              className="experience-item group relative border-b border-white/5 py-6 transition-colors duration-300 hover:bg-white/[0.01] rounded-lg px-4"
              onMouseEnter={() => item.image && setActiveItem(item)}
              onMouseLeave={() => setActiveItem(null)}
            >
              <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                {/* Title, Role & Year */}
                <div className="md:col-span-4 flex flex-col">
                  <h3 className="text-lg font-medium text-white group-hover:text-gray-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mt-1 text-xs uppercase tracking-wider font-semibold">
                    {item.role}
                  </p>
                  <span className="text-sm font-mono text-gray-500 mt-1">({item.year})</span>
                </div>

                {/* Description */}
                <div className="md:col-span-8">
                  <p
                    className="text-gray-400 leading-relaxed text-base font-light group-hover:text-gray-300 transition-colors duration-300"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Image Reveal */}
      <AnimatePresence>
        {activeItem && activeItem.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: cursorPos.x + 20,
              y: cursorPos.y - (activeItem.isPortrait ? 200 : 120) // Adjust Y offset for taller images
            }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className={`fixed top-0 left-0 rounded-lg overflow-hidden z-50 pointer-events-none shadow-2xl shadow-black/50 hidden md:block border border-white/10 bg-[#0a0a0a] ${activeItem.isPortrait
              ? 'w-[240px] h-[380px]' // Portrait Dimensions
              : 'w-[360px] h-[220px]' // Landscape Dimensions
              }`}
          >
            <img
              src={activeItem.image}
              alt="Project Preview"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ExperienceSection;