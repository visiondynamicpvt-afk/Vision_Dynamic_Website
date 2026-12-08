import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/site/CaseStudy";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/work_/hotel-grill-durbar")({
  head: () =>
    pageHead(
      "Hotel Grill Durbar Case Study | Vision Dynamic",
      "Explore Vision Dynamic’s hospitality website for Hotel Grill Durbar, built with React, Firebase and Tailwind CSS.",
      "/work/hotel-grill-durbar",
    ),
  component: CaseStudy,
});
