import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  downloadableDocuments,
  freeDocuments,
  premiumExamBank,
} from "@/content/documents";
import { displayText } from "@/lib/text";
import { examBankAccessMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Documents",
  description: "",
};

export default function DocumentsPage() {
  const premiumDocuments = downloadableDocuments.filter((document) =>
    document.category.includes("Anciens"),
  );

  return (
    <SiteShell>
      <main data-route="documents">
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container>
            <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
              Documents
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl">
              Espace documents NEWS AFRICA
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
              {"Consultez les documents utiles au parcours apprenant et demandez l'accès à la banque d'épreuves premium."}
            </p>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container>
            <SectionHeading
              description="Brochures et informations gÃ©nÃ©rales."
              eyebrow="Documents gratuits"
              title="Ressources disponibles"
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {freeDocuments.map((document) => (
                <article
                  className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm"
                  key={document.title}
                >
                  <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                    {displayText(document.category)}
                  </p>
                  <h2 className="mt-3 text-xl font-semibold text-[var(--color-ink)]">
                    {displayText(document.title)}
                  </h2>
                  {document.url ? (
                    <Button className="mt-5" href={document.url} variant="light">
                      Voir le document
                    </Button>
                  ) : null}
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[var(--background)] py-16 sm:py-24">
          <Container className="grid gap-8 lg:grid-cols-[0.85fr_1fr]">
            <div>
              <SectionHeading
                description={displayText(premiumExamBank.accessLabel)}
                eyebrow="Banque d'Ã©preuves PREMIUM"
                title={displayText(premiumExamBank.title)}
              />
              <ol className="mt-8 grid gap-3">
                {premiumExamBank.process.map((step, index) => (
                  <li
                    className="flex gap-4 rounded-lg border border-[var(--color-line)] bg-white p-4 text-sm text-[var(--color-muted)]"
                    key={step}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-gold)] font-bold text-[var(--color-ink)]">
                      {index + 1}
                    </span>
                    {displayText(step)}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-lg border border-[var(--color-line)] bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                {"Entrer votre code d'accÃ¨s"}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  className="min-h-12 flex-1 rounded-md border border-[var(--color-line)] px-4"
                  placeholder={"Code d'accÃ¨s"}
                />
                <Button>DÃ©verrouiller</Button>
              </div>
              <Button
                className="mt-4 w-full"
                href={whatsappUrl(examBankAccessMessage)}
                variant="dark"
              >
                {"Demander le code d'accÃ¨s"}
              </Button>
              <div className="mt-8 grid gap-3">
                {premiumDocuments.map((document) => (
                  <div
                    className="flex items-center justify-between gap-4 rounded-md bg-[var(--background)] p-4"
                    key={document.title}
                  >
                    <span className="font-semibold text-[var(--color-ink)]">
                      {displayText(document.title)}
                    </span>
                    <span className="text-sm text-[var(--color-muted)]">
                      VerrouillÃ©
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
