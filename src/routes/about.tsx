import { createFileRoute } from "@tanstack/react-router";
import { ProjectCTA, WhySection } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Vision Dynamic | Vision Dynamic",
      "Meet Vision Dynamic, a digital and software studio founded in Kathmandu in 2022.",
      "/about",
    ),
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
