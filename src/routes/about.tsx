import { createFileRoute } from "@tanstack/react-router";
import { ProjectCTA, WhySection } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";
import { aboutSchemaGraph } from "@/lib/schema";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead(
      "About Vision Dynamic | Founded by Rajnish Chaudhary & Pratik Chaudhary",
      "Meet Vision Dynamic Pvt. Ltd., a Kathmandu digital and software studio founded in 2022 by Rajnish Chaudhary (CEO & Founder) and Pratik Chaudhary (Co-Founder & Lead Full Stack Developer).",
      "/about",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(aboutSchemaGraph()),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="content-page">
      <WhySection standalone />
      <ProjectCTA />
    </main>
  );
}
