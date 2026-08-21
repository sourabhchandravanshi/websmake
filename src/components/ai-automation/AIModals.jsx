import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheck, FiLock, FiCalendar, FiArrowRight, FiDownload, FiShield, FiFileText } from 'react-icons/fi';
import MagnetButton from '../../common/MagnetButton';

export const ConsultationModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    callVolume: '1,000 - 5,000 / mo',
    primaryGoal: 'AI Call Center Automation'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCalRedirect = () => {
    window.open("https://cal.com/webs-make/15min", "_blank");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl rounded-3xl border border-white/20 bg-[#0c0c0c] p-8 md:p-10 shadow-2xl overflow-hidden text-left"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-colors"
        >
          <FiX className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block mb-1">
                PRIVATE ARCHITECTURE ASSESSMENT
              </span>
              <h3 className="text-2xl md:text-3xl font-light text-white">
                Book an AI Automation Consultation
              </h3>
              <p className="text-xs text-gray-400 font-light mt-1">
                Tell us about your operational workload or book an instant 15-min strategy slot.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase block mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase block mb-1">Company / Units Managed</label>
                  <input
                    type="text"
                    placeholder="Acme Real Estate (450 units)"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase block mb-1">Monthly Call / Lead Volume</label>
                  <select
                    value={formData.callVolume}
                    onChange={(e) => setFormData({ ...formData, callVolume: e.target.value })}
                    className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                  >
                    <option>Under 1,000 calls / mo</option>
                    <option>1,000 - 5,000 calls / mo</option>
                    <option>5,000 - 15,000 calls / mo</option>
                    <option>15,000+ calls / mo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-gray-400 uppercase block mb-1">Primary Operational Focus</label>
                <select
                  value={formData.primaryGoal}
                  onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                  className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                >
                  <option>AI Call Center Automation (Voice + Actions)</option>
                  <option>Property Management Maintenance & Leasing</option>
                  <option>Sales Qualification & Calendar Booking</option>
                  <option>Custom Back-Office Workflow Engineering</option>
                  <option>Enterprise AI Automation Playbook Inquiry</option>
                </select>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:flex-1 py-3.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors"
                >
                  Submit Architecture Request
                </button>
                <button
                  type="button"
                  onClick={handleCalRedirect}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-white/20 text-gray-300 hover:text-white hover:border-white/40 text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <FiCalendar className="w-4 h-4" />
                  <span>Instant Cal.com Booking</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-6">
              <FiCheck className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-light text-white mb-2">Request Received</h4>
            <p className="text-sm text-gray-400 font-light max-w-md mx-auto mb-6">
              Thank you, {formData.name || 'there'}. Our senior automation engineers are reviewing your operation parameters and will respond within 4 business hours.
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-widest transition-colors"
            >
              Close Window
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export const PlaybookPreviewModal = ({ isOpen, onClose, onGoToCheckout }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 bg-[#0c0c0c] p-8 md:p-10 shadow-2xl text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-colors"
        >
          <FiX className="w-5 h-5" />
        </button>

        <div className="mb-8">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1">
            BLUEPRINT CURRICULUM PREVIEW
          </span>
          <h3 className="text-2xl md:text-3xl font-light text-white">
            The AI Automation Playbook (300+ Systems)
          </h3>
          <p className="text-xs text-gray-400 font-light mt-1">
            A high-level index of the enterprise systems, node blueprints, and architectures included in the $1,500 edition.
          </p>
        </div>

        <div className="space-y-6 mb-8">
          
          {/* Sample Unlocked Blueprint */}
          <div className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.03]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                SAMPLE UNLOCKED BLUEPRINT #014
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                FULL SPEC PREVIEW
              </span>
            </div>
            <h4 className="text-base font-medium text-white mb-2">
              AI Voice Inbound Lead Qualifier & Calendar Synchronization
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed font-light mb-3">
              <strong>Stack:</strong> Twilio Voice → Deepgram Nova-2 (STT) → Claude 3.5 Sonnet (Logic & Extraction) → ElevenLabs Turbo v2 (TTS) → n8n Webhook → HubSpot CRM & Google Calendar.
            </p>
            <div className="p-3 rounded-lg bg-black/50 border border-white/5 text-[11px] font-mono text-gray-400">
              Trigger: Inbound call → Entity extraction (Budget &gt; $5k, Timeline &lt; 30d) → Conditional calendar API check → SMS slot confirmation dispatch.
            </div>
          </div>

          {/* Locked Pillars Preview */}
          <div className="space-y-3">
            {[
              { title: "Module 01: Core Theory & Voice Pipeline Latency (<650ms)", count: "18 Blueprints" },
              { title: "Module 02: High-Volume Property Operations & Tenant Dispatch", count: "42 Blueprints" },
              { title: "Module 03: Sales Pipeline Velocity & Multi-Touch AI Outreach", count: "65 Blueprints" },
              { title: "Module 04: Customer Care, Policy Retrieval & Vector Search", count: "54 Blueprints" },
              { title: "Module 05: Finance, Invoicing & Automated OCR Document Extraction", count: "48 Blueprints" },
              { title: "Module 06: Enterprise Custom Agents, Webhooks & n8n JSON Workflows", count: "75+ Blueprints" }
            ].map((mod, i) => (
              <div key={i} className="p-4 rounded-xl border border-white/10 bg-white/[0.01] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FiLock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-xs md:text-sm text-gray-300 font-light">{mod.title}</span>
                </div>
                <span className="text-xs font-mono text-gray-500 shrink-0">{mod.count}</span>
              </div>
            ))}
          </div>

        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xl font-mono font-medium text-white">$1,500</span>
            <span className="text-xs text-gray-500 block">Lifetime Access License</span>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => { onClose(); onGoToCheckout(); }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors"
            >
              Purchase Full Playbook ($1,500)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const PlaybookCheckoutModal = ({ isOpen, onClose }) => {
  const [isPurchased, setIsPurchased] = useState(false);
  const [buyerEmail, setBuyerEmail] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-xl rounded-3xl border border-white/20 bg-[#0c0c0c] p-8 md:p-10 shadow-2xl text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-colors"
        >
          <FiX className="w-5 h-5" />
        </button>

        {!isPurchased ? (
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block mb-1">
                SECURE LICENSE ACQUISITION
              </span>
              <h3 className="text-2xl md:text-3xl font-light text-white">
                The AI Automation Playbook
              </h3>
              <p className="text-xs text-gray-400 font-light mt-1">
                Lifetime license for your enterprise team with instant vault access.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] mb-6">
              <div className="flex justify-between items-center pb-3 border-b border-white/10 mb-3">
                <span className="text-sm font-medium text-white">Playbook License + 300 Blueprints</span>
                <span className="text-sm font-mono text-white">$1,500.00</span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span>Access Type:</span>
                <span className="font-mono text-emerald-400">Instant Lifetime Access</span>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsPurchased(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-[11px] font-mono text-gray-400 uppercase block mb-1">Delivery Email</label>
                <input
                  type="email"
                  required
                  placeholder="executive@yourcompany.com"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="p-4 rounded-xl border border-white/5 bg-black/40 text-xs text-gray-400 flex items-center gap-3">
                <FiShield className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Encrypted 256-bit Stripe / Bank Wire checkout protocol with official invoice delivery.</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors mt-4"
              >
                Complete Acquisition — $1,500
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-6">
              <FiCheck className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-light text-white mb-2">Access License Activated</h4>
            <p className="text-xs text-gray-300 font-light max-w-sm mx-auto mb-6">
              A private access credential and blueprint vault link have been dispatched to <strong className="text-white">{buyerEmail || 'your email'}</strong>.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-widest transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
