import { NavLink } from 'react-router-dom';
import { Building2, Compass, Home, Mail, Menu } from 'lucide-react';

/**
 * Adaptive Mobile Navigation Dock (shown below lg breakpoint).
 */
export function MobileBottomNav() {
  const triggerMenu = () => {
    window.dispatchEvent(new CustomEvent('aurora:open-mobile-menu'));
  };

  const tabClass = ({ isActive }) =>
    `min-w-0 flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-[11px] font-medium transition-colors ${
      isActive
        ? 'bg-[#E6F2F0] text-[#0F6E66]'
        : 'text-[#626E6B] hover:text-[#111817]'
    }`;

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="lg:hidden fixed bottom-3 left-3 right-3 max-w-[calc(100vw-1.5rem)] mx-auto z-40 bg-white/95 backdrop-blur-md border border-[#E2E5E3] shadow-editorial rounded-2xl px-1.5 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-5 gap-1 items-center w-full">
        <NavLink to="/" end className={tabClass}>
          <Home className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate">Home</span>
        </NavLink>
        <NavLink to="/communities" className={tabClass}>
          <Compass className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate">Districts</span>
        </NavLink>
        <NavLink to="/projects" className={tabClass}>
          <Building2 className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate">Projects</span>
        </NavLink>
        <NavLink to="/contact" className={tabClass}>
          <Mail className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate">Contact</span>
        </NavLink>
        <button
          type="button"
          onClick={triggerMenu}
          className="min-w-0 flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-[11px] font-medium text-[#626E6B] hover:text-[#111817]"
        >
          <Menu className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate">Menu</span>
        </button>
      </div>
    </nav>
  );
}
