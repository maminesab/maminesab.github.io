"use client";

import { Menu, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Navigation } from "@/lib/content/schemas";

const loadPanel = () => import("./mobile-menu-panel");
const MobileMenuPanel = dynamic(() => loadPanel().then((module) => module.MobileMenuPanel));

interface MobileMenuProps {
  navigation: Navigation;
  labels: { menu: string; navigation: string };
}

export function MobileMenu({ navigation, labels }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const Icon = open ? X : Menu;
  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        // Touching or focusing the button starts the download, so that the menu opens without delay.
        onPointerEnter={loadPanel}
        onFocus={loadPanel}
        onClick={() => {
          setUsed(true);
          setOpen(!open);
        }}
        className="-mr-3 flex min-h-11 min-w-11 justify-center items-center gap-2 px-3"
      >
        <span className="max-sm:sr-only">{labels.menu}</span>
        <Icon aria-hidden="true" className="size-5" />
      </button>
      <div id="mobile-menu" className="absolute inset-x-0 top-full">
        {used && <MobileMenuPanel open={open} label={labels.navigation} navigation={navigation} onNavigate={() => setOpen(false)} />}
      </div>
    </div>
  );
}
