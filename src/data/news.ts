export type NewsItem = {
  date: string;
  title: string;
  description: string;
  href: string;
};

export const newsItems: NewsItem[] = [
  {
    date: "24 Nov 2026",
    title: "NWO awards funding to GAT4ML",
    description:
      "GAT4ML, led by Justus Bogner and Patricia Lago, is among 21 innovative projects funded through NWO's Open Competition Domain Science-M programme.",
    href: "https://www.nwo.nl/en/news/grants-for-twenty-one-innovative-research-projects-in-the-open-competition-domain-science-m-programme",
  },
];
