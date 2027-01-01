import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { Navigation, ProfileLink, Ui } from "@/lib/content/schemas";

interface FooterProps {
  name: string;
  title: string;
  navigation: Navigation;
  links: ProfileLink[];
  /** Address of the feedback page */
  feedback: string;
  ui: Ui;
}

export function Footer({ name, title, navigation, links, feedback, ui }: FooterProps) {
  const linkClass = "inline-block py-1.5 text-muted transition-colors hover:text-accent";
  return (
    <footer className="border-t border-line">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="font-serif text-xl font-medium">{name}</p>
          <p className="mt-1 text-muted">{title}</p>
          <p className="mt-6 text-sm text-muted">{ui.privacy}</p>
          <p className="mt-2 flex flex-wrap gap-x-6 text-sm">
            <Link href={feedback} className={linkClass}>
              {ui.feedback.link}
            </Link>
            <Link href={`${feedback}#privacy`} className={linkClass}>
              {ui.feedback.privacy}
            </Link>
          </p>
        </div>
        <nav aria-label={ui.footerNavigation} className="lg:col-span-4">
          <ul className="sm:columns-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul aria-label={ui.profiles} className="lg:col-span-3">
          {links.map((link) => (
            <li key={link.id}>
              <a href={link.url} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
