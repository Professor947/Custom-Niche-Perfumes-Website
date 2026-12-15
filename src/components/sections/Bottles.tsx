import { content } from "@/content";
import { Container, Eyebrow, SectionTitle } from "../ui";
import { Reveal } from "../Reveal";

export function Bottles() {
  const b = content.bottles;
  return (
    <section id="bottles" aria-labelledby="bottles-title" className="bg-sand/60 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>{b.eyebrow}</Eyebrow>
          <SectionTitle id="bottles-title">{b.title}</SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-stone">{b.intro}</p>
        </Reveal>
        <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {b.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 90} className="bg-ivory p-6 sm:p-8">
              <p className="font-serif text-sm tracking-[0.1em] text-gold-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-2xl font-medium">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-stone">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
