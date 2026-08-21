import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMic, 
  FiTarget, 
  FiCalendar, 
  FiTool, 
  FiHelpCircle, 
  FiDatabase, 
  FiMessageSquare, 
  FiUserCheck, 
  FiBarChart2, 
  FiArrowRight, 
  FiCpu 
} from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AIWhatWeAutomate = ({ onOpenProposal }) => {
  const callCenterModules = [
    {
      title: "AI Voice",
      description: "24/7 inbound and outbound natural voice workflows with sub-second cognitive response times.",
      icon: FiMic,
      tag: "VOICE INFRASTRUCTURE"
    },
    {
      title: "Lead Qualification",
      description: "Turn unstructured conversations into structured, validated sales opportunities with budget and timeline scoring.",
      icon: FiTarget,
      tag: "PIPELINE VELOCITY"
    },
    {
      title: "Appointment Scheduling",
      description: "Book, reschedule, confirm, send reminders, and adjust calendar buffer rules automatically without phone tag.",
      icon: FiCalendar,
      tag: "CALENDAR SYNC"
    },
    {
      title: "Maintenance Operations",
      description: "Collect, classify, prioritize emergency tiers, dispatch approved vendors, and track status through to resolution.",
      icon: FiTool,
      tag: "DISPATCH LOGIC"
    },
    {
      title: "Customer Support",
      description: "Automate repetitive questions, policy lookups, account status inquiries, and routine tier-1 requests.",
      icon: FiHelpCircle,
      tag: "24/7 COVERAGE"
    },
    {
      title: "CRM Automation",
      description: "Turn every conversation into structured client records, updated properties, notes, and queued follow-up tasks.",
      icon: FiDatabase,
      tag: "CLEAN SYSTEM SYNC"
    },
    {
      title: "SMS & Email Continuation",
      description: "Automatically continue conversations across SMS, calendar links, and email confirmations immediately post-call.",
      icon: FiMessageSquare,
      tag: "MULTI-CHANNEL"
    },
    {
      title: "Human Escalation",
      description: "Transfer high-stakes or sensitive conversations to the exact right team member with full transcript context attached.",
      icon: FiUserCheck,
      tag: "WARM HANDOFF"
    },
    {
      title: "Reporting & Intelligence",
      description: "Understand call volume distributions, sentiment trends, common operational friction points, and automation efficiency.",
      icon: FiBarChart2,
      tag: "BUSINESS INTEL"
    }
  ];

  const extendedCategories = [
    "AI Sales Automation",
    "AI Lead Generation",
    "AI Customer Support",
    "AI Appointment Automation",
    "AI CRM Automation",
    "AI Email Automation",
    "AI Document Processing",
    "AI Data Extraction",
    "AI Research Automation",
    "AI Reporting & Dashboards",
    "AI Internal Operations",
    "AI Workflow Orchestration",
    "Custom AI Agents",
    "Enterprise n8n Systems"
  ];

  const handleMouseMove = (e, ref) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty('--mouse-x', `${x}px`);
    ref.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const ServiceCard = ({ item, index }) => {
    const cardRef = useRef(null);
    const Icon = item.icon;

    return (
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => handleMouseMove(e, cardRef)}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        className="group/card relative flex flex-col justify-between p-7 rounded-2xl border border-white/10 bg-[#090909]/60 hover:bg-[#0d0d0d] hover:border-white/20 transition-all duration-300 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(350px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255, 255, 255, 0.04), transparent 40%)'
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="p-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-gray-300 group-hover/card:text-white group-hover/card:border-white/30 transition-colors">
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono tracking-wider text-gray-500 uppercase px-2 py-0.5 rounded bg-white/[0.02] border border-white/5">
              {item.tag}
            </span>
          </div>

          <h3 className="text-xl font-light text-white mb-2 tracking-wide group-hover/card:text-gray-100 transition-colors">
            {item.title}
          </h3>

          <p className="text-gray-400 group-hover/card:text-gray-300 text-xs md:text-sm font-light leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-[11px] font-mono text-gray-600">MOD-0{index + 1}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover/card:bg-emerald-400 transition-colors" />
        </div>
      </motion.div>
    );
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section 6: What We Automate */}
        <div className="mb-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6"
            >
              MODULAR CAPABILITIES
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
            >
              What We Can Automate
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
            >
              Engineered as specialized modular micro-services that work in harmony with your current software stack and team workflows.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {callCenterModules.map((item, idx) => (
              <ServiceCard key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Section 7: Beyond Call Centers */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0a0a0a] to-[#040404] p-8 md:p-14 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center">
            
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6">
              EXTENDED AUTOMATION PRACTICE
            </div>

            <h3 className="text-3xl md:text-5xl font-light text-white mb-6 tracking-tight">
              Call Center Automation Is Just the Beginning.
            </h3>

            <p className="text-gray-400 font-light text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              We design custom AI automation systems around the way your business actually operates — from back-office document processing to intelligent multi-agent sales engines.
            </p>

            {/* Category Badges Grid */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {extendedCategories.map((cat, i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] text-xs md:text-sm font-mono text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default"
                >
                  {cat}
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <MagnetButton
                onClick={onOpenProposal}
                className="group relative flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Build My Custom AI System
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </MagnetButton>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AIWhatWeAutomate;
