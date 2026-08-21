import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiActivity, FiUsers, FiCalendar, FiTool, FiHeadphones, FiArrowRight } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AICapacityCalculator = ({ onOpenAssessment }) => {
  const [callVolume, setCallVolume] = useState(2500); // 500 to 20000
  const [callDuration, setCallDuration] = useState(4.5); // 2 to 10 mins
  const [automationRate, setAutomationRate] = useState(65); // 40% to 85%

  // Calculated estimates
  const totalCallHours = Math.round((callVolume * callDuration) / 60);
  const hoursAutomated = Math.round(totalCallHours * (automationRate / 100));
  const estimatedAfterHours = Math.round(callVolume * 0.35); // 35% estimated after hours
  const appointmentsOrTickets = Math.round((callVolume * 0.42)); // ~42% produce actionable bookings/tickets

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#060606] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6"
          >
            INTERACTIVE CAPACITY MODELLER
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            You're Not Buying AI. <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              You're Buying Capacity.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Adjust the sliders below to estimate the repetitive operational hours and capacity that could be unlocked across your team.
          </motion.p>
        </div>

        {/* Calculator Main Box */}
        <div className="rounded-3xl border border-white/15 bg-[#0a0a0a]/90 backdrop-blur-xl p-8 md:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.8)] mb-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Sliders */}
            <div className="lg:col-span-6 space-y-8">
              
              {/* Slider 1: Call Volume */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-white">Monthly Call Volume</label>
                  <span className="text-sm font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20">
                    {callVolume.toLocaleString()} calls / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="15000"
                  step="250"
                  value={callVolume}
                  onChange={(e) => setCallVolume(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[11px] font-mono text-gray-500 mt-1">
                  <span>500</span>
                  <span>7,500</span>
                  <span>15,000+</span>
                </div>
              </div>

              {/* Slider 2: Average Call Duration */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-white">Average Conversation Time</label>
                  <span className="text-sm font-mono text-blue-400 bg-blue-500/10 px-3 py-1 rounded-md border border-blue-500/20">
                    {callDuration} minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="0.5"
                  value={callDuration}
                  onChange={(e) => setCallDuration(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[11px] font-mono text-gray-500 mt-1">
                  <span>2 mins</span>
                  <span>6 mins</span>
                  <span>10 mins</span>
                </div>
              </div>

              {/* Slider 3: Target Routine Automation Rate */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-white">Estimated Routine Task Ratio</label>
                  <span className="text-sm font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-md border border-purple-500/20">
                    {automationRate}% routine
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="85"
                  step="5"
                  value={automationRate}
                  onChange={(e) => setAutomationRate(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[11px] font-mono text-gray-500 mt-1">
                  <span>40% (Conservative)</span>
                  <span>65% (Standard)</span>
                  <span>85% (High-Volume Routine)</span>
                </div>
              </div>

            </div>

            {/* Right Column: Calculated Capacity Output Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-6 rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <FiClock className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-wider">Repetitive Hours Saved</span>
                </div>
                <div className="text-3xl md:text-4xl font-light text-white font-mono my-2">
                  ~{hoursAutomated.toLocaleString()} <span className="text-lg text-gray-400 font-sans">hrs/mo</span>
                </div>
                <p className="text-xs text-gray-400 font-light">
                  Manual conversation and documentation time redirected to high-value work.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2 text-blue-400">
                  <FiActivity className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-wider">After-Hours Covered</span>
                </div>
                <div className="text-3xl md:text-4xl font-light text-white font-mono my-2">
                  ~{estimatedAfterHours.toLocaleString()} <span className="text-lg text-gray-400 font-sans">calls</span>
                </div>
                <p className="text-xs text-gray-400 font-light">
                  Zero prospects sent to dead voicemails during evenings & weekends.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2 text-purple-400">
                  <FiCalendar className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-wider">Actions Completed</span>
                </div>
                <div className="text-3xl md:text-4xl font-light text-white font-mono my-2">
                  ~{appointmentsOrTickets.toLocaleString()}
                </div>
                <p className="text-xs text-gray-400 font-light">
                  Direct bookings, work orders, qualifications, and system updates executed.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2 text-amber-400">
                  <FiHeadphones className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-wider">Warm Escalations</span>
                </div>
                <div className="text-3xl md:text-4xl font-light text-white font-mono my-2">
                  ~{(100 - automationRate)}%
                </div>
                <p className="text-xs text-gray-400 font-light">
                  Complex cases cleanly routed to your specialists with attached briefs.
                </p>
              </div>

            </div>

          </div>

          {/* Footnote reassurance */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500 font-light italic">
              * Note: These metrics represent operational modeling estimates. Your actual numbers and capacity multipliers are calculated during our custom automation assessment.
            </p>
            <MagnetButton
              onClick={onOpenAssessment}
              className="shrink-0 group relative flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-gray-200 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Calculate My Automation Opportunity
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
            </MagnetButton>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AICapacityCalculator;
