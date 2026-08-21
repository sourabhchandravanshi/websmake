import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiBookOpen, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AIFinalCTA = ({ onOpenConsultation, onScrollToPlaybook }) => {
  return (
    <section className="relative w-full py-28 md:py-40 px-6 md:px-12 bg-gradient-to-b from-[#050505] via-[#090909] to-[#0a0a0a] overflow-hidden border-t border-white/10">
      
      {/* Background glowing sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-white/[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        
        {/* Sub-badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-xs font-mono uppercase tracking-[0.2em] text-gray-300 mb-8 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>TRANSFORM YOUR OPERATIONS</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.15] mb-8"
        >
          What Could Your Business <br />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            Stop Doing Manually?
          </span>
        </motion.h2>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Let's map the repetitive work inside your operation and identify where AI can take over. Turn conversations into completed business operations.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16"
        >
          <MagnetButton
            onClick={onOpenConsultation}
            className="group relative flex items-center justify-center px-9 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <FiCalendar className="w-4 h-4" />
              Book an AI Automation Consultation
            </span>
          </MagnetButton>

          <MagnetButton
            onClick={onScrollToPlaybook}
            className="group relative flex items-center justify-center px-9 py-4 rounded-full border border-white/20 text-white font-medium text-sm uppercase tracking-widest hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              <FiBookOpen className="w-4 h-4" />
              Explore the AI Automation Playbook
            </span>
          </MagnetButton>
        </motion.div>

        {/* Brand Summary Manifesto Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left"
        >
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block mb-1">
              OPERATIONAL PRINCIPLE 01
            </span>
            <p className="text-sm text-gray-300 font-light">
              "We don't sell AI tools. We design AI-powered business operations."
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400 block mb-1">
              OPERATIONAL PRINCIPLE 02
            </span>
            <p className="text-sm text-gray-300 font-light">
              "We don't just automate calls. We automate what happens because of the call."
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AIFinalCTA;
