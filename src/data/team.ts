export type TeamMember = {
  name: string;
  position: string;
  image: string;
  homepage?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Justus Bogner",
    position: "Main PI, Assistant Professor",
    image: "/people/justus.jpg",
    homepage: "https://xjreb.github.io/",
  },
  {
    name: "Prof. Dr. Patricia Lago",
    position: "Co-PI, Full Professor",
    image: "/people/patricia.jpeg",
    homepage: "http://patricialago.nl/",
  },
  {
    name: "Hiya Bhatt",
    position: "Project-funded PhD Student",
    image: "/people/hiya.jpg",
    homepage: "https://hiyabhatt.github.io/",
  },
  {
    name: "Aastha Pant",
    position: "Project-funded Postdoctoral Researcher",
    image: "/people/Aastha.jpeg",
    homepage: "https://aasthapant.com/",
  },
  {
    name: "Erica Liu",
    position: "Project-funded Research Assistant",
    image: "/people/erica.jpg",
    homepage: "https://www.linkedin.com/in/erica-yang-liu/",
  },
  {
    name: "Dr. Markus Funke",
    position: "Collaborator, Assistant Professor",
    image: "/people/markus.jpeg",
    homepage: "https://www.linkedin.com/in/markus-t-funke",
  }
];
