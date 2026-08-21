import React from 'react';
import { motion } from 'framer-motion';
import { FiXCircle, FiCheckCircle, FiArrowRight, FiPhoneOff, FiZap } from 'react-icons/fi';

const AIDifferentiation = () => {
  const traditionalSteps = [
    { label: "Call", desc: "Customer dials phone number" },
    { label: "Answer", desc: "Generic automated greeting or passive reception" },
    { label: "Take Message", desc: "Records audio or transcribes raw voicemail" },
    { label: "Human Handles It", desc: "Staff manually listens, deciphers, and inputs data" },
  ];

  const aiCallCenterSteps = [
    { num: "01", label: "Call", desc: "Inbound or automated outbound trigger", highlight: "Instant Pickup" },
    { num: "02", label: "Identify", desc: "Matches caller ID, tenant ID, or lead history", highlight: "Context Loaded" },
    { num: "03", label: "Understand", desc: "Extracts true intent, urgency, and specific entities", highlight: "Natural Voice" },
    { num: "04", label: "Qualify", desc: "Validates business rules, budget, and authorization", highlight: "Logic Engine" },
    { num: "05", label: "Take Action", desc: "Schedules tours, issues work orders, confirms appointments", highlight: "Zero Delay" },
    { num: "06", label: "Update Systems", desc: "Real-time sync to CRM, PMS, ERP, and databases", highlight: "Clean Data" },
    { num: "07", label: "Follow Up", desc: "Dispatches SMS, calendar invites, and email receipts", highlight: "Multi-channel" },
    { num: "08", label: "Escalate", desc: "Live warm transfer to staff with full context summary", highlight: "Human-in-Loop" },
  ];

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden border-t border-white/5">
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
            SYSTEM ARCHITECTURE DIFFERENTIATION
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            This Isn't an AI Receptionist. <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              It's an AI Call Center.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            An AI receptionist merely answers the phone. An AI call center understands the reason for the call, accesses authorized systems, takes direct operational action, updates records, sends multi-channel follow-ups, and bridges human expertise only when judgment is required.
          </motion.p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Traditional Answering Service (Subdued / Red flag styling) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#090909]/60 p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                    <FiPhoneOff className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white text-lg font-medium">Traditional Answering</h3>
                    <p className="text-gray-500 text-xs font-mono">Legacy Message Relay</p>
                  </div>
                </div>
                <FiXCircle className="text-gray-600 w-5 h-5" />
              </div>

              {/* Steps List */}
              <div className="space-y-4">
                {traditionalSteps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-300">{step.label}</span>
                        <span className="text-[10px] font-mono text-gray-600">STEP 0{idx + 1}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-light">{step.desc}</p>
                    </div>
                    {idx < traditionalSteps.length - 1 && (
                      <div className="w-[1px] h-3 bg-white/10 mx-auto my-1" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom takeaway */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-xs text-gray-500 leading-relaxed font-mono">
                RESULT: Creates a bottleneck. Staff still must spend 100% of their time calling back and manually doing data entry.
              </p>
            </div>
          </motion.div>

          {/* AI Call Center (Dominant / Glowing / Enterprise Blue-Emerald styling) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 rounded-2xl border border-white/20 bg-gradient-to-b from-[#0e0e0e] to-[#070707] p-8 md:p-10 relative overflow-hidden shadow-[0_0_60px_rgba(255,255,255,0.03)]"
          >
            {/* Top Glow Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/[0.04] rounded-full blur-[100px] pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 mb-8 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <FiZap className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-white text-xl font-semibold">AI Call Center Operations</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                      FLAGSHIP SYSTEM
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs font-mono">Autonomous End-to-End Execution</p>
                </div>
              </div>
              <FiCheckCircle className="text-emerald-400 w-6 h-6 hidden sm:block" />
            </div>

            {/* 8-Step Grid Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
              {aiCallCenterSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05] transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-gray-500 group-hover:text-emerald-400 transition-colors">
                        {step.num}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 px-1.5 py-0.5 rounded bg-white/5">
                        {step.highlight}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-white mb-1.5 group-hover:translate-x-0.5 transition-transform">
                      {step.label}
                    </h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom takeaway */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <p className="text-xs md:text-sm text-gray-300 font-light">
                <strong className="text-white font-medium">Outcome:</strong> Over 70% of routine inquiries and operational requests are completed instantly with zero staff intervention.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 shrink-0">
                <span>Autonomous Operation Active</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AIDifferentiation;
