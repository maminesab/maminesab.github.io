import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { Navigation, Ui } from "@/lib/content/schemas";
import { LanguageLink } from "./language-link";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ThemeButton } from "./theme-button";

interface HeaderProps {
  name: string;
  home: string;
  navigation: Navigation;
  ui: Ui;
}

export function Header({ name, home, navigation, ui }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex h-16 items-center gap-x-1 sm:gap-x-6">
        <Link href={home} className="mr-auto font-serif leading-tight font-medium sm:whitespace-nowrap sm:text-lg transition-colors hover:text-accent">
          {name}
        </Link>
        <nav aria-label={ui.mainNavigation} className="hidden lg:block">
          <ul className="flex gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="py-1 text-muted transition-colors hover:text-accent">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center sm:gap-x-2 lg:-mr-3">
          <LanguageLink texts={ui.switchLanguage} />
          <ThemeButton label={ui.switchTheme} />
        </div>
        <MobileMenu navigation={navigation} labels={{ menu: ui.menu, navigation: ui.mainNavigation }} />
      </Container>
    </header>
  );
}
