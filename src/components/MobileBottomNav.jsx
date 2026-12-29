import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Home, Phone, Sparkles, Star } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';

export default function MobileBottomNav({ onOpenInquiry }) {
  const linkClass = ({ isActive }) =>
    `relative flex flex-col items-center justify-center gap-0.5 flex-1 py-2 text-[10px] font-semibold tracking-[0.04em] transition-colors ${
      isActive ? 'text-gold-700' : 'text-noir-500 active:text-noir-900'
    }`;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur-xl border-t border-gold-400/35 shadow-[0_-10px_32px_-16px_rgba(20,19,17,0.25)] safe-bottom"
    >
      <div className="max-w-lg mx-auto px-2 h-16 flex items-center justify-between">
        <NavLink to="/" end className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-indicator"
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="absolute top-0 w-8 h-[2.5px] rounded-full bg-gold-gradient"
                />
              )}
              <Home className={`w-5 h-5 ${isActive ? 'text-gold-700' : 'text-noir-500'}`} />
              <span>Home</span>
            </>
          )}
        </NavLink>

        <NavLink to="/packages" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-indicator"
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="absolute top-0 w-8 h-[2.5px] rounded-full bg-gold-gradient"
                />
              )}
              <Compass className={`w-5 h-5 ${isActive ? 'text-gold-700' : 'text-noir-500'}`} />
              <span>Packages</span>
            </>
          )}
        </NavLink>

        {/* Center elevated Plan Trip action */}
        <button
          type="button"
          onClick={() => onOpenInquiry?.()}
          aria-label="Plan a trip"
          className="flex flex-col items-center justify-center flex-1 -mt-6 cursor-pointer group"
        >
          <span className="btn-gold w-[52px] h-[52px] rounded-full flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(197,154,61,0.6)] ring-4 ring-ivory active:scale-95 transition-transform">
            <Sparkles className="w-5 h-5 text-noir-950" />
          </span>
          <span className="text-[10px] font-semibold tracking-[0.04em] text-noir-900 mt-1">
            Plan
          </span>
        </button>

        <NavLink to="/reviews" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-indicator"
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="absolute top-0 w-8 h-[2.5px] rounded-full bg-gold-gradient"
                />
              )}
              <Star className={`w-5 h-5 ${isActive ? 'text-gold-700 fill-gold-400' : 'text-noir-500'}`} />
              <span>Reviews</span>
            </>
          )}
        </NavLink>

        <NavLink to="/contact" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-indicator"
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="absolute top-0 w-8 h-[2.5px] rounded-full bg-gold-gradient"
                />
              )}
              <Phone className={`w-5 h-5 ${isActive ? 'text-gold-700' : 'text-noir-500'}`} />
              <span>Contact</span>
            </>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
