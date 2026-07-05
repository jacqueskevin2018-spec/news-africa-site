import { SiteShell } from "@/components/layout/site-shell";

export const metadata = {
  title: "Moodle",
  description: "",
};

export default function MoodlePage() {
  return (
    <SiteShell>
      <main data-route="moodle" />
    </SiteShell>
  );
}
