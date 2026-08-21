import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPhoneCall, FiCpu, FiGitBranch, FiCheckCircle, FiArrowDown, FiActivity, FiShield, FiHeadphones } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AICallCenterHero = ({ onOpenConsultation, onExploreClick }) => {
  const [activeCallStep, setActiveCallStep] = useState(0);

  // Simulated live event cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCallStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const liveSimulationSteps = [
    {
      badge: "01 • INCOMING VOICE",
      title: "Inbound Call #8492",
      desc: "Prospect inquiring on commercial lease & multi-unit tour availability.",
      status: "Analyzing Intent & Voice ID",
      icon: FiPhoneCall,
      accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      dot: "bg-emerald-400 animate-ping"
    },
    {
      badge: "02 • AI COGNITIVE LAYER",
      title: "Context & Record Match",
      desc: "Verified CRM contact, qualified budget ($12k/mo), verified showing availability.",
      status: "Selecting Workflow Rules",
      icon: FiCpu,
      accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
      dot: "bg-blue-400"
    },
    {
      badge: "03 • PARALLEL EXECUTION",
      title: "Automated Operation",
      desc: "Showing booked for Tuesday 2:30 PM. Calendar sync & gate access credentials dispatched.",
      status: "CRM Updated & Calendar Locked",
      icon: FiGitBranch,
      accent: "text-purple-400 border-purple-500/30 bg-purple-500/10",
      dot: "bg-purple-400"
    },
    {
      badge: "04 • NOTIFICATION & HANDOFF",
      title: "Completed Operation",
      desc: "Confirmation SMS sent with calendar invite. Context brief assigned to leasing director.",
      status: "Resolved in 42s • Zero Manual Work",
      icon: FiCheckCircle,
      accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      dot: "bg-emerald-400"
    }
  ];

  return (
    <div id="ai-call-center" className="relative w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden border-t border-white/10 bg-[#050505]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[300px] bg-purple-600/[0.02] rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Top Division Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] text-gray-400 font-medium font-mono">
              ENTERPRISE AI DIVISION • FLAGSHIP SERVICE
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <div className="text-center max-w-5xl mx-auto mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-light text-white tracking-tight leading-[1.1]"
          >
            Your Call Center Doesn't Need More People. <br />
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              It Needs an AI Operations Layer.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-base md:text-xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto"
          >
            AI Call Center Automation connects voice, workflows, customer data, scheduling, CRM, and human escalation into one intelligent operating layer — giving your team 24/7 coverage without forcing you to scale headcount at the same rate as your business.
          </motion.p>
        </div>

        {/* Central Core Philosophy Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-14 max-w-2xl mx-auto"
        >
          <div className="relative p-5 rounded-xl border border-white/15 bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent backdrop-blur-md text-center">
            <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-mono block mb-1">
              THE CORE POSITIONING
            </span>
            <p className="text-lg md:text-xl font-medium text-white tracking-wide italic">
              "We don't automate a phone call. We automate the operation behind the call."
            </p>
          </div>
        </motion.div>

        {/* CTA Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-20"
        >
          <MagnetButton
            onClick={onOpenConsultation}
            className="group relative flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Book an AI Automation Consultation
            </span>
          </MagnetButton>

          <MagnetButton
            onClick={onExploreClick}
            className="group relative flex items-center justify-center px-8 py-4 rounded-full border border-white/20 text-white font-medium text-sm uppercase tracking-widest hover:border-white hover:bg-white/5 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore AI Call Center
              <FiArrowDown className="group-hover:translate-y-1 transition-transform" />
            </span>
          </MagnetButton>
        </motion.div>

        {/* Live System Operational Stream Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="w-full rounded-2xl border border-white/10 bg-[#0a0a0a]/90 backdrop-blur-xl p-6 md:p-10 relative overflow-hidden"
          style={{
            boxShadow: '0 20px 80px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 255, 255, 0.02) inset'
          }}
        >
          {/* Top Stream Status Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white">
                <FiActivity className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white text-base font-medium tracking-wide">Live Operations Stream</h4>
                <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">
                  Real-time cognitive call orchestration
                </p>
              </div>
            </div>

            {/* Simulated Live Audio Waveform */}
            <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-black/40">
              <span className="text-xs font-mono text-gray-400">AUDIO PIPELINE</span>
              <div className="flex items-center gap-1 h-5">
                {[12, 28, 16, 32, 20, 36, 18, 30, 24, 14, 28, 18].map((h, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      height: [h * 0.4, h, h * 0.3],
                      opacity: [0.4, 1, 0.4]
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: idx * 0.08,
                      ease: "easeInOut"
                    }}
                    className="w-1 bg-white/70 rounded-full"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-medium px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                ACTIVE
              </span>
            </div>
          </div>

          {/* 4 Interactive System Stage Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {liveSimulationSteps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeCallStep === idx;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveCallStep(idx)}
                  className={`relative p-5 rounded-xl border transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'border-white/40 bg-white/[0.04] shadow-[0_0_30px_rgba(255,255,255,0.05)]'
                      : 'border-white/5 bg-white/[0.01] hover:border-white/20 hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Active Indicator Pulse Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeBar"
                      className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-400 via-white to-purple-400 rounded-t-xl"
                    />
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">
                      {step.badge}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-gray-700'}`} />
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg border ${step.accent}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h5 className="text-white text-sm font-medium tracking-wide">{step.title}</h5>
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed font-light mb-4">
                    {step.desc}
                  </p>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-gray-400">
                      {step.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footnote reassurance */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5 text-xs text-gray-500 font-mono">
            <div className="flex items-center gap-2">
              <FiShield className="w-4 h-4 text-emerald-400" />
              <span>SOC2 & HIPAA Compliant Architecture Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <FiHeadphones className="w-4 h-4 text-blue-400" />
              <span>Instant Human Escalation with Full Attached Context</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default AICallCenterHero;
