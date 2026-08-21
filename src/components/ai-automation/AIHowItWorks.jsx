import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiSliders, FiPlay, FiShare2, FiUserCheck } from 'react-icons/fi';

const AIHowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Understand",
      icon: FiEye,
      description: "The AI understands who is calling, why they are calling, and what specific outcome they need through natural, real-time voice processing.",
      accent: "from-blue-500/20 to-transparent",
      highlight: "Intent & Entity Recognition"
    },
    {
      num: "02",
      title: "Decide",
      icon: FiSliders,
      description: "The system dynamically determines which operational workflow should be triggered based on conversation nuances and predefined business rules.",
      accent: "from-emerald-500/20 to-transparent",
      highlight: "Dynamic Rule Engine"
    },
    {
      num: "03",
      title: "Execute",
      icon: FiPlay,
      description: "The AI performs approved actions such as qualification, calendar scheduling, support ticket creation, routing, notifications, and follow-up.",
      accent: "from-purple-500/20 to-transparent",
      highlight: "Autonomous Task Action"
    },
    {
      num: "04",
      title: "Connect",
      icon: FiShare2,
      description: "The workflow connects natively with your existing business systems, databases, CRMs, PMS platforms, and communication channels via modern APIs.",
      accent: "from-cyan-500/20 to-transparent",
      highlight: "Bi-Directional API Sync"
    },
    {
      num: "05",
      title: "Escalate",
      icon: FiUserCheck,
      description: "When the situation requires human judgment or authorization, the AI transfers or alerts your team with full conversation context already attached.",
      accent: "from-amber-500/20 to-transparent",
      highlight: "Warm Human Handoff"
    }
  ];

  const handleMouseMove = (e, ref) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty('--mouse-x', `${x}px`);
    ref.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const Card = ({ step }) => {
    const cardRef = useRef(null);
    const Icon = step.icon;

    return (
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => handleMouseMove(e, cardRef)}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="group/card relative flex flex-col justify-between p-8 rounded-2xl border border-white/10 bg-[#0a0a0a]/60 hover:bg-[#0d0d0d] hover:border-white/25 transition-all duration-500 overflow-hidden"
        style={{
          boxShadow: '0 0 30px rgba(0, 0, 0, 0.5) inset'
        }}
      >
        {/* Glow spotlight */}
        <div
          className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(400px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255, 255, 255, 0.05), transparent 40%)'
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <span className="text-3xl font-light text-white/30 font-mono group-hover/card:text-white transition-colors">
              {step.num}
            </span>
            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] text-gray-300 group-hover/card:border-white/30 group-hover/card:text-white transition-colors">
              <Icon className="w-5 h-5" />
            </div>
          </div>

          <div className="mb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block mb-1">
              {step.highlight}
            </span>
            <h3 className="text-2xl font-light text-white tracking-wide">
              {step.title}
            </h3>
          </div>

          <p className="text-gray-400 group-hover/card:text-gray-300 transition-colors text-sm md:text-base font-light leading-relaxed">
            {step.description}
          </p>
        </div>

        <div className="relative z-10 mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-[11px] font-mono text-gray-500">STAGE {step.num} / 05</span>
          <div className="w-2 h-2 rounded-full bg-white/20 group-hover/card:bg-emerald-400 transition-colors" />
        </div>
      </motion.div>
    );
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#050505] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-widest text-gray-400 mb-6"
          >
            END-TO-END EXECUTION CYCLE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            From Conversation <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              to Completed Action.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            A 5-stage cognitive operational architecture designed to transform unstructured human speech into structured, verified business outcomes.
          </motion.p>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-16">
          {steps.slice(0, 3).map((step, idx) => (
            <Card key={idx} step={step} />
          ))}
          <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.slice(3).map((step, idx) => (
              <Card key={idx + 3} step={step} />
            ))}
          </div>
        </div>

        {/* Central Closing Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] text-center max-w-3xl mx-auto backdrop-blur-md"
        >
          <p className="text-lg md:text-xl font-light text-gray-200 leading-relaxed">
            <span className="text-white font-medium">"The AI handles the repetitive work.</span>{" "}
            <span className="text-gray-400">Your team handles what actually requires people."</span>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default AIHowItWorks;
