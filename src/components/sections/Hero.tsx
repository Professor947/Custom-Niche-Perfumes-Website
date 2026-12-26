import Image from "next/image";
import { content } from "@/content";
import { ButtonLink, Container, Eyebrow, Ornament } from "../ui";

export function Hero() {
  const h = content.hero;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid items-center gap-10 pt-14 pb-20 sm:pt-20 md:grid-cols-[1.3fr_1fr] md:pb-28">
        <div>
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h1
            id="hero-title"
            className="font-serif text-[2.9rem] leading-[1.02] font-medium text-balance sm:text-6xl lg:text-7xl"
          >
            {h.title}
          </h1>
          <Ornament className="my-7" />
          <p className="max-w-xl text-lg leading-relaxed text-stone">{h.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/start">{h.primaryCta}</ButtonLink>
            <ButtonLink href="#how-it-works" variant="secondary">
              {h.secondaryCta}
            </ButtonLink>
          </div>
        </div>
        {/* Arch-shaped product photo (transparent corners). To swap it, replace public/images/hero-bottle.webp
            and update width/height below to the new file's pixel size. */}
        <div className="mx-auto hidden w-full max-w-md md:block">
          <Image
            src="/images/hero-bottle.webp"
            alt={h.imageAlt}
            width={848}
            height={692}
            priority
            sizes="(min-width: 768px) 448px, 0px"
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
