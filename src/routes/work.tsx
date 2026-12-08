import { createFileRoute } from "@tanstack/react-router";
import { ProjectCTA, WorkSection } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead(
      "Selected Work | Vision Dynamic",
      "Explore Hotel Grill Durbar, our ongoing Omsun build, and digital experiences by Vision Dynamic.",
      "/work",
    ),
  component: Page,
});

function Page() {
  return (
    <main className="content-page">
      <WorkSection standalone />
      <ProjectCTA />
    </main>
  );
}
