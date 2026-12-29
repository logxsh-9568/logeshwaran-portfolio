import React from 'react';
import { Bot, Brain, Cpu, Database, Search, Sparkles } from 'lucide-react';
import { TECH_ICONS, type TechIconDef } from './techIcons';
import { TECH_STACK_CATEGORIES } from '../data/portfolioData';

const LUCIDE_MAP = {
  brain: Brain,
  cpu: Cpu,
  sparkles: Sparkles,
  bot: Bot,
  search: Search,
  database: Database,
};

function renderTechIcon(label: string) {
  const icon: TechIconDef | undefined = TECH_ICONS.find(
    (i) => i.label.toLowerCase() === label.toLowerCase()
  );
  const color = icon?.color ?? '#ff2a3b';
  const glow = { filter: `drop-shadow(0 0 10px ${color}55)` };

  if (icon?.lucide) {
    const IconCmp = LUCIDE_MAP[icon.lucide];
    return (
      <IconCmp
        aria-label={label}
        className="shrink-0 w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-110"
        style={{ color, ...glow }}
        strokeWidth={1.75}
      />
    );
  }

  return (
    <svg
      viewBox={icon?.viewBox ?? '0 0 24 24'}
      role="img"
      aria-label={label}
      className="shrink-0 w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-110"
      style={{ fill: color, ...glow }}
    >
      {icon?.paths ? (
        icon.paths.map((p, idx) => <path key={idx} d={p.d} fill={p.fill ?? color} />)
      ) : icon?.path ? (
        <path d={icon.path} />
      ) : (
        <text x="12" y="17" textAnchor="middle" fontSize="16" fontWeight="800">
          {label.charAt(0).toUpperCase()}
        </text>
      )}
    </svg>
  );
}

/** Categorized software & tools shown as glass capsules (logo on top, name below). */
export const SoftwareStrip: React.FC = () => (
  <div className="relative w-full max-w-7xl mt-24 z-10 flex flex-col items-center">
    <div className="red-halo" aria-hidden="true" />
    <span className="relative text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-4">
      Technologies &amp; Tools
    </span>
    <h3 className="relative text-3xl sm:text-4xl md:text-6xl font-black tracking-tight uppercase text-white mb-10 md:mb-12 text-center">
      MY TECH STACK
    </h3>

    <div className="w-full flex flex-col gap-10 md:gap-12">
      {TECH_STACK_CATEGORIES.map((group) => (
        <div key={group.category} className="flex flex-col items-center">
          <h4 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 md:mb-5 text-center">
            {group.category}
          </h4>
          <ul className="grid-blur relative flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 list-none p-0 m-0">
            {group.items.map((label) => (
              <li
                key={label}
                className="matrix-item glass glass-grid-card group w-[140px] h-[164px] sm:w-[148px] sm:h-[196px] xl:w-[152px] xl:h-[204px] rounded-3xl flex flex-col items-center justify-center gap-3.5 sm:gap-4 px-3"
              >
                {renderTechIcon(label)}
                <span className="text-xs md:text-sm font-semibold text-gray-300 group-hover:text-white transition-colors text-center leading-tight">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);
