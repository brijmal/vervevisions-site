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
    qualification: "MSc in Product Design",
    brief:
      "17 years of industry experience. Has executed projects from concept to final product and market release.",
    roleAtVerveVisions:
      "Product planning, ideation, end-to-end execution, user research and user experience, marketing and sales.",
    photo: "/team/brijesh-kumar-malekopmath.jpg",
  },
  {
    name: "Kanta Brijesh",
    role: "Technical Director",
    qualification: "MSc in Computer Science",
    brief:
      "15 years of experience in a tech startup, across design and development, testing, recruitment, client management and client interfacing.",
    roleAtVerveVisions:
      "Full stack development, product testing, solution architecture, data security and privacy, cloud infrastructure and deployments.",
    photo: "/team/kanta-brijesh.jpg",
  },
];
