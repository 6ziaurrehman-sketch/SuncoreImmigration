export interface GoalProgram {
  id: string;
  title: string;
  description: string;
  actionText: string;
  icon: string;
  link: string;
}

export const GOAL_PROGRAMS: GoalProgram[] = [
  {
    id: "pr",
    title: "Settle permanently",
    description: "Express Entry, Provincial Nominee, Atlantic, Rural and more.",
    actionText: "See PR programs →",
    icon: "/assets/goal/settlePermanently.png",
    link: "#assessment",
  },
  {
    id: "study",
    title: "Study in Canada",
    description: "School selection, admission and your study permit.",
    actionText: "See study options →",
    icon: "/assets/goal/study.png",
    link: "#assessment",
  },
  {
    id: "work",
    title: "Work in Canada",
    description: "Employer-specific, open and graduate work permits.",
    actionText: "See work options →",
    icon: "/assets/goal/work.png",
    link: "#assessment",
  },
  {
    id: "family",
    title: "Sponsor family",
    description: "Spouse, children, parents and grandparents.",
    actionText: "See family options →",
    icon: "/assets/goal/family.png",
    link: "#assessment",
  },
  {
    id: "business",
    title: "Start a business",
    description: "Start-up Visa and provincial business streams.",
    actionText: "See business routes →",
    icon: "/assets/goal/business.png",
    link: "#assessment",
  },
  {
    id: "visit",
    title: "Visitor Visa",
    description: "Visitor visas, documents and naturalization.",
    actionText: "See visitor visa →",
    icon: "/assets/goal/visit.png",
    link: "#assessment",
  },
  {
    id: "asylum",
    title: "Asylum & Refugee",
    description: "In-land refugee claims, IRB hearing defense, and humanitarian protection in Canada.",
    actionText: "See asylum options →",
    icon: "/assets/goal/asylum.png",
    link: "#assessment",
  },
];
