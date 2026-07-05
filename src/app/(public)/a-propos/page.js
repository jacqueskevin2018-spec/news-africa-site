import { SiteShell } from "@/components/layout/site-shell";

export const metadata = {
  title: "A propos",
  description: "",
};

export default function AProposPage() {
  return (
    <SiteShell>
      <main data-route="a-propos" />
    </SiteShell>
  );
}
