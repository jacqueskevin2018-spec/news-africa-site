import { contactInfo } from "@/content/contact";
import { siteIdentity } from "@/content/site";
import { displayText } from "@/lib/text";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-white">
      <Container className="flex flex-col gap-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-[var(--color-forest)]">
          {siteIdentity.name}
        </p>
        <p>{displayText(contactInfo.address)}</p>
        <p>{displayText(siteIdentity.copyright)}</p>
      </Container>
    </footer>
  );
}
