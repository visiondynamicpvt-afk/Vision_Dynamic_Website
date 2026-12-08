import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { aboutSchemaGraph, homeSchemaGraph, ORGANIZATION_ID, teamSchemaGraph } from "@/lib/schema";
import { team } from "@/lib/site-data";
import { assets } from "@/lib/assets";
import { pageHead } from "@/lib/seo";

describe("Founder SEO & Schema.org structured data", () => {
  it("exposes both founders with exact designations and descriptive alt text", () => {
    const rajnish = team.find((m) => m.id === "rajnish-chaudhary");
    const pratik = team.find((m) => m.id === "pratik-chaudhary");

    expect(rajnish).toBeDefined();
    expect(rajnish?.role).toBe("CEO & Founder");
    expect(rajnish?.company).toBe("Vision Dynamic Pvt. Ltd.");
    expect(assets.rajnish.alt).toContain("Rajnish Chaudhary");
    expect(assets.rajnish.alt).toContain("CEO & Founder");
    expect(assets.rajnish.alt).toContain("Vision Dynamic Pvt. Ltd.");

    expect(pratik).toBeDefined();
    expect(pratik?.role).toBe("Co-Founder & Lead Full Stack Developer");
    expect(pratik?.company).toBe("Vision Dynamic Pvt. Ltd.");
    expect(assets.pratik.alt).toContain("Pratik Chaudhary");
    expect(assets.pratik.alt).toContain("Co-Founder & Lead Full Stack Developer");
    expect(assets.pratik.alt).toContain("Vision Dynamic Pvt. Ltd.");
  });

  it("emits a single unified Organization entity with both Person founders across /, /team, and /about", () => {
    for (const graph of [homeSchemaGraph(), teamSchemaGraph(), aboutSchemaGraph()]) {
      const nodes = graph["@graph"] as Array<Record<string, unknown>>;
      const orgs = nodes.filter((n) => {
        const t = n["@type"];
        return t === "Organization" || (Array.isArray(t) && t.includes("Organization"));
      });
      expect(orgs).toHaveLength(1);
      expect(orgs[0]?.["@id"]).toBe(ORGANIZATION_ID);
      expect(orgs[0]?.["name"]).toBe("Vision Dynamic Pvt. Ltd.");

      const founders = orgs[0]?.["founder"] as Array<{ "@id": string }>;
      expect(founders).toEqual([
        { "@id": "https://visiondynamic.com.np/team#rajnish-chaudhary" },
        { "@id": "https://visiondynamic.com.np/team#pratik-chaudhary" },
      ]);

      const persons = nodes.filter((n) => n["@type"] === "Person");
      expect(persons).toHaveLength(2);

      const pratik = persons.find((p) => p["name"] === "Pratik Chaudhary");
      expect(pratik?.["jobTitle"]).toBe("Co-Founder & Lead Full Stack Developer");
      expect(pratik?.["worksFor"]).toEqual({ "@id": ORGANIZATION_ID });
      expect(pratik?.["sameAs"]).toContain("https://linkedin.com/in/pratik-chaudhary-web");

      const rajnish = persons.find((p) => p["name"] === "Rajnish Chaudhary");
      expect(rajnish?.["jobTitle"]).toBe("CEO & Founder");
      expect(rajnish?.["worksFor"]).toEqual({ "@id": ORGANIZATION_ID });
      expect(rajnish?.["sameAs"]).toContain("https://www.linkedin.com/in/rajnishchaudhary");
    }
  });

  it("sets canonical URL and explicit indexable robots meta via pageHead", () => {
    const head = pageHead("Leadership & Founders", "Test description", "/team");
    expect(head.links).toEqual([{ rel: "canonical", href: "https://visiondynamic.com.np/team" }]);
    expect(head.meta).toContainEqual({
      name: "robots",
      content: "index, follow, max-image-preview:large",
    });
  });

  it("serializes valid JSON-LD without undefined or circular values", () => {
    const html = renderToStaticMarkup(
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchemaGraph()) }}
      />,
    );
    expect(html).toContain("Pratik Chaudhary");
    expect(html).toContain("Co-Founder & Lead Full Stack Developer");
    expect(html).toContain("Rajnish Chaudhary");
    expect(html).toContain("Vision Dynamic Pvt. Ltd.");
  });
});
