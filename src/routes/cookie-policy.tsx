import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/cookie-policy")({
  head: () =>
    pageHead(
      "Cookie Policy | Vision Dynamic",
      "Read how Vision Dynamic handles cookie policy for its website and digital services.",
      "/cookie-policy",
    ),
  component: Page,
});
function Page() {
  return <LegalPage kind="cookies" />;
}
