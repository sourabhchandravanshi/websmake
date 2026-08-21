import React from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiLayers, FiShield, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

const AIPricingPositioning = ({ onOpenProposal }) => {
  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden border-t border-white/5">
      
      {/* Background soft ambient radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-white/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6"
          >
            MARKET POSITIONING & ARCHITECTURE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            Enterprise Automation <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              Isn't a $99 Subscription.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Large-scale AI call-center implementations involve voice infrastructure, workflow engineering, business-system integrations, custom logic, testing, deployment, monitoring, and ongoing optimization.
          </motion.p>
        </div>

        {/* Enterprise Comparison Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Market Quote Reference Box */}
          <div className="lg:col-span-6 p-8 rounded-2xl border border-white/10 bg-[#090909]/70 backdrop-blur-md">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-500 block mb-3">
              INDUSTRY BENCHMARK
            </span>
            <h3 className="text-2xl font-light text-white mb-4">
              Traditional Custom Agency Engagements
            </h3>
            <div className="p-4 rounded-xl border border-white/5 bg-black/40 mb-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-gray-400 font-light">Custom Implementation Quotes:</span>
                <span className="text-xl font-mono font-medium text-white">$60,000 – $80,000+</span>
              </div>
              <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-white/5">
                <span className="text-sm text-gray-400 font-light">Ongoing SLA & Optimization:</span>
                <span className="text-base font-mono text-gray-300">$1,500 – $2,500+/mo</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              * Comparable custom implementations are often quoted in the $60,000–$80,000+ range depending on backend complexity and custom enterprise integrations.
            </p>
          </div>

          {/* WebsMake Custom Tailored Approach */}
          <div className="lg:col-span-6 p-8 rounded-2xl border border-white/20 bg-gradient-to-b from-[#0f0f0f] to-[#070707] relative overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.02)]">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-3">
              THE WEBSMAKE ADVANTAGE
            </span>
            <h3 className="text-2xl font-semibold text-white mb-4">
              Tailored Architecture, Scaled to Your Exact Volume
            </h3>
            <ul className="space-y-3 mb-6 text-sm text-gray-300 font-light">
              <li className="flex items-center gap-3">
                <FiCheckCircle className="text-emerald-400 shrink-0 w-4 h-4" />
                <span>Zero bloated agency overhead or multi-month bureaucratic delays.</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheckCircle className="text-emerald-400 shrink-0 w-4 h-4" />
                <span>Engineered on modern cloud & micro-orchestration stacks (n8n, Supabase, Twilio).</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheckCircle className="text-emerald-400 shrink-0 w-4 h-4" />
                <span>Full system ownership with modular milestone delivery.</span>
              </li>
            </ul>
            <div className="p-3 rounded-lg border border-white/10 bg-white/[0.02] text-xs font-mono text-gray-400 text-center">
              PRICING SCOPED TRANSPARENTLY DURING ARCHITECTURE ASSESSMENT
            </div>
          </div>

        </div>

        {/* Central Question & Proposal CTA */}
        <div className="text-center max-w-2xl mx-auto p-8 rounded-3xl border border-white/10 bg-white/[0.01] backdrop-blur-md">
          <h3 className="text-2xl md:text-3xl font-light text-white mb-4">
            What Would Your Operation Be Worth Automating?
          </h3>
          <p className="text-sm text-gray-400 font-light mb-8">
            Every business operation has unique call flows, API dependencies, and volume peaks. Let's calculate what an AI operations layer would look like for you.
          </p>
          <div className="flex justify-center">
            <MagnetButton
              onClick={onOpenProposal}
              className="group relative flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Request a Custom Proposal
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
            </MagnetButton>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIPricingPositioning;
