import Image from "next/image";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  moodleAdvantages,
  moodleCourses,
  moodleOverview,
} from "@/content/moodle";
import { heroImages } from "@/lib/media";
import { trainingPrograms } from "@/content/training";
import { displayText } from "@/lib/text";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Moodle",
  description: "",
};

export default function MoodlePage() {
  const availableCourses = moodleCourses.length ? moodleCourses : trainingPrograms.slice(0, 6);

  return (
    <SiteShell>
      <main data-route="moodle">
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div className="animate-rise">
              <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
                {displayText(moodleOverview.platform)}
              </p>
              <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
                {displayText(moodleOverview.title)}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
                {displayText(moodleOverview.description)}
              </p>
              <Button
                className="mt-8"
                href={whatsappUrl("Bonjour NEWS AFRICA, je souhaite rejoindre un cours en ligne. Merci de me donner les informations.")}
              >
                Rejoindre un cours
              </Button>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/14">
              <Image
                alt={heroImages.moodle.alt}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                src={heroImages.moodle.src}
              />
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container>
            <SectionHeading
              description="Créer seulement l'accès à la plateforme Moodle."
              eyebrow="Passerelle e-learning"
              title="Présentation cours en ligne"
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {moodleAdvantages.map((advantage, index) => (
                <article
                  className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm"
                  key={`${advantage}-${index}`}
                >
                  <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                    Avantage
                  </p>
                  <p className="mt-4 text-lg font-semibold text-[var(--color-ink)]">
                    {displayText(advantage)}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[var(--background)] py-16 sm:py-24">
          <Container>
            <SectionHeading
              description="Les cours en ligne prolongent les apprentissages du centre et facilitent l'accès aux ressources pédagogiques."
              eyebrow="Catalogue cours disponibles"
              title="Cours en ligne"
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {availableCourses.map((course) => (
                <article
                  className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm"
                  key={course.slug ?? course.title}
                >
                  <h2 className="text-xl font-semibold text-[var(--color-ink)]">
                    {displayText(course.title)}
                  </h2>
                  <p className="mt-3 text-sm text-[var(--color-muted)]">
                    {displayText(course.description)}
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
