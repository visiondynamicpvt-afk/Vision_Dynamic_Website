import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/Forms";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact | Vision Dynamic",
      "Contact Vision Dynamic — Contact office: Putalishadak, Kathmandu (Regd. office: Balaju-16, Kathmandu) for web design, software development and digital services.",
      "/contact",
    ),
  component: Page,
});

function Page() {
  return (
    <main className="content-page">
      <ContactSection standalone />
    </main>
  );
}
