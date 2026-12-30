import React from 'react';
import { NavLink } from 'react-router-dom';

const DESIGNS = [
  { path: '/v1', label: 'Design 1' },
  { path: '/v2', label: 'Design 2' },
  { path: '/v3', label: 'Design 3' },
];

export const DesignSwitcher: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1.5 bg-[#111111]/90 backdrop-blur-md text-white p-1.5 rounded-full shadow-xl border border-white/15">
      <span className="text-[11px] font-poppins uppercase tracking-wider text-white/60 pl-3 pr-1 hidden sm:inline">
        Version
      </span>
      {DESIGNS.map((d) => (
        <NavLink
          key={d.path}
          to={d.path}
          className={({ isActive }) =>
            `px-3.5 py-1.5 rounded-full text-[12px] font-poppins font-medium transition-all ${
              isActive
                ? 'bg-[#F06423] text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`
          }
        >
          {d.label}
        </NavLink>
      ))}
    </div>
  );
};
