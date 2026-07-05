"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { navigationItems } from "@/content/navigation";
import { siteIdentity } from "@/content/site";
import { displayText } from "@/lib/text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteLogo } from "@/lib/media";
import { whatsappUrl } from "@/lib/whatsapp";

const navLabels = {
  "/": "Accueil",
  "/a-propos": "À propos",
  "/formations": "Formations",
  "/services-batiment": "Services Bâtiment",
  "/moodle": "Cours en ligne",
  "/documents": "Documents",
  "/contact": "Contact",
};

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const items = navigationItems.map((item) => ({
    ...item,
    label: navLabels[item.href] ?? displayText(item.label),
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(18,63,42,0.94)] text-white backdrop-blur-xl">
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <Link className="flex min-w-0 items-center gap-3" href="/">
          <span className="relative flex h-12 w-12 shrink-0 overflow-hidden rounded-md bg-white">
            <Image
              alt={siteLogo.alt}
              className="object-contain p-1"
              fill
              sizes="48px"
              src={siteLogo.src}
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-wide">
              {siteIdentity.name}
            </span>
            <span className="block truncate text-xs text-white/68">
              {siteIdentity.trainingCenterName}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-white/78 transition hover:bg-white/10 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={whatsappUrl()} variant="primary">
            {"S'inscrire"}
          </Button>
        </div>

        <button
          aria-expanded={isOpen}
          aria-label="Menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/18 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </span>
        </button>
      </Container>

      {isOpen ? (
        <div className="border-t border-white/10 bg-[var(--color-forest)] lg:hidden">
          <Container className="grid gap-1 py-4">
            {items.map((item) => (
              <Link
                className="rounded-md px-3 py-3 text-sm font-semibold text-white/86 transition hover:bg-white/10"
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button className="mt-3 w-full" href={whatsappUrl()} variant="primary">
              {"S'inscrire"}
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
