import { SiteShell } from "@/components/layout/site-shell";

export const metadata = {
  title: "Contact",
  description: "",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <main data-route="contact" />
    </SiteShell>
  );
}
