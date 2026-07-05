import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactInfo } from "@/content/contact";
import { siteIdentity } from "@/content/site";
import { displayText } from "@/lib/text";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact",
  description: "",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <main data-route="contact">
        <section className="bg-[var(--color-forest)] py-16 text-white sm:py-24">
          <Container>
            <p className="text-sm font-bold uppercase text-[var(--color-gold)]">
              Contact
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl">
              {siteIdentity.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
              {displayText(contactInfo.address)}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/72">
              {displayText(contactInfo.zone)}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`tel:${contactInfo.phones[0].replaceAll(" ", "")}`}>
                Appeler
              </Button>
              <Button href={whatsappUrl()} variant="secondary">
                WhatsApp
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container className="grid gap-8 lg:grid-cols-[0.75fr_1fr]">
            <div>
              <SectionHeading
                description={displayText(contactInfo.zone)}
                eyebrow="Informations centre"
                title={siteIdentity.trainingCenterName}
              />
              <div className="mt-8 grid gap-4">
                <div className="rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-5">
                  <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                    Téléphone
                  </p>
                  <div className="mt-3 grid gap-2 text-lg font-semibold text-[var(--color-ink)]">
                    {contactInfo.phones.map((phone) => (
                      <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-5">
                  <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                    WhatsApp
                  </p>
                  <p className="mt-3 text-[var(--color-muted)]">
                    {contactInfo.whatsapp[0]}
                  </p>
                  <Button className="mt-4" href={whatsappUrl()} variant="light">
                    Demander une inscription
                  </Button>
                </div>
                <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-sky)] p-5">
                  <p className="text-sm font-bold uppercase text-[var(--color-emerald)]">
                    Localisation
                  </p>
                  <p className="mt-3 text-[var(--color-muted)]">
                    {displayText(contactInfo.address)}
                  </p>
                </div>
              </div>
            </div>

            <form className="grid gap-4 rounded-lg border border-[var(--color-line)] bg-[var(--background)] p-6 shadow-sm">
              <input className="rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Nom" />
              <input className="rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Téléphone" />
              <input className="rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Objet" />
              <textarea className="min-h-40 rounded-md border border-[var(--color-line)] px-4 py-3" placeholder="Message" />
              <div className="grid gap-3 sm:grid-cols-2">
                <Button href={whatsappUrl()}>{"S'inscrire"}</Button>
                <Button href={`tel:${contactInfo.phones[0].replaceAll(" ", "")}`} variant="light">
                  Appeler
                </Button>
              </div>
            </form>
          </Container>
        </section>
      </main>
    </SiteShell>
  );
}
