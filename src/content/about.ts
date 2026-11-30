/*
 * About page copy and people. The co-founder bios are drafted from the roles
 * Camille gave and still need her wording; the advisor names/titles come from
 * public profiles that need confirming. Profile links are the ones she supplied.
 */

export type Founder = {
  name: string;
  role: string;
  bio: string;
  /** LinkedIn or personal website. */
  url: string;
};

export type Advisor = {
  name: string;
  affiliation: string;
  url: string;
};

export const backgroundParagraphs = [
  "Tshilamba means “bridge” in Tshiluba.",
  "This project came from a deep intention: wanting systemic change in the DRC so that the cycle of violence and abuse can end. It was started by a mother-daughter duo, inspired by a project in Brazzaville, and held together by one aim — to work for the development of Congo.",
];

export const missionStatement =
  "To eradicate poverty in Congo through multiple prongs, including circular economies built around renewable energies.";

export const founders: Founder[] = [
  {
    name: "Marie-Claire Mutanda Mikobi",
    role: "Co-founder & CEO",
    bio: "Marie-Claire co-founded Tshilamba Corp and leads its direction — from the community-based energy model to the partnerships that make it possible.",
    url: "https://www.linkedin.com/in/marie-claire-mutanda-mbayo-60450531",
  },
  {
    name: "Camille-Louise Kouba Mbayo",
    role: "Co-founder & CTO",
    bio: "Camille-Louise co-founded Tshilamba Corp and leads its technology, turning the model into systems that can be built, run and maintained locally.",
    url: "https://www.linkedin.com/in/cmbayo",
  },
];

export const advisors: Advisor[] = [
  {
    name: "Thanos Bourtsalas",
    affiliation: "Professor, Columbia University",
    url: "https://www.linkedin.com/in/thanos-bourtsalas-954b6675",
  },
  {
    name: "Maguelonne Chevallier Loubelo",
    affiliation: "Founder, Pot@maï",
    url: "https://www.linkedin.com/in/maguelonne-chevallier-loubelo-232888113",
  },
  {
    name: "Ben Leo",
    affiliation: "Co-Founder, Fraym",
    url: "https://www.linkedin.com/in/ben-leo-a02b2112",
  },
  {
    name: "Queen Chinyere Quinn",
    affiliation: "Board Member, Nithio",
    url: "https://www.linkedin.com/in/queen-chinyere-quinn-1846441",
  },
];
