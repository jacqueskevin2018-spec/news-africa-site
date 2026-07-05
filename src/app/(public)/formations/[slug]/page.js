import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { trainingPrograms } from "@/content/training";
import { fallbackFormationImage, formationImagesBySlug } from "@/lib/media";
import { displayText } from "@/lib/text";
import { formationRegistrationUrl } from "@/lib/whatsapp";
import Image from "next/image";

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
    ["Présentation", program.description],
    ["Objectifs", program.objectives],
    ["Programme", program.modules],
    ["Compétences obtenues", program.skills],
    ["Débouchés", program.careers],
    ["Conditions d'accès", program.admission],
    ["Certification finale", program.certification],
  ];
  const image = formationImagesBySlug[program.slug] ?? fallbackFormationImage;

  return (
    <SiteShell>
      <main>
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
                Formation
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl">
                {displayText(program.title)}
              </h1>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={formationRegistrationUrl(displayText(program.title))}>
                  Inscription formation
                </Button>
                <Button href="/formations" variant="secondary">
                  Retour aux formations
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/14">
              <Image
                alt={image.alt}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                src={image.src}
              />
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
                  {Array.isArray(value) ? (
                    <ul className="mt-4 grid gap-2 text-sm leading-7 text-[var(--color-muted)]">
                      {value.map((item) => (
                        <li className="flex gap-2" key={item}>
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                          <span>{displayText(item)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                      {displayText(value)}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
