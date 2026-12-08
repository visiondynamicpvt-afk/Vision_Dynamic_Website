import { createFileRoute } from "@tanstack/react-router";
import { ProjectCTA, ServicesSection } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Services | Vision Dynamic",
      "Digital services, web development, mobile apps, cloud solutions and cybersecurity from Vision Dynamic in Kathmandu.",
      "/services",
    ),
  component: Page,
});

function Page() {
  return (
    <main className="content-page">
      <ServicesSection standalone />
      <ProjectCTA />
    </main>
  );
}
