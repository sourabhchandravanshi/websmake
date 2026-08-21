import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';

const AIAutomationFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Is this just an AI receptionist?",
      a: "No. The call center system is designed to connect conversations directly to business workflows, backend systems, database actions, calendar appointments, automated follow-up, and warm human escalation."
    },
    {
      q: "Can it work with our existing software?",
      a: "Where APIs or supported integrations are available, we design the system around your existing technology (such as HubSpot, AppFolio, Buildium, Supabase, Google Workspace, Slack, and Stripe) rather than forcing you to replace everything."
    },
    {
      q: "Can AI completely replace our staff?",
      a: "AI can automate significant amounts of repetitive communication and operational work, but we design human escalation into the system for situations requiring judgment, high-touch empathy, or executive authorization."
    },
    {
      q: "What happens when AI doesn't know the answer?",
      a: "It follows predefined deterministic escalation rules and transfers the conversation to the appropriate human team member with conversation context already attached, rather than improvising or hallucinating."
    },
    {
      q: "Do you only build call center automation?",
      a: "No. We build custom AI automation across sales pipelines, operations, marketing, customer support, document parsing, research intelligence, administration, and other mission-critical business functions."
    },
    {
      q: "How much does implementation cost?",
      a: "Every operation is different. We assess your call volume, existing workflows, system dependencies, complexity, and automation opportunities before providing a transparent, customized architecture proposal."
    },
    {
      q: "How much does the AI Automation Playbook cost?",
      a: "$1,500 for complete lifetime access, including all 300+ automation blueprints, architecture diagrams, tool matrix evaluations, and upcoming 2026 system updates."
    }
  ];

  return (
    <section id="faq" className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden border-t border-white/5">
      
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-white/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6"
          >
            QUESTIONS & ANSWERS
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-base text-gray-400 font-light max-w-xl mx-auto"
          >
            Everything you need to know about our AI Call Center operations and custom engineering services.
          </motion.p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-white/30 bg-white/[0.03] shadow-[0_0_30px_rgba(255,255,255,0.03)]'
                    : 'border-white/10 bg-[#090909]/60 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 md:p-7 flex items-center justify-between text-left gap-4"
                >
                  <span className="text-lg md:text-xl font-light text-white tracking-wide">
                    {faq.q}
                  </span>
                  <div className={`p-2 rounded-full border border-white/10 bg-white/[0.02] text-gray-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-white border-white/30' : ''}`}>
                    <FiChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 md:px-7 pb-6 md:pb-7 pt-0 border-t border-white/5"
                    >
                      <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed pt-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AIAutomationFAQ;
