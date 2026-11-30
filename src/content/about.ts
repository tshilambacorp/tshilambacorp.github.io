/*
 * About page copy and people. Values are placeholders until Camille confirms
 * them: the co-founder bios are drafted from the roles she gave, the co-founder
 * profile links are still empty, and the advisor names/links come from public
 * profiles that need confirming.
 */

export type Founder = {
  name: string;
  role: string;
  bio: string;
  /** Empty until the co-founder's own LinkedIn (or website) link is provided. */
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
    url: "",
  },
  {
    name: "Camille-Louise Kouba Mbayo",
    role: "Co-founder & CTO",
    bio: "Camille-Louise co-founded Tshilamba Corp and leads its technology, turning the model into systems that can be built, run and maintained locally.",
    url: "",
  },
];

export const advisors: Advisor[] = [
  {
    name: "Thanos Bourtsalas",
    affiliation: "Professor, Columbia University",
    url: "https://sps.columbia.edu/person/thanos-bourtsalas-phd",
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
