import { SiteShell } from "@/components/layout/site-shell";

export const metadata = {
  title: "Formations",
  description: "",
};

export default function FormationsPage() {
  return (
    <SiteShell>
      <main data-route="formations" />
    </SiteShell>
  );
}
