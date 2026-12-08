import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy | Vision Dynamic",
      "Read how Vision Dynamic handles privacy policy for its website and digital services.",
      "/privacy-policy",
    ),
  component: Page,
});
function Page() {
  return <LegalPage kind="privacy" />;
}
