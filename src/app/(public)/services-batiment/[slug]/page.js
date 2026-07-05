import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { buildingServices } from "@/content/building-services";
import { displayText } from "@/lib/text";

export function generateStaticParams() {
  return buildingServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = buildingServices.find((item) => item.slug === slug);

  return {
    title: service ? displayText(service.title) : "Service bâtiment",
    description: "",
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = buildingServices.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <SiteShell>
      <main>
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container>
            <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
              Service bâtiment
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl">
              {displayText(service.title)}
            </h1>
            <Button className="mt-8" href="/contact">
              Demande devis
            </Button>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container className="grid gap-5 lg:grid-cols-2">
            {["Présentation", "Prestations incluses", "Domaines d'intervention", "Réalisations liées"].map(
              (title) => (
                <article
                  className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm"
                  key={title}
                >
                  <h2 className="text-xl font-semibold text-[var(--color-ink)]">
                    {title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                    À compléter
                  </p>
                </article>
              ),
            )}
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
