export type WorkPackage = {
  number: string;
  title: string;
  current: boolean;
  description: string;
};

export const workPackages: WorkPackage[] = [
  {
    number: "1",
    title: "Tactic Synthesis",
    current: true,
    description:
      "In this foundational WP, we will refine and extend the initial catalog of tactics. The goal is to make existing tactics more actionable and to identify new tactics that cover underrepresented life cycle phases and currently popular types of systems, e.g., LLM-based applications.",
  },
  {
    number: "2",
    title: "Tactic Synthesis Support",
    current: true,
    description:
      "To make the iterative and long-lasting activities from WP1 more effective and efficient, we will develop a tool-supported methodology for the continuous synthesis of architectural knowledge. Due to its modular and flexible template-based design, this methodology will be reusable outside of GAT4ML, e.g., to synthesize design patterns for a certain domain. For example, the methodology will support functionality like creating, editing, renaming, and categorizing the curated entities in a consistent manner, while keeping manual efforts minimal.",
  },
  {
    number: "3",
    title: "Tactic Representation & Selection",
    current: false,
    description:
      "While WP2 focuses on tool support for tactic synthesis, WP3 focuses on tool support for tactic browsing and selection. We will develop a tool-supported methodology that enables the convenient browsing of the catalog, with features like filtering and searching. Additionally, the methodology includes functionality to suggest suitable tactics based on contextual attributes, e.g., the used type of ML, use of pre-trained models, quality requirements, or constraints based on programming languages or frameworks. Great emphasis will be placed on the two methodologies being complementary, e.g., synthesized tactics with the tool support from WP2 should be easily importable into the WP3 tool support. The creation of this methodology follows the same process as described in WP2, with the only difference being the involved participants. This time, we will recruit practitioners and researchers interested in using and selecting tactics.",
  },
  {
    number: "4",
    title: "Tactic Evidence Collection",
    current: false,
    description:
      "This work package focuses on accumulating additional evidence about understudied or newly synthesized tactics.",
  },
  {
    number: "5",
    title: "Industry Evaluations",
    current: false,
    description:
      "In the final work package, we will use the created contributions from previous work packages for holistic evaluations in industry.",
  },
];
