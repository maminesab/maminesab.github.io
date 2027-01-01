import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { NavigationItem, ProfileLink } from "@/lib/content/schemas";

interface FooterProps {
  name: string;
  navigation: NavigationItem[];
  links: ProfileLink[];
}

export function Footer({ name, navigation, links }: FooterProps) {
  const linkClass = "inline-block py-1.5 text-muted transition-colors hover:text-signal";
  return (
    <footer>
      <Container>
        <div className="grid gap-10 border-t border-line py-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <p className="font-semibold">{name}</p>
            <p className="mt-2 text-muted">This site uses no cookies and no tracking.</p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul aria-label="Profiles" className="lg:col-span-3">
            {links.map((link) => (
              <li key={link.id}>
                <a href={link.url} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
