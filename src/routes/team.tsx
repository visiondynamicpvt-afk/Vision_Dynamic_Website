import { createFileRoute } from "@tanstack/react-router";
import { TeamSection } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";
import { teamSchemaGraph } from "@/lib/schema";
import { team } from "@/lib/site-data";

export const Route = createFileRoute("/team")({
  head: () => ({
    ...pageHead(
      "Leadership & Founders — Rajnish Chaudhary & Pratik Chaudhary | Vision Dynamic",
      `Meet the founders and ${team.length}-member team behind Vision Dynamic Pvt. Ltd. — Rajnish Chaudhary (CEO & Founder) and Pratik Chaudhary (Co-Founder & Lead Full Stack Developer) in Kathmandu, Nepal.`,
      "/team",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(teamSchemaGraph()),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="content-page">
      <TeamSection standalone />
    </main>
  );
}
