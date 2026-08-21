import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMap, FiCpu, FiUploadCloud, FiArrowRight } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AICustomAutomation = ({ onOpenCustomRequest }) => {
  const steps = [
    {
      num: "01",
      title: "Map",
      icon: FiMap,
      headline: "Understand Your Existing Process",
      desc: "We audit your manual workflows, call logs, data bottlenecks, and staff time allocations to map every decision node and handoff point."
    },
    {
      num: "02",
      title: "Automate",
      icon: FiCpu,
      headline: "Design the AI & Workflow System",
      desc: "We engineer customized voice pipelines, deterministic business logic, safe fallbacks, API connectors, and context-aware escalation triggers."
    },
    {
      num: "03",
      title: "Deploy",
      icon: FiUploadCloud,
      headline: "Connect & Continuously Improve",
      desc: "We integrate directly into your existing business systems with zero operational disruption, monitoring outcomes and optimizing latency."
    }
  ];

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#060606] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6"
          >
            CUSTOM WORKFLOW CONSULTING
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            Have a Process That <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              Shouldn't Require a Person?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Tell us what your team does manually. We'll map the process, identify where AI can make decisions, automate the repetitive work, and design the human handoff.
          </motion.p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-8 rounded-2xl border border-white/10 bg-[#090909]/70 hover:bg-[#0d0d0d] hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-light text-white/30 font-mono">
                      {step.num}
                    </span>
                    <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] text-gray-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-2">
                    STEP {step.num} — {step.title.toUpperCase()}
                  </span>

                  <h3 className="text-xl font-medium text-white mb-3">
                    {step.headline}
                  </h3>

                  <p className="text-gray-400 text-sm font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-gray-600">PHASE 0{idx + 1}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <MagnetButton
            onClick={onOpenCustomRequest}
            className="group relative flex items-center justify-center px-8 py-4 rounded-full border border-white/20 text-white font-medium text-sm uppercase tracking-widest hover:border-white hover:bg-white hover:text-black transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Request a Custom Automation
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </span>
          </MagnetButton>
        </div>

      </div>
    </section>
  );
};

export default AICustomAutomation;
