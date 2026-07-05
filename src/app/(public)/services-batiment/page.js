import Image from "next/image";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  buildingProjects,
  buildingServices,
  buildingServicesOverview,
} from "@/content/building-services";
import {
  fallbackServiceImage,
  heroImages,
  projectImages,
  serviceImagesBySlug,
} from "@/lib/media";
import { displayText } from "@/lib/text";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Services Bâtiment",
  description: "",
};

export default function ServicesBatimentPage() {
  return (
    <SiteShell>
      <main data-route="services-batiment">
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div className="animate-rise">
              <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
                Services Bâtiment
              </p>
              <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
                {displayText(buildingServicesOverview.title)}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
                {displayText(buildingServicesOverview.positioning)}
              </p>
              <Button className="mt-8" href={whatsappUrl("Bonjour NEWS AFRICA, je souhaite demander les informations sur vos services bâtiment.")}>
                Demande devis
              </Button>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/14">
              <Image
                alt={heroImages.building.alt}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                src={heroImages.building.src}
              />
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container>
            <SectionHeading
              description={displayText(buildingServicesOverview.promise)}
              eyebrow="Liste services"
              title="Services disponibles"
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {buildingServices.map((service) => {
                const image = serviceImagesBySlug[service.slug] ?? fallbackServiceImage;

                return (
                <article
                  className="overflow-hidden rounded-lg border border-[var(--color-line)] bg-white shadow-sm transition hover:border-[var(--color-gold)]"
                  key={service.slug}
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      alt={image.alt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      src={image.src}
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-[var(--color-ink)]">
                      {displayText(service.title)}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                      {displayText(service.description)}
                    </p>
                    <Button
                      className="mt-6"
                      href={`/services-batiment/${service.slug}`}
                      variant="light"
                    >
                      Découvrir
                    </Button>
                  </div>
                </article>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="bg-[var(--background)] py-16 sm:py-24">
          <Container>
            <SectionHeading
              description={displayText(buildingServicesOverview.qualityCommitment)}
              eyebrow="Galerie projets"
              title="Réalisations bâtiment"
            />
            <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4">
              {buildingProjects.map((project, index) => (
                <article
                  className="min-w-[82%] snap-start overflow-hidden rounded-lg border border-[var(--color-line)] bg-white shadow-sm sm:min-w-[420px]"
                  key={project.title}
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      alt={projectImages[index % projectImages.length].alt}
                      className="object-cover"
                      fill
                      sizes="420px"
                      src={projectImages[index % projectImages.length].src}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase text-[var(--color-emerald)]">
                      {displayText(project.category)}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold text-[var(--color-ink)]">
                      {displayText(project.title)}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24" id="devis">
          <Container className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-start">
            <SectionHeading
              description="Présentez votre besoin à NEWS AFRICA afin de préparer une intervention adaptée à votre projet."
              eyebrow="Demande devis"
              title="Préparer votre projet"
            />
            <form className="grid gap-4 rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-6">
              <input className="rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Nom" />
              <input className="rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Téléphone" />
              <input className="rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Service demandé" />
              <textarea className="min-h-32 rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Message" />
              <Button href={whatsappUrl("Bonjour NEWS AFRICA, je souhaite demander les informations sur vos services bâtiment.")}>
                Demander les informations
              </Button>
            </form>
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
