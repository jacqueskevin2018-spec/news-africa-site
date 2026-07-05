import Image from "next/image";
import { contactInfo } from "@/content/contact";
import { siteIdentity } from "@/content/site";
import { displayText } from "@/lib/text";
import { siteLogo } from "@/lib/media";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-white">
      <Container className="flex flex-col gap-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-md bg-white">
            <Image
              alt={siteLogo.alt}
              className="object-contain"
              fill
              sizes="40px"
              src={siteLogo.src}
            />
          </span>
          <p className="font-semibold text-[var(--color-forest)]">
            {siteIdentity.name}
          </p>
        </div>
        <p>{displayText(contactInfo.address)}</p>
        <p>{displayText(siteIdentity.copyright)}</p>
      </Container>
    </footer>
  );
}
