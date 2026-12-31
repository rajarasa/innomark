import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../data/innomarkData';

interface NavbarProps {
  logoClassName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  logoClassName = 'h-9 sm:h-11 w-auto object-contain',
}) => {
  return (
    <header className="w-full pt-5 px-4 sm:px-8 relative z-30">
      <div className="max-w-[1240px] mx-auto bg-white/95 backdrop-blur-md rounded-full px-5 sm:px-8 py-3 flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-black/[0.04]">
        <a href="#hero" className="flex items-center shrink-0">
          <img
            src="/assets/logo2.png"
            alt="InnoMark — Redefining Innovation with Marketing"
            className={logoClassName}
          />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[14px] font-poppins font-medium text-[#555555]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#F06423] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F06423] to-[#F59E0B] text-white text-[13px] sm:text-[14px] font-poppins font-medium px-5 py-2.5 shadow-sm hover:shadow-md hover:brightness-105 transition-all shrink-0"
        >
          <span>Start a Conversation</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
};
