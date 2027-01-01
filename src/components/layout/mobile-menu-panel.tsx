"use client";

import { AnimatePresence, domAnimation, LazyMotion, m, MotionConfig } from "framer-motion";
import type { Navigation } from "@/lib/content/schemas";
import { NavLink } from "./nav-link";

interface MobileMenuPanelProps {
  open: boolean;
  label: string;
  navigation: Navigation;
  onNavigate: () => void;
}

/** Loaded on demand, because it brings the motion library. Import it only through MobileMenu. */
export function MobileMenuPanel({ open, label, navigation, onNavigate }: MobileMenuPanelProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open && (
            <m.nav
              aria-label={label}
              className="border-y border-line bg-surface"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <ul className="px-5 py-3 sm:px-8">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <NavLink href={item.href} onClick={onNavigate} className="my-2 inline-block py-1 text-xl font-medium">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </m.nav>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
