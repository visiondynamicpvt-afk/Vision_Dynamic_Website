import { createFileRoute } from "@tanstack/react-router";
import { CareersSection } from "@/components/site/Forms";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () =>
    pageHead(
      "Careers | Vision Dynamic",
      "Join the Vision Dynamic team in Kathmandu. Send your CV and introduce yourself.",
      "/careers",
    ),
  component: Page,
});

function Page() {
  return (
    <main className="content-page">
      <CareersSection standalone />
    </main>
  );
}
