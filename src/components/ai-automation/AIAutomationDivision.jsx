import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import AICallCenterHero from './AICallCenterHero';
import AIDifferentiation from './AIDifferentiation';
import AIFlowchart from './AIFlowchart';
import AIHowItWorks from './AIHowItWorks';
import AIPropertyManagement from './AIPropertyManagement';
import AIWhatWeAutomate from './AIWhatWeAutomate';
import AICustomAutomation from './AICustomAutomation';
import AIPricingPositioning from './AIPricingPositioning';
import AICapacityCalculator from './AICapacityCalculator';
import AIPlaybookSection from './AIPlaybookSection';
import AIAutomationFAQ from './AIAutomationFAQ';
import AIFinalCTA from './AIFinalCTA';
import { ConsultationModal, PlaybookPreviewModal, PlaybookCheckoutModal } from './AIModals';

gsap.registerPlugin(ScrollTrigger);

const AIAutomationDivision = () => {
  const divisionRef = useRef(null);

  // Modal states
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={divisionRef} id="ai-division" className="relative w-full bg-[#050505] text-white">
      {/* 1. Hero / Flagship Call Center Feature */}
      <AICallCenterHero
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onExploreClick={() => handleScrollToSection('ai-operations-flow')}
      />

      {/* 2. "This Isn't an AI Receptionist" Differentiation */}
      <AIDifferentiation />

      {/* 3. Main Interactive Operations Flowchart */}
      <AIFlowchart />

      {/* 4. How It Works - 5 Execution Stages */}
      <AIHowItWorks />

      {/* 5. Property Management High-Volume Case Study */}
      <AIPropertyManagement />

      {/* 6 & 7. What We Automate & Beyond */}
      <AIWhatWeAutomate
        onOpenProposal={() => setIsConsultationOpen(true)}
      />

      {/* 8. Custom AI Automation (Map - Automate - Deploy) */}
      <AICustomAutomation
        onOpenCustomRequest={() => setIsConsultationOpen(true)}
      />

      {/* 9. Pricing & Market Positioning ($60K-$80K comparison) */}
      <AIPricingPositioning
        onOpenProposal={() => setIsConsultationOpen(true)}
      />

      {/* 10. Capacity & ROI Calculator */}
      <AICapacityCalculator
        onOpenAssessment={() => setIsConsultationOpen(true)}
      />

      {/* 11. The AI Automation Playbook ($1,500 Knowledge Product) */}
      <AIPlaybookSection
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        onOpenPreview={() => setIsPreviewOpen(true)}
      />

      {/* 12. Enterprise FAQ */}
      <AIAutomationFAQ />

      {/* 13. Closing Conversion CTA */}
      <AIFinalCTA
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onScrollToPlaybook={() => handleScrollToSection('playbook')}
      />

      {/* Interactive Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      <PlaybookPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onGoToCheckout={() => setIsCheckoutOpen(true)}
      />

      <PlaybookCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </section>
  );
};

export default AIAutomationDivision;
