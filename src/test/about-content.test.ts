import { describe, expect, it } from "vitest";

import {
  advisors,
  backgroundParagraphs,
  founders,
  missionStatement,
} from "@/content/about";

// The About page renders straight from these values, so the copy Camille
// dictated is asserted here rather than in markup.
describe("About page content", () => {
  it("opens the background on the meaning of the name", () => {
    expect(backgroundParagraphs[0]).toContain("bridge");
    expect(backgroundParagraphs[0]).toContain("Tshiluba");
  });

  it("states the mission as eradicating poverty through circular economies", () => {
    expect(missionStatement).toContain("eradicate poverty in Congo");
    expect(missionStatement).toContain("circular economies");
    expect(missionStatement).toContain("renewable energies");
  });

  it("lists both co-founders with their roles", () => {
    expect(founders.map((f) => `${f.name} — ${f.role}`)).toEqual([
      "Marie-Claire Mutanda Mikobi — Co-founder & CEO",
      "Camille-Louise Kouba Mbayo — Co-founder & CTO",
    ]);
  });

  it("lists the four advisors with their affiliations", () => {
    expect(advisors.map((a) => a.affiliation)).toEqual([
      "Professor, Columbia University",
      "Founder, Pot@maï",
      "Co-Founder, Fraym",
      "Board Member, Nithio",
    ]);
  });

  it("links each co-founder to the LinkedIn profile Camille supplied", () => {
    expect(founders.map((f) => f.url)).toEqual([
      "https://www.linkedin.com/in/marie-claire-mutanda-mbayo-60450531",
      "https://www.linkedin.com/in/cmbayo",
    ]);
  });

  it("gives every advisor the profile link Camille supplied", () => {
    expect(advisors.map((a) => a.url)).toEqual([
      "https://www.linkedin.com/in/thanos-bourtsalas-954b6675",
      "https://www.linkedin.com/in/maguelonne-chevallier-loubelo-232888113",
      "https://www.linkedin.com/in/ben-leo-a02b2112",
      "https://www.linkedin.com/in/queen-chinyere-quinn-1846441",
    ]);
  });
});
