import Link from "next/link";
import { content, site } from "@/content";
import { ButtonLink, Container } from "./ui";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ivory/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={content.nav.home}
          className="font-serif text-xl font-medium tracking-wide whitespace-nowrap text-ink sm:text-2xl"
        >
          {site.brandName}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {content.nav.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm tracking-wide text-stone transition-colors hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="/start" className="min-h-11 shrink-0 px-3 text-[0.7rem] tracking-[0.06em] whitespace-nowrap sm:px-5 sm:text-xs">
          {content.nav.cta}
        </ButtonLink>
      </Container>
    </header>
  );
}
