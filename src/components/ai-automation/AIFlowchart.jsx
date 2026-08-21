import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPhoneIncoming, FiUserCheck, FiCpu, FiUsers, FiTrendingUp, FiTool, FiBriefcase, FiLayers, FiDatabase, FiMessageSquare, FiUserCheck as FiHuman, FiCheckCircle } from 'react-icons/fi';

const AIFlowchart = () => {
  const [selectedBranch, setSelectedBranch] = useState('lead'); // 'customer', 'lead', 'maintenance', 'owner'

  const branches = [
    {
      id: 'customer',
      title: 'Customer',
      icon: FiUsers,
      color: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
      activeColor: 'border-blue-400 bg-blue-500/20 text-white',
      intent: 'Account update, billing balance query, or service change request.',
      workflow: 'Verify PIN → Pull Billing API → Process Auto-Pay → Dispatch Receipt',
      system: 'Stripe, QuickBooks, Supabase & Customer Portal DB',
      notify: 'SMS confirmation with PDF statement link',
      escalation: 'If disputed charge > $500, warm transfer to Billing Lead with transcript.'
    },
    {
      id: 'lead',
      title: 'Lead / Prospect',
      icon: FiTrendingUp,
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      activeColor: 'border-emerald-400 bg-emerald-500/20 text-white',
      intent: 'New commercial lease inquiry, budget verification, and showroom tour request.',
      workflow: 'Qualify Budget & Timeline → Check Available Slots → Book Showing on Calendar',
      system: 'HubSpot CRM, Google Calendar & Zapier/n8n Webhook',
      notify: 'Instant SMS confirmation & ICS calendar invitation to prospect',
      escalation: 'If VIP budget ($10k+/mo), instant notification ping to Senior Account Executive.'
    },
    {
      id: 'maintenance',
      title: 'Maintenance / Tenant',
      icon: FiTool,
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      activeColor: 'border-amber-400 bg-amber-500/20 text-white',
      intent: 'Urgent HVAC leakage reported in Unit 402 with photo dispatch request.',
      workflow: 'Classify Urgency Level → Create Work Order #491 → Assign Primary Contractor',
      system: 'AppFolio / Buildium / Notion PMS & Contractor Dispatch Hub',
      notify: 'Vendor SMS dispatch + Tenant ETA tracking notification',
      escalation: 'If flood/fire emergency, emergency call cascade triggered immediately.'
    },
    {
      id: 'owner',
      title: 'Owner / Executive',
      icon: FiBriefcase,
      color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      activeColor: 'border-purple-400 bg-purple-500/20 text-white',
      intent: 'Monthly disbursement statement inquiry & property portfolio summary.',
      workflow: 'Authenticate VIP ID → Aggregate Portfolio Metrics → Generate Executive Brief',
      system: 'ERP Data Warehouse, Custom PostgreSQL & Email Dispatcher',
      notify: 'Executive briefing sent via priority encrypted email',
      escalation: 'Direct priority VIP line bridge if real-time advisory is requested.'
    }
  ];

  const currentBranchData = branches.find((b) => b.id === selectedBranch);

  return (
    <section id="ai-operations-flow" className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-[#060606] overflow-hidden border-t border-white/5">
      
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-white/[0.015] rounded-full blur-[140px] pointer-events-none" />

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
            INTERACTIVE ENTERPRISE ARCHITECTURE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight"
          >
            One Call. <br className="hidden sm:block" />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
              An Entire Operation Behind It.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Every conversation can trigger the right workflow automatically. Select an operational branch below to see how the system routes, decides, and executes in real time.
          </motion.p>
        </div>

        {/* The Interactive Operations Diagram */}
        <div className="w-full rounded-2xl border border-white/15 bg-[#0a0a0a]/90 backdrop-blur-xl p-6 md:p-12 relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
          
          {/* Step 1: Inbound Call */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="px-6 py-3.5 rounded-full border border-white/20 bg-white/[0.03] flex items-center gap-3 shadow-lg"
            >
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                <FiPhoneIncoming className="w-4 h-4 animate-bounce" />
              </div>
              <span className="text-sm font-semibold uppercase tracking-widest text-white">
                INCOMING CALL RECEIVED
              </span>
            </motion.div>
            
            {/* Animated Connector */}
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-white/10 relative my-1">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </div>
          </div>

          {/* Step 2: AI Identity & Intent Analysis */}
          <div className="flex flex-col items-center max-w-md mx-auto">
            <div className="w-full p-4 rounded-xl border border-white/10 bg-white/[0.02] text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <FiUserCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-gray-300">
                  AI IDENTIFIES CALLER & CONTEXT
                </span>
              </div>
              <p className="text-xs text-gray-500 font-light">
                Matches phone number, caller profile, recent history & authorization level
              </p>
            </div>

            <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-white/10 my-1" />

            <div className="w-full p-4 rounded-xl border border-white/10 bg-white/[0.02] text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <FiCpu className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-gray-300">
                  UNDERSTANDS CALLER INTENT
                </span>
              </div>
              <p className="text-xs text-gray-500 font-light">
                Extracts objectives, entities, urgency rating, and determines optimal path
              </p>
            </div>

            <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-white/10 my-1" />
          </div>

          {/* Step 3: Branch Selection (4 Quadrants) */}
          <div className="mb-6 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500 block mb-4">
              CHOOSE CALLER CATEGORY TO SIMULATE ROUTING
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {branches.map((branch) => {
                const Icon = branch.icon;
                const isSelected = selectedBranch === branch.id;
                return (
                  <button
                    key={branch.id}
                    onClick={() => setSelectedBranch(branch.id)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? branch.activeColor + ' shadow-[0_0_25px_rgba(255,255,255,0.1)]'
                        : 'border-white/10 bg-white/[0.01] hover:border-white/25 hover:bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
                      <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-400 animate-pulse' : 'bg-transparent'}`} />
                    </div>
                    <span className="text-sm font-medium tracking-wide block">{branch.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Branch Dynamic Breakdown Box */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedBranch}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto p-6 md:p-8 rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-md mb-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                    ACTIVE ROUTE SIMULATION
                  </span>
                  <h4 className="text-lg md:text-xl font-medium text-white mt-0.5">
                    {currentBranchData.title} Workflow Pathway
                  </h4>
                </div>
                <div className="px-3 py-1 rounded-full border border-white/10 bg-black/40 text-xs font-mono text-gray-400">
                  Target: {currentBranchData.title}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Intent & Workflow */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-black/30">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-1">
                      UNDERSTOOD INTENT
                    </span>
                    <p className="text-sm text-gray-300 font-light">
                      {currentBranchData.intent}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-black/30">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block mb-1">
                      DETERMINED WORKFLOW EXECUTION
                    </span>
                    <p className="text-sm text-white font-mono">
                      {currentBranchData.workflow}
                    </p>
                  </div>
                </div>

                {/* System Sync & Escalation */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-black/30">
                    <div className="flex items-center gap-2 mb-1">
                      <FiDatabase className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                        BUSINESS SYSTEMS UPDATED
                      </span>
                    </div>
                    <p className="text-sm text-gray-300 font-mono">
                      {currentBranchData.system}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-black/30">
                    <div className="flex items-center gap-2 mb-1">
                      <FiHuman className="w-3.5 h-3.5 text-purple-400" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400">
                        HUMAN ESCALATION PROTOCOL
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 font-light">
                      {currentBranchData.escalation}
                    </p>
                  </div>
                </div>

              </div>

              {/* Notification Banner */}
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-gray-400">
                  <FiMessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{currentBranchData.notify}</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-[11px] shrink-0">
                  <FiCheckCircle className="w-4 h-4" />
                  <span>Operation Completed with 100% Audit Log</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Workflow Action Grid Pill Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.01] flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-gray-400">
              <span className="text-gray-600 uppercase tracking-widest text-[10px]">CORE ACTIONS:</span>
              <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white">ANSWER</span>
              <span className="text-gray-600">→</span>
              <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white">QUALIFY</span>
              <span className="text-gray-600">→</span>
              <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white">SCHEDULE</span>
              <span className="text-gray-600">→</span>
              <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white">CREATE TICKET</span>
              <span className="text-gray-600">→</span>
              <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white">FOLLOW UP</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AIFlowchart;
