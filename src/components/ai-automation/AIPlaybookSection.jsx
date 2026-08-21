import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiLock, FiCheck, FiLayers, FiCode, FiCpu, FiEye, FiArrowRight, FiShield } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AIPlaybookSection = ({ onOpenCheckout, onOpenPreview }) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const playbookPillars = [
    {
      title: "What is AI?",
      desc: "Master the foundational models, tokenomics, latency optimization, and reasoning engines without unnecessary mathematical complexity.",
      icon: FiCpu
    },
    {
      title: "What is Automation?",
      desc: "Understand how triggers, webhooks, deterministic nodes, state machines, and autonomous agents orchestrate together seamlessly.",
      icon: FiLayers
    },
    {
      title: "300+ Automation Ideas",
      desc: "Hundreds of field-tested automation blueprints across sales, customer success, property operations, marketing, finance, and legal.",
      icon: FiBookOpen
    },
    {
      title: "Build the Systems",
      desc: "Step-by-step production architectures built on n8n, Supabase, Twilio, OpenAI, Claude, Stripe, and modern web frameworks.",
      icon: FiCode
    },
    {
      title: "Tools & Architecture",
      desc: "Definitive evaluation matrix for voice pipelines, vector databases, CRM bi-directional sync, queue management, and monitoring.",
      icon: FiLayers
    },
    {
      title: "Business Opportunities",
      desc: "Frameworks to package custom automations into high-margin enterprise services, recurring retainer systems, or internal assets.",
      icon: FiCheck
    }
  ];

  const teaserCards = [
    { title: "AI Lead Qualification System", category: "SALES OPERATIONS", access: "Preview Sample Available", blurred: false, desc: "Autonomous multi-criteria scoring & instant CRM sync." },
    { title: "AI Voice Maintenance Intake", category: "PROPERTY OPS", access: "Locked Blueprint", blurred: true, desc: "Emergency tier routing + automated vendor SMS cascade." },
    { title: "AI Sales Follow-Up Engine", category: "REVENUE PIPELINE", access: "Locked Blueprint", blurred: true, desc: "Cognitive multi-touch outreach with personalized value hooks." },
    { title: "AI Document & Invoice Processing", category: "FINANCE & ADMIN", access: "Locked Blueprint", blurred: true, desc: "PDF entity extraction, validation, and ERP ledger posting." },
    { title: "Autonomous Appointment Setter", category: "SCHEDULING", access: "Locked Blueprint", blurred: true, desc: "Dynamic calendar conflict resolution & reminder sequences." },
    { title: "AI Deep Research & Intel Agent", category: "STRATEGY & OPS", access: "Locked Blueprint", blurred: true, desc: "Multi-source competitor analysis & automated brief generation." },
  ];

  return (
    <section id="playbook" className="relative w-full py-24 md:py-36 px-6 md:px-12 bg-[#040404] overflow-hidden border-t border-white/10">
      
      {/* Background illumination */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-amber-500/[0.015] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[300px] bg-blue-500/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-xs font-mono uppercase tracking-widest text-amber-300 mb-6"
          >
            FLAGSHIP KNOWLEDGE PRODUCT • $1,500
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-light text-white tracking-tight leading-tight"
          >
            The AI Automation Playbook
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-xl md:text-2xl text-gray-300 font-light tracking-wide max-w-3xl mx-auto"
          >
            <strong className="text-white font-normal">300+ AI AUTOMATIONS</strong> — A Complete Blueprint for the AI-Powered Business.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 text-sm md:text-base text-gray-400 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Explore 300+ practical AI automation concepts across sales, marketing, operations, customer support, finance, research, administration, and modern software orchestration.
          </motion.p>
        </div>

        {/* 3D Digital Book & High-Ticket Pricing Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* 3D Product Visual Representation */}
          <div className="lg:col-span-6 flex justify-center perspective-1000">
            <motion.div
              initial={{ rotateY: -15, rotateX: 5 }}
              whileHover={{ rotateY: -5, rotateX: 0, scale: 1.02 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-[300px] sm:w-[360px] md:w-[400px] aspect-[1/1.35] rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#1c1c1c] via-[#111111] to-[#080808] border-y border-r border-white/20 p-8 sm:p-10 flex flex-col justify-between shadow-[25px_30px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(255,255,255,0.05)] relative overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
                boxShadow: '-12px 0 25px rgba(0,0,0,0.8), 20px 20px 60px rgba(0,0,0,0.9), inset 2px 0 5px rgba(255,255,255,0.2)'
              }}
            >
              {/* Spine Accent Shadow */}
              <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/80 to-transparent border-r border-white/10" />

              {/* Gold / Metallic Subtle Accent Ribbon */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Book Cover Header */}
              <div className="relative z-10 pl-2">
                <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-gray-400 uppercase">
                    WEBSMAKE PUBLISHING
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 font-medium px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                    EDITION 2026
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-tight leading-none mb-3">
                  THE AI AUTOMATION <br />
                  <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-amber-300">
                    PLAYBOOK
                  </span>
                </h3>

                <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mt-2">
                  300+ Operational Systems
                </p>
              </div>

              {/* Book Cover Center Emblem */}
              <div className="relative z-10 my-4 pl-2">
                <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                  <span className="text-[11px] font-mono text-gray-300 block text-center">
                    From Idea → Workflow → AI → Deployment
                  </span>
                </div>
              </div>

              {/* Book Cover Footer */}
              <div className="relative z-10 pl-2 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-gray-500 block uppercase">ARCHITECTURE SPEC</span>
                  <span className="text-xs font-mono text-gray-300">n8n • Claude • APIs</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-gray-500 block uppercase">VALUED AT</span>
                  <span className="text-sm font-mono font-medium text-white">$1,500</span>
                </div>
              </div>

            </motion.div>
          </div>

          {/* Pricing & Acquisition Offer Box */}
          <div className="lg:col-span-6 p-8 md:p-12 rounded-3xl border border-white/15 bg-[#090909]/90 backdrop-blur-xl relative overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.8)]">
            
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-1">
                  ENTERPRISE KNOWLEDGE ASSET
                </span>
                <h3 className="text-3xl font-light text-white">Lifetime Access License</h3>
              </div>
              <div className="text-right">
                <span className="text-4xl md:text-5xl font-mono font-medium text-white">$1,500</span>
                <span className="text-xs font-mono text-gray-500 block">One-time investment</span>
              </div>
            </div>

            {/* Inclusions */}
            <div className="space-y-3.5 mb-8">
              {[
                "Lifetime access to all 300+ production automation blueprints",
                "Full workflow JSON architectures for n8n, Make, and webhook relays",
                "Tool recommendations, evaluation frameworks & database schemas",
                "Complete AI Voice call center prompt stacks & guardrails",
                "Step-by-step implementation & API integration guides",
                "Continuous updates as new models & tools emerge in 2026"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <FiCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm text-gray-300 font-light">{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-white/10">
              <MagnetButton
                onClick={onOpenCheckout}
                className="w-full sm:w-auto flex-1 group relative flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Buy the Playbook — $1,500
                </span>
              </MagnetButton>

              <button
                onClick={onOpenPreview}
                className="w-full sm:w-auto px-6 py-4 rounded-full border border-white/20 text-gray-300 hover:text-white hover:border-white/40 text-xs font-mono uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <FiEye className="w-4 h-4" />
                <span>See What's Inside</span>
              </button>
            </div>

          </div>

        </div>

        {/* 6 Core Knowledge Pillars */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
              CURRICULUM ARCHITECTURE
            </span>
            <h3 className="text-2xl md:text-3xl font-light text-white mt-2">
              Everything Inside the System
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playbookPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-7 rounded-2xl border border-white/10 bg-[#090909]/60 hover:bg-[#0d0d0d] hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-white">
                        <Icon className="w-5 h-5 text-gray-300" />
                      </div>
                      <span className="text-[10px] font-mono text-gray-600">SECTION 0{idx + 1}</span>
                    </div>
                    <h4 className="text-lg font-medium text-white mb-2">{pillar.title}</h4>
                    <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Teaser — Locked Blueprint Cards */}
        <div className="rounded-3xl border border-white/10 bg-[#080808]/80 p-8 md:p-12 relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-2">
              INTERACTIVE BLUEPRINT PREVIEW
            </span>
            <h3 className="text-2xl md:text-4xl font-light text-white">
              Explore Sample Automation Blueprints
            </h3>
            <p className="text-xs md:text-sm text-gray-400 font-light mt-3">
              Click any card to inspect high-level specs. Full JSON node configurations and execution workflows are included with your license.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {teaserCards.map((card, i) => (
              <div
                key={i}
                onClick={onOpenPreview}
                className="group p-6 rounded-xl border border-white/10 bg-white/[0.01] hover:border-white/30 hover:bg-white/[0.03] transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                      {card.category}
                    </span>
                    {card.blurred ? (
                      <div className="flex items-center gap-1 text-[10px] font-mono text-amber-400/80 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                        <FiLock className="w-3 h-3" />
                        <span>LOCKED</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                        <FiEye className="w-3 h-3" />
                        <span>PREVIEW</span>
                      </div>
                    )}
                  </div>

                  <h4 className="text-base font-medium text-white mb-2 group-hover:text-gray-200">
                    {card.title}
                  </h4>

                  <p className={`text-xs text-gray-400 font-light leading-relaxed ${card.blurred ? 'select-none filter blur-[2px]' : ''}`}>
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-500 group-hover:text-white transition-colors">
                  <span>Inspect Spec</span>
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={onOpenPreview}
              className="text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors underline underline-offset-8"
            >
              View Full Blueprint Index (300+ Systems) →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIPlaybookSection;
