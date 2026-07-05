import Image from "next/image";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent, aboutReferences } from "@/content/about";
import { siteValues } from "@/content/site";
import { heroImages } from "@/lib/media";
import { displayText } from "@/lib/text";

export const metadata = {
  title: "À propos",
  description: "",
};

export default function AProposPage() {
  return (
    <SiteShell>
      <main data-route="a-propos">
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container>
            <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
              {displayText(aboutContent.title)}
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl">
              {displayText(aboutContent.headline)}
            </h1>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
            <div>
              <SectionHeading
                description={displayText(aboutContent.history)}
                eyebrow="NEWS AFRICA"
                title="Institution et métiers"
              />
              <div className="mt-8 rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-6 text-base leading-8 text-[var(--color-muted)]">
                {displayText(aboutContent.description)}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--color-line)]">
              <Image
                alt={heroImages.about.alt}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                src={heroImages.about.src}
              />
            </div>
          </Container>
        </section>

        <section className="bg-[var(--background)] py-16 sm:py-24">
          <Container>
            <SectionHeading
              description={displayText(aboutContent.practicalSupport)}
              eyebrow="Mission et vision"
              title="Former par la pratique"
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {[
                ["Mission", aboutContent.mission],
                ["Vision", aboutContent.vision],
                ["Accompagnement pratique", aboutContent.practicalSupport],
              ].map(([title, value]) => (
                <article
                  className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm"
                  key={title}
                >
                  <h2 className="text-xl font-semibold text-[var(--color-ink)]">
                    {title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                    {displayText(value)}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {siteValues.map((value) => (
                <div className="rounded-lg border border-[var(--color-line)] bg-white p-5 font-semibold text-[var(--color-ink)]" key={value}>
                  {displayText(value)}
                </div>
              ))}
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {aboutReferences.map((reference) => (
                <article className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm" key={reference.title}>
                  <h2 className="text-lg font-semibold text-[var(--color-ink)]">
                    {displayText(reference.title)}
                  </h2>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
