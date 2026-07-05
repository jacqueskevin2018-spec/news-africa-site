import Image from "next/image";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutReferences } from "@/content/about";
import { buildingProjects, buildingServicesOverview } from "@/content/building-services";
import { contactInfo } from "@/content/contact";
import { downloadableDocuments } from "@/content/documents";
import { homeHero, homeHighlights, homePillars } from "@/content/home";
import { moodleOverview } from "@/content/moodle";
import { projects } from "@/content/projects";
import { siteIdentity, siteValues } from "@/content/site";
import { trainingOverview, trainingPrograms } from "@/content/training";
import {
  fallbackFormationImage,
  formationImagesBySlug,
  heroImages,
  projectImages,
  serviceImagesBySlug,
} from "@/lib/media";
import { displayText } from "@/lib/text";
import { whatsappUrl } from "@/lib/whatsapp";

const domainCards = [
  {
    title: "FORMATION PROFESSIONNELLE",
    description: trainingOverview.positioning,
    href: "/formations",
    image: formationImagesBySlug.qhse.src,
    alt: formationImagesBySlug.qhse.alt,
  },
  {
    title: "SERVICES BÂTIMENT",
    description: buildingServicesOverview.positioning,
    href: "/services-batiment",
    image: serviceImagesBySlug["climatisation-batiment"].src,
    alt: serviceImagesBySlug["climatisation-batiment"].alt,
  },
  {
    title: "COURS EN LIGNE",
    description: moodleOverview.title,
    href: "/moodle",
    image: heroImages.moodle.src,
    alt: heroImages.moodle.alt,
  },
];

export default function HomePage() {
  const primaryDocuments = downloadableDocuments.slice(0, 2);
  const realizationItems = [
    ...buildingProjects,
    ...projects.filter((project) => project.category !== "Bâtiment"),
    ...aboutReferences.filter((reference) => reference.title === "Photos soutenances"),
  ];

  return (
    <SiteShell>
      <main className="overflow-hidden" data-route="home">
        <Hero />
        <DomainsSection />
        <TrainingSection />
        <WhyChooseSection />
        <RealizationsSection items={realizationItems} />
        <MoodleSection />
        <DocumentsSection documents={primaryDocuments} />
        <ContactSection />
      </main>
    </SiteShell>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100vh-80px)] bg-[var(--color-forest)] text-white">
      <Image
        alt={heroImages.home.alt}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fill
        priority
        sizes="100vw"
        src={heroImages.home.src}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,63,42,0.94),rgba(18,63,42,0.74),rgba(18,63,42,0.25))]" />
      <Container className="flex min-h-[calc(100vh-80px)] items-center py-16 sm:py-20">
        <div className="max-w-3xl animate-rise">
          <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
            {displayText(siteIdentity.tagline)}
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {displayText(homeHero.title)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">
            {displayText(homeHero.subtitle)}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/72">
            {displayText(homeHero.statement)}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl()}>{"S'inscrire"}</Button>
            <Button href="/formations" variant="secondary">
              Formations
            </Button>
          </div>
          {homeHighlights.map((highlight) => (
            <div
              className="mt-10 max-w-2xl rounded-md border border-white/18 bg-white/10 p-4 backdrop-blur"
              key={highlight.title}
            >
              <p className="text-sm font-semibold text-white">
                {displayText(highlight.title)}
              </p>
              <p className="mt-2 text-sm text-white/72">
                {displayText(highlight.description)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function DomainsSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          description={displayText(homeHero.statement)}
          eyebrow="Nos domaines"
          title="Trois expertises connectées"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {domainCards.map((card) => (
            <article
              className="group overflow-hidden rounded-lg border border-[var(--color-line)] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              key={card.title}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  alt={card.alt}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  src={card.image}
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-[var(--color-forest)]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                  {displayText(card.description)}
                </p>
                <Button className="mt-6" href={card.href} variant="light">
                  Découvrir
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TrainingSection() {
  return (
    <section className="bg-[var(--background)] py-16 sm:py-24">
      <Container>
        <SectionHeading
          description={displayText(trainingOverview.promise)}
          eyebrow={displayText(trainingOverview.name)}
          title="Formations populaires"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trainingPrograms.map((program) => (
            <article
              className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm transition hover:border-[var(--color-gold)]"
              key={program.slug}
            >
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-md">
                <Image
                  alt={(formationImagesBySlug[program.slug] ?? fallbackFormationImage).alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  src={(formationImagesBySlug[program.slug] ?? fallbackFormationImage).src}
                />
              </div>
              <p className="text-xs font-bold uppercase text-[var(--color-emerald)]">
                Formation
              </p>
              <h3 className="mt-4 text-xl font-semibold text-[var(--color-ink)]">
                {displayText(program.title)}
              </h3>
              <p className="mt-5 text-sm text-[var(--color-muted)]">
                {displayText(program.duration)}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function WhyChooseSection() {
  const values = siteValues.filter((value) =>
    ["Qualité", "Innovation", "Développement humain"].includes(value),
  );

  return (
    <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
      <Container>
        <SectionHeading
          description={displayText(siteIdentity.description)}
          eyebrow="Pourquoi choisir NEWS AFRICA"
          title="Expertise, Qualité, Engagement"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <div
              className="rounded-lg border border-white/14 bg-white/8 p-6"
              key={value}
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-[var(--color-gold)]" />
              <h3 className="text-2xl font-semibold">{displayText(value)}</h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function RealizationsSection({ items }) {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          description={displayText(buildingServicesOverview.promise)}
          eyebrow="Réalisations"
          title={displayText(buildingServicesOverview.title)}
        />
        <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4">
          {items.map((item, index) => (
            <article
              className="min-w-[82%] snap-start overflow-hidden rounded-lg border border-[var(--color-line)] bg-white shadow-sm sm:min-w-[420px]"
              key={`${item.title}-${index}`}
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
                  {displayText(item.category ?? "Formation")}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-[var(--color-ink)]">
                  {displayText(item.title)}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function MoodleSection() {
  return (
    <section className="bg-[var(--color-sky)] py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 rounded-lg bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
              {displayText(moodleOverview.platform)}
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
              Apprendre en ligne
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
              {displayText(moodleOverview.title)}
            </p>
            <Button
              className="mt-7"
              href={whatsappUrl("Bonjour NEWS AFRICA, je souhaite rejoindre un cours en ligne. Merci de me donner les informations.")}
              variant="dark"
            >
              Rejoindre un cours
            </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              alt={heroImages.moodle.alt}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              src={heroImages.moodle.src}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function DocumentsSection({ documents }) {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          description="Retrouvez les documents utiles aux inscriptions et l'accès à la banque d'épreuves réservée aux apprenants."
          eyebrow="Documents"
          title="Documents disponibles"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {documents.map((document) => (
            <article
              className="rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-6"
              key={document.title}
            >
              <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                {displayText(document.category)}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--color-ink)]">
                {displayText(document.title)}
              </h3>
              {document.price ? (
                <p className="mt-4 text-sm text-[var(--color-muted)]">
                  {displayText(document.price)}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="bg-[var(--color-forest)] py-16 text-white sm:py-20" id="contact">
      <Container className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
            Contact rapide
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            {siteIdentity.name}
          </h2>
          <p className="mt-4 text-white/74">{displayText(contactInfo.address)}</p>
        </div>
        <div className="rounded-lg border border-white/14 bg-white/8 p-6">
          <div className="grid gap-2 text-lg font-semibold">
            {contactInfo.phones.map((phone) => (
              <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>
                {phone}
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl()}>Demander les informations</Button>
            <Button href={whatsappUrl()} variant="secondary">
              WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

