import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/terms-of-service")({
  head: () =>
    pageHead(
      "Terms of Service | Vision Dynamic",
      "Read how Vision Dynamic handles terms of service for its website and digital services.",
      "/terms-of-service",
    ),
  component: Page,
});
function Page() {
  return <LegalPage kind="terms" />;
}
