import { createFileRoute } from "@tanstack/react-router";
import { TeamSection } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";
import { team } from "@/lib/site-data";
export const Route = createFileRoute("/team")({
  head: () =>
    pageHead(
      "Leadership & Team | Vision Dynamic",
      `Meet the ${team.length} designers, engineers and leaders behind Vision Dynamic.`,
      "/team",
    ),
  component: Page,
});
function Page() {
  return (
    <main className="content-page">
      <TeamSection standalone />
    </main>
  );
}
