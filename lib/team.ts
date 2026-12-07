export type TeamMember = {
  name: string;
  role: string;
  qualification: string;
  brief: string;
  roleAtVerveVisions: string;
  photo: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Brijesh Kumar Malekopmath",
    role: "Founder",
    qualification: "Masters in Product Design",
    brief:
      "17 years of industry experience, taking projects from concept to final product and market release, with a sharp eye for detail and usability.",
    roleAtVerveVisions:
      "Product planning, ideation, end-to-end execution, user research and user experience, marketing and sales.",
    photo: "/team/brijesh-kumar-malekopmath.jpg",
  },
  {
    name: "Kanta Brijesh",
    role: "Technical Director",
    qualification: "Masters in Computer Science",
    brief:
      "15 years of experience in tech startups, across product design and development, product testing, recruitment, client interfacing and account management.",
    roleAtVerveVisions:
      "Full stack development, product testing, solution architecture, data security and privacy, cloud infrastructure and deployments.",
    photo: "/team/kanta-brijesh.jpg",
  },
];
