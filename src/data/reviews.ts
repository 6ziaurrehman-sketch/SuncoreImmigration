export interface ReviewItem {
  id: string;
  quote: string;
  name: string;
  program: string;
  initials: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "pd",
    quote: "Excellent service provided by Suncore Immigration. I applied for my spousal visa by retaining their services and I must say I am pleased with the output.",
    name: "Puneet Dhaliwal",
    program: "Spousal visa",
    initials: "PD",
  },
  {
    id: "aj",
    quote: "I applied for my study permit through this immigration firm which I got. They respond in a fast manner and the whole process was hassle free.",
    name: "Amir Javed",
    program: "Study permit",
    initials: "AJ",
  },
  {
    id: "md",
    quote: "Suncore Immigration was very professional and helped me to get my work visa and their staff was very helpful. Highly recommended.",
    name: "Mark Davidson",
    program: "Work visa",
    initials: "MD",
  },
];
