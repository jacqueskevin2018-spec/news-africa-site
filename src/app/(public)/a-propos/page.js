import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent, aboutReferences } from "@/content/about";
import { siteValues } from "@/content/site";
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
          <Container className="grid gap-10 lg:grid-cols-[0.9fr_1fr]">
            <SectionHeading
              description={displayText(aboutContent.history)}
              eyebrow="NEWS AFRICA"
              title="Institution et métiers"
            />
            <div className="rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-6 text-base leading-8 text-[var(--color-muted)]">
              {displayText(aboutContent.description)}
            </div>
          </Container>
        </section>

        <section className="bg-[var(--background)] py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow="Valeurs" title="Repères institutionnels" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
