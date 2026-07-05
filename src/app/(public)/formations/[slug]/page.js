import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { trainingPrograms } from "@/content/training";
import { displayText } from "@/lib/text";

export function generateStaticParams() {
  return trainingPrograms.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = trainingPrograms.find((item) => item.slug === slug);

  return {
    title: program ? displayText(program.title) : "Formation",
    description: "",
  };
}

export default async function FormationDetailPage({ params }) {
  const { slug } = await params;
  const program = trainingPrograms.find((item) => item.slug === slug);

  if (!program) {
    notFound();
  }

  const blocks = [
    ["Présentation", program.description ?? "À compléter"],
    ["Objectifs", "À compléter"],
    ["Programme", program.modules.length ? program.modules.join(", ") : "À compléter"],
    ["Compétences obtenues", "À compléter"],
    ["Débouchés", "À compléter"],
    ["Conditions d'accès", "À compléter"],
  ];

  return (
    <SiteShell>
      <main>
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container>
            <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
              Formation
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl">
              {displayText(program.title)}
            </h1>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">{"S'inscrire"}</Button>
              <Button href="/formations" variant="secondary">
                Retour aux formations
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container>
            <div className="grid gap-5 lg:grid-cols-2">
              {blocks.map(([title, value]) => (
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
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
