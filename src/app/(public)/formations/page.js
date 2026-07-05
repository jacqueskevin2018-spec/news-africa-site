import Image from "next/image";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { trainingPrograms, trainingWorkshops } from "@/content/training";
import { displayText } from "@/lib/text";

export const metadata = {
  title: "Formations",
  description: "",
};

const formationImages = [
  "/media/training/atelier-pratique.jpg",
  "/media/training/epoxy-3d.jpg",
  "/media/services/image-1.jpg",
  "/media/training/image-etudiant-2.jpg",
];

export default function FormationsPage() {
  return (
    <SiteShell>
      <main data-route="formations">
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div className="animate-rise">
              <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
                Formations
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Des formations professionnelles orientées métier
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
                Développez des compétences pratiques adaptées aux exigences des entreprises.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#catalogue">Découvrir nos filières</Button>
                <Button href="/contact" variant="secondary">
                  {"S'inscrire"}
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/14">
              <Image
                alt=""
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                src="/media/training/atelier-pratique.jpg"
              />
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24" id="catalogue">
          <Container>
            <SectionHeading
              description="À compléter"
              eyebrow="Catalogue formations"
              title="Filières disponibles"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {trainingPrograms.map((program, index) => (
                <article
                  className="overflow-hidden rounded-lg border border-[var(--color-line)] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  key={program.slug}
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      alt=""
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      src={formationImages[index % formationImages.length]}
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-[var(--color-ink)]">
                      {displayText(program.title)}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                      {displayText(program.description ?? "À compléter")}
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-md bg-[var(--background)] p-3">
                        <p className="font-semibold text-[var(--color-forest)]">Durée</p>
                        <p className="mt-1 text-[var(--color-muted)]">
                          {displayText(program.duration)}
                        </p>
                      </div>
                      <div className="rounded-md bg-[var(--background)] p-3">
                        <p className="font-semibold text-[var(--color-forest)]">Niveau</p>
                        <p className="mt-1 text-[var(--color-muted)]">À compléter</p>
                      </div>
                    </div>
                    <Button className="mt-6 w-full" href={`/formations/${program.slug}`} variant="light">
                      Découvrir
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[var(--background)] py-16 sm:py-24">
          <Container>
            <SectionHeading
              description="Montrer que NEWS AFRICA forme par la pratique."
              eyebrow="Ateliers pratiques"
              title="Nos ateliers pratiques"
            />
            <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4">
              {trainingWorkshops.map((workshop) => (
                <article
                  className="min-w-[82%] snap-start overflow-hidden rounded-lg border border-[var(--color-line)] bg-white shadow-sm sm:min-w-[360px]"
                  key={workshop.title}
                >
                  <div className="relative aspect-[16/10]">
                    <Image alt="" className="object-cover" fill sizes="360px" src={workshop.image} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                      {displayText(workshop.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                      {displayText(workshop.description)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
