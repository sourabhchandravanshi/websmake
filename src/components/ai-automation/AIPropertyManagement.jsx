import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiTool, FiKey, FiHelpCircle, FiCheck, FiClock, FiShield, FiTrendingUp } from 'react-icons/fi';

const AIPropertyManagement = () => {
  const [activeTab, setActiveTab] = useState('maintenance');

  const flows = {
    maintenance: {
      category: "MAINTENANCE INTAKE & DISPATCH",
      title: "Emergency & Routine Work Orders",
      path: ["Tenant Calls", "Identify Unit & Lease", "Classify Issue & Urgency", "Generate Work Order", "Dispatch Approved Vendor", "SMS Tracking to Tenant"],
      system: "AppFolio, Buildium, RealPage, or Yardi",
      outcome: "Zero after-hours voicemail lag. Verified vendor work orders generated in under 60 seconds with tenant follow-up."
    },
    leasing: {
      category: "LEASING & SHOWING AUTOMATION",
      title: "Inbound Prospect Qualification",
      path: ["Prospect Inquires", "Verify Move-in Date & Budget", "Check Showing Calendar", "Qualify Pet/Income Rules", "Lock Tour Slot", "Send Instant Access Code"],
      system: "RentCafe, HubSpot, Google Calendar, Calendly",
      outcome: "Tours booked around the clock without leasing staff spending half their day playing phone tag."
    },
    support: {
      category: "RESIDENT & OWNER RELATIONS",
      title: "General Resident & HOA Support",
      path: ["Caller Asks Question", "Match Resident Account", "Retrieve Policy / Balance", "Provide Verified Answer", "Log CRM Note", "SMS Direct Confirmation"],
      system: "Custom Knowledge Base, QuickBooks, Supabase",
      outcome: "Routine package, parking, gate code, and HOA payment questions resolved immediately without staff interruption."
    }
  };

  const operationalOutcomes = [
    { title: "24/7 Call Coverage", desc: "No more missed after-hours leasing inquiries or delayed emergency maintenance." },
    { title: "Faster Response to Prospects", desc: "Engage high-value prospective tenants in seconds while intent is high." },
    { title: "Automated Maintenance Intake", desc: "Structure emergency vs routine requests and auto-dispatch approved contractors." },
    { title: "Automated Showing Scheduling", desc: "Book, confirm, reschedule, and send reminders directly to prospect calendars." },
    { title: "Reduced Staff Workload", desc: "Free on-site property managers to focus on tenant retention and lease renewals." },
    { title: "Fewer Calls Lost to Voicemail", desc: "Eliminate phone tags and lost prospects during peak inquiry hours." },
    { title: "Human Escalation Protocols", desc: "Urgent tenant emergencies or complex disputes are bridged to staff with context." },
    { title: "Consistent Communication", desc: "Every caller receives polite, accurate, and policy-compliant answers every time." },
  ];

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#060606] overflow-hidden border-t border-white/5">
      
      {/* Background visual accents */}
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-blue-600/[0.02] rounded-full blur-[140px] pointer-events-none" />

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
            TARGET MARKET DEEP DIVE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            Built for High-Volume <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              Property Management Operations.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            For companies managing hundreds or thousands of units, communication becomes an operational bottleneck. Our system is designed to reduce repetitive communication workload and significantly increase operational capacity.
          </motion.p>
        </div>

        {/* Interactive Property Flow Visualizer */}
        <div className="rounded-2xl border border-white/10 bg-[#090909]/80 backdrop-blur-xl p-6 md:p-10 mb-16">
          
          {/* Flow Tab Selector */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 pb-6 border-b border-white/10">
            <button
              onClick={() => setActiveTab('maintenance')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'maintenance'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'bg-white/[0.02] border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              <FiTool className="w-4 h-4" />
              <span>Maintenance Stream</span>
            </button>

            <button
              onClick={() => setActiveTab('leasing')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'leasing'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'bg-white/[0.02] border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              <FiKey className="w-4 h-4" />
              <span>Leasing & Showings</span>
            </button>

            <button
              onClick={() => setActiveTab('support')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'support'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'bg-white/[0.02] border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              <FiHelpCircle className="w-4 h-4" />
              <span>Resident & HOA Support</span>
            </button>
          </div>

          {/* Active Flow Pipeline Display */}
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                {flows[activeTab].category}
              </span>
              <h3 className="text-xl md:text-2xl font-light text-white">
                {flows[activeTab].title}
              </h3>
            </div>

            {/* Horizontal Pathway Steps */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-8">
              {flows[activeTab].path.map((node, i) => (
                <div key={i} className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-between text-center relative group">
                  <span className="text-[10px] font-mono text-gray-500 mb-2">
                    NODE 0{i + 1}
                  </span>
                  <p className="text-xs font-medium text-gray-200">
                    {node}
                  </p>
                  <div className="mt-3 w-1.5 h-1.5 rounded-full bg-white/20 mx-auto group-hover:bg-emerald-400 transition-colors" />
                </div>
              ))}
            </div>

            {/* Systems & Outcome Box */}
            <div className="p-5 rounded-xl border border-white/5 bg-black/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                  PMS INTEGRATION
                </span>
                <p className="text-xs font-mono text-gray-300">{flows[activeTab].system}</p>
              </div>
              <div className="md:max-w-lg text-left md:text-right">
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">
                  OPERATIONAL RESULT
                </span>
                <p className="text-xs text-gray-300 font-light">{flows[activeTab].outcome}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Operational Outcomes Grid */}
        <div>
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
              OPERATIONAL OUTCOMES
            </span>
            <h3 className="text-2xl md:text-3xl font-light text-white mt-2">
              Transforming Property Communication Capacity
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {operationalOutcomes.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="p-6 rounded-xl border border-white/10 bg-[#0a0a0a]/50 hover:bg-[#0e0e0e] hover:border-white/20 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-emerald-400 mb-4">
                  <FiCheck className="w-4 h-4" />
                </div>
                <h4 className="text-white text-base font-medium mb-2">{item.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIPropertyManagement;
