import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { NavigationItem } from "@/lib/content/schemas";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function Header({ name, navigation }: { name: string; navigation: NavigationItem[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-semibold transition-colors hover:text-signal">
          {name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className="py-1 text-muted transition-colors hover:text-signal">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu navigation={navigation} />
      </Container>
    </header>
  );
}
