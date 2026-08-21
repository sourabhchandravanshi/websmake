import React from 'react';
import MagnetButton from '../common/MagnetButton';

const Header = () => {
  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConnectClick = () => {
    window.open("https://cal.com/webs-make/15min", "_blank");
  };

  return (
    <div className="absolute top-0 left-0 w-full p-8 md:p-12 flex justify-between items-center z-50 pointer-events-none">
      {/* Logo */}
      <a
        href="#home"
        onClick={handleLogoClick}
        className="pointer-events-auto text-white font-black text-3xl tracking-tighter mix-blend-difference hover:opacity-70 transition-opacity select-none cursor-pointer"
        style={{ fontFamily: 'Manrope, sans-serif' }}
      >
        websmake
      </a>

      {/* Navigation Links - Hidden on small mobile */}
      <nav className="pointer-events-auto hidden lg:flex items-center gap-8 px-6 py-2.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md">
        <a
          href="#services"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
        >
          Services
        </a>
        <a
          href="#ai-call-center"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('ai-call-center')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-xs font-mono uppercase tracking-widest text-emerald-400 hover:text-white transition-colors flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>AI Call Center</span>
        </a>
        <a
          href="#playbook"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('playbook')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
        >
          Playbook ($1.5k)
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
        >
          Contact
        </a>
      </nav>

      {/* Connect Button with Magnet Effect - HIDDEN ON MOBILE */}
      {/* Updated: Removed background, only border remains */}
      <MagnetButton
        onClick={handleConnectClick}
        className="pointer-events-auto group relative hidden md:flex items-center justify-center px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors duration-300 overflow-hidden"
      >
        <span className="relative z-10 text-sm font-medium uppercase tracking-widest">Connect</span>
      </MagnetButton>
    </div>
  );
};

export default Header;