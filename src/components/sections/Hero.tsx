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
        <div className="relative mx-auto hidden aspect-[777/953] w-full max-w-md md:block">
          {/* Photo inside the arch ("door"). The full photo sits at the bottom so nothing is cropped; a blurred copy
              fills the top of the arch. To swap it, replace public/images/hero-bottle.jpg (roughly square). */}
          <div className="absolute inset-0 overflow-hidden rounded-t-full bg-sand">
            <Image src="/images/hero-bottle.jpg" alt="" fill sizes="(min-width: 768px) 448px, 0px" className="scale-125 object-cover object-top blur-2xl" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 aspect-[777/721] [mask-image:linear-gradient(to_bottom,transparent,black_14%)]">
              <Image src="/images/hero-bottle.jpg" alt={h.imageAlt} fill priority sizes="(min-width: 768px) 448px, 0px" className="object-cover" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
