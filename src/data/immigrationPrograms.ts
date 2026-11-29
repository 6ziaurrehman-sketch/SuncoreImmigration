export interface ImmigrationProgram {
  slug: string;
  category?: "immigrate" | "business" | "study" | "services" | "sponsorship" | "asylum";
  title: string;
  shortTitle: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: string;
  subtitle: string;
  snapshot: {
    programType: string;
    processingRoute: string;
    minLanguageCLB: string;
    workExperience: string;
    settlementFunds: string;
  };
  introParagraphs: string[];
  keyHighlights: string[];
  requirements: {
    title: string;
    description: string;
    points: string[];
  }[];
  processSteps: {
    step: string;
    title: string;
    desc: string;
  }[];
  additionalSections?: {
    title: string;
    content: string;
    list?: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const IMMIGRATION_PROGRAMS: Record<string, ImmigrationProgram> = {
  "permanent-residence": {
    slug: "permanent-residence",
    title: "Permanent Residence in Canada",
    shortTitle: "Permanent Residence",
    badge: "Direct Residency",
    metaTitle: "Canada Permanent Residence (PR) Guide 2026 | Requirements & Pathways",
    metaDescription:
      "Complete guide to Canadian Permanent Residence. Learn PR requirements, medical exams, police certificates, family sponsorship class, social benefits, and residency obligations.",
    keywords: [
      "Canada permanent residence",
      "Canada PR requirements",
      "PR card Canada",
      "IRCC medical exam",
      "Canada police clearance",
      "Family sponsorship Canada",
      "Canada PR benefits",
    ],
    headline: "Canada Permanent Residence",
    subtitle:
      "Your complete pathway to living, studying, and working anywhere in Canada with full social benefits and a direct route to Canadian citizenship.",
    snapshot: {
      programType: "Permanent Residency Status",
      processingRoute: "Express Entry / PNP / Family Class",
      minLanguageCLB: "Varies by specific stream (CLB 4 to 7)",
      workExperience: "1 to 2 years skilled experience (or Family Sponsorship)",
      settlementFunds: "Required (except CEC and valid job offers)",
    },
    introParagraphs: [
      "A permanent resident is someone who has been granted permanent resident status in Canada but does not have Canadian citizenship. Obtaining your Canadian Permanent Resident (PR) card depends on your chosen application route and eligibility profile.",
      "To retain your Canadian PR status, you must meet the residency obligation: staying in Canada for at least 730 days (consecutive or non-consecutive) within the last five years.",
    ],
    keyHighlights: [
      "Live, work, or study anywhere in any province or territory across Canada.",
      "Receive universal Canadian healthcare coverage and provincial social benefits.",
      "Protected by the Canadian Charter of Rights and Freedoms.",
      "Direct pathway to apply for Canadian Citizenship after 3 years.",
    ],
    requirements: [
      {
        title: "Medical Examination",
        description:
          "All applicants and their immediate family members (spouse, dependent children) must complete a comprehensive medical examination.",
        points: [
          "Must be conducted by an IRCC-approved Panel Physician.",
          "Must have been conducted within the past 12 months prior to decision.",
          "Applies to all immediate family members, even if they are not accompanying the applicant immediately.",
        ],
      },
      {
        title: "Police Certificates & Clearances",
        description:
          "Background clearances to ensure criminal admissibility into Canada.",
        points: [
          "Required for the primary applicant and any immediate family member aged 18 or older.",
          "Needed for every country where you have lived consecutively for 6 months or more in the past 10 years or since turning 18.",
          "Certificate from your current country of residence must be issued within 6 months of application submission.",
          "If unavailable, a formal written explanation with supporting documentation must be provided.",
        ],
      },
      {
        title: "Certified Document Translation",
        description:
          "Official translation protocols for all non-English or non-French documents.",
        points: [
          "Must be translated by a certified Canadian translator or accompanied by a formal affidavit sworn before an authorized legal official.",
          "Translations cannot be conducted by the applicant or any family member.",
          "Must include certified copies of the original source documents alongside the translations.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Profile Assessment",
        desc: "Evaluate your age, education, language scores, and experience to pick the best PR route.",
      },
      {
        step: "02",
        title: "Document Preparation",
        desc: "Gather medical records, police clearance certificates, ECA, and official translations.",
      },
      {
        step: "03",
        title: "Application Submission",
        desc: "Submit your comprehensive application through Express Entry, PNP, or Family Class.",
      },
      {
        step: "04",
        title: "PR Card Issuance",
        desc: "Receive your Confirmation of Permanent Residence (COPR) and initial Canadian PR card.",
      },
    ],
    additionalSections: [
      {
        title: "Family Class Sponsorship",
        content:
          "Canadian citizens and permanent residents can sponsor eligible family members living abroad to join them in Canada:",
        list: [
          "Spouse, common-law partner, or conjugal partner",
          "Dependent children (under 22 years of age)",
          "Parents and grandparents (including Super Visa pathways)",
          "Brothers, sisters, nephews, nieces, or grandchildren if orphaned and under 18",
          "Adopted children under 18 years of age",
          "Lonely relative provision: sponsor one relative of any age if you have no other eligible family",
        ],
      },
    ],
    faqs: [
      {
        question: "How long is a Canadian PR card valid for?",
        answer:
          "A Canadian Permanent Resident card is typically valid for 5 years. You must physically reside in Canada for at least 730 days within that 5-year period to maintain your status.",
      },
      {
        question: "Can I sponsor my parents if I am a Permanent Resident?",
        answer:
          "Yes. Canadian permanent residents and citizens can sponsor their parents and grandparents through the Parents and Grandparents Program (PGP) or apply for a multi-entry Super Visa.",
      },
      {
        question: "What is the difference between Canadian PR and Canadian Citizenship?",
        answer:
          "Permanent residents enjoy almost all social benefits, healthcare, and employment rights as citizens, but cannot vote in Canadian elections or hold Canadian passports. After 3 years (1,095 days) of living in Canada as a PR, you can apply for Canadian Citizenship.",
      },
    ],
  },

  "express-entry": {
    slug: "express-entry",
    title: "Express Entry System Canada",
    shortTitle: "Express Entry",
    badge: "Fast-Track Economic PR",
    metaTitle: "Express Entry Canada 2026 | CRS Points, Pool & ITA Guide",
    metaDescription:
      "Comprehensive Express Entry guide. Calculate CRS scores, understand the EE pool, LMIA-backed job offers, category draws, and how to receive an Invitation to Apply (ITA).",
    keywords: [
      "Express Entry Canada",
      "CRS score calculator",
      "Invitation to Apply ITA",
      "Express Entry pool",
      "Comprehensive Ranking System",
      "LMIA job offer",
      "IRCC Express Entry draws",
    ],
    headline: "Canada Express Entry",
    subtitle:
      "Canada's flagship online system for managing economic permanent residency applications for skilled workers with competitive CRS rankings.",
    snapshot: {
      programType: "Federal Economic Immigration Management",
      processingRoute: "FSWP / CEC / FSTP",
      minLanguageCLB: "CLB 7 for FSWP/CEC; CLB 5/4 for FSTP",
      workExperience: "Minimum 1 year continuous skilled experience",
      settlementFunds: "Required unless currently authorized to work with valid offer",
    },
    introParagraphs: [
      "Express Entry is the streamlined application management system created by Immigration, Refugees and Citizenship Canada (IRCC) to select skilled candidates seeking permanent residence under economic programs.",
      "Eligible candidates submit an online profile, enter the Express Entry pool, and are ranked using the points-based Comprehensive Ranking System (CRS). High-scoring profiles are periodically issued an Invitation to Apply (ITA) for Canadian permanent residence.",
    ],
    keyHighlights: [
      "Fast processing times typically within 6 months of complete application submission.",
      "Invitations issued regularly through general, provincial nominee, and category-based draws.",
      "Job offers are not mandatory to enter the pool, but a valid LMIA offer adds significant CRS points.",
      "Earn up to 600 bonus points with a Provincial Nomination.",
    ],
    requirements: [
      {
        title: "Express Entry Profile Creation",
        description: "Initial criteria to qualify for entry into the candidate pool.",
        points: [
          "Complete an approved English (IELTS/CELPIP) or French (TEF/TCF) language test.",
          "Attain an Educational Credential Assessment (ECA) for foreign degrees.",
          "Meet the minimum eligibility criteria of at least one underlying program (FSWP, CEC, or FSTP).",
        ],
      },
      {
        title: "Comprehensive Ranking System (CRS)",
        description: "Points assigned out of a maximum 1,200 points based on four core pillars.",
        points: [
          "Human Capital: Age, education level, language proficiency, and Canadian work experience.",
          "Spouse / Common-Law Partner Factors: Spouse's education, language, and Canadian work experience.",
          "Skill Transferability: Combinations of post-secondary education, language ability, and foreign experience.",
          "Additional Points: Provincial nomination (+600), arranged employment (+50 to +200), French skills (+50), Canadian education (+15 to +30), or Canadian siblings (+15).",
        ],
      },
      {
        title: "Post-ITA Verification & 60-Day Deadline",
        description: "Submitting your final permanent residence application once invited.",
        points: [
          "Submit complete police clearances and upfront medical examination records.",
          "Upload verified work reference letters, pay stubs, and proof of settlement funds.",
          "Must submit the full electronic application for permanent residence (eAPR) within 60 calendar days.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Check Eligibility",
        desc: "Take language tests and receive your foreign educational credential assessment (ECA).",
      },
      {
        step: "02",
        title: "Submit Profile",
        desc: "Create your IRCC profile, enter the candidate pool, and receive your baseline CRS score.",
      },
      {
        step: "03",
        title: "Receive ITA",
        desc: "When IRCC conducts an Express Entry draw meeting your CRS score, you receive an ITA.",
      },
      {
        step: "04",
        title: "Submit eAPR within 60 Days",
        desc: "Upload all supporting documents, background verifications, and pay government fees.",
      },
    ],
    additionalSections: [
      {
        title: "CRS Score Maximization Strategies",
        content:
          "At Suncore Immigration, our licensed RCIC team specializes in helping clients systematically increase their CRS scores through targeted strategies:",
        list: [
          "Re-taking language exams to hit the coveted CLB 9 threshold (bonus transferability points)",
          "Securing a Provincial Nomination for an immediate +600 points boost",
          "Claiming points for second official language proficiency in French",
          "Strategically planning Canadian work experience or accredited credentials",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a Canadian job offer to apply for Express Entry?",
        answer:
          "No, a job offer is not mandatory to enter the Express Entry pool or receive an ITA. However, a valid LMIA-approved job offer provides an additional 50 to 200 CRS points.",
      },
      {
        question: "How long does an Express Entry profile remain valid?",
        answer:
          "An Express Entry profile remains active in the pool for 12 months from the date of submission. If you do not receive an ITA within 12 months, you can simply re-submit a new profile.",
      },
      {
        question: "What is an Invitation to Apply (ITA)?",
        answer:
          "An ITA is an official invitation from IRCC allowing you to submit a formal application for Canadian permanent residency. Once issued, you have exactly 60 calendar days to submit your complete application.",
      },
    ],
  },

  "federal-skilled-worker-program": {
    slug: "federal-skilled-worker-program",
    title: "Federal Skilled Worker Program (FSWP)",
    shortTitle: "Federal Skilled Worker",
    badge: "For International Professionals",
    metaTitle: "Federal Skilled Worker Program (FSWP) Canada 2026 | Eligibility & Points",
    metaDescription:
      "Detailed guide to Canada's Federal Skilled Worker Program (FSWP). Review the 67-point grid, NOC skill requirements, settlement funds, and application steps.",
    keywords: [
      "Federal Skilled Worker Program",
      "FSWP Canada",
      "FSW 67 points grid",
      "Express Entry FSWP",
      "NOC TEER categories",
      "Proof of funds Canada FSW",
      "Immigrate to Canada as professional",
    ],
    headline: "Federal Skilled Worker Program",
    subtitle:
      "Designed for skilled professionals abroad with university degrees, foreign work experience, and high language proficiency seeking permanent residency in Canada.",
    snapshot: {
      programType: "Federal Economic Stream (Express Entry)",
      processingRoute: "Express Entry Selection",
      minLanguageCLB: "Minimum CLB 7 in all four abilities",
      workExperience: "1 year continuous skilled work in past 10 years",
      settlementFunds: "Mandatory unless authorized to work in Canada with job offer",
    },
    introParagraphs: [
      "The Federal Skilled Worker Program (FSWP) is Canada's premier economic immigration program for foreign nationals who possess the education, professional skillset, and foreign work experience necessary to contribute to the Canadian economy.",
      "Managed under the Express Entry system, candidates must first score at least 67 points on the FSWP 6-factor selection grid before entering the Express Entry pool to compete based on their CRS score.",
    ],
    keyHighlights: [
      "No Canadian work experience or Canadian study is required to qualify.",
      "A Canadian job offer is not required to apply or be selected.",
      "Includes managerial, professional, and technical occupations under NOC TEER 0, 1, 2, or 3.",
      "Allows successful applicants to immigrate directly as permanent residents with their spouses and children.",
    ],
    requirements: [
      {
        title: "Skilled Work Experience",
        description: "Strict work history criteria recognized by IRCC.",
        points: [
          "At least 1 continuous year (1,560 hours total / 30 hours per week) of full-time paid work (or equal part-time).",
          "Must have been completed within the last 10 years before applying.",
          "Must fall under National Occupational Classification (NOC) TEER 0, 1, 2, or 3.",
        ],
      },
      {
        title: "Language Proficiency",
        description: "Rigorous testing in either English or French.",
        points: [
          "Minimum Canadian Language Benchmark (CLB) 7 across all four language abilities: Reading, Writing, Listening, and Speaking.",
          "Accepted tests include IELTS General Training, CELPIP-G, TEF Canada, or TCF Canada.",
          "Test results must be less than 2 years old on the date of application.",
        ],
      },
      {
        title: "Education & Settlement Funds",
        description: "Academic verification and financial self-sufficiency.",
        points: [
          "Canadian secondary or post-secondary degree, or a foreign credential verified via an Educational Credential Assessment (ECA).",
          "Proof of sufficient unencumbered settlement funds scaled to family size, updated annually by IRCC.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "FSWP 67-Point Assessment",
        desc: "Verify you meet the 67-point baseline across age, education, language, experience, and adaptability.",
      },
      {
        step: "02",
        title: "Language & ECA",
        desc: "Complete IELTS/CELPIP and obtain your WES or credential evaluation report.",
      },
      {
        step: "03",
        title: "Enter the EE Pool",
        desc: "Publish your profile to the Express Entry pool and track federal invitation cutoffs.",
      },
      {
        step: "04",
        title: "Receive ITA & Land in Canada",
        desc: "Submit your PR dossier, complete medicals, receive your COPR, and land in Canada as a permanent resident.",
      },
    ],
    faqs: [
      {
        question: "What is the 67-point pass mark for FSWP?",
        answer:
          "The 67-point grid evaluates applicants on 6 factors: language skills (up to 28), education (up to 25), work experience (up to 15), age (up to 12), arranged employment in Canada (up to 10), and adaptability (up to 10). You must achieve 67 out of 100 to qualify for FSWP.",
      },
      {
        question: "Can self-employed foreign experience count for FSWP?",
        answer:
          "Yes, self-employed foreign work experience is eligible under FSWP provided it was continuous, skilled (TEER 0/1/2/3), paid, and properly substantiated with tax filings, client contracts, and reference letters.",
      },
      {
        question: "Do I have to live in a specific province under FSWP?",
        answer:
          "No, FSWP permanent residents have federal status and can live, work, and settle in any province or territory in Canada, except Quebec (which operates its own immigration system).",
      },
    ],
  },

  "canadian-experience-class": {
    slug: "canadian-experience-class",
    title: "Canadian Experience Class (CEC)",
    shortTitle: "Canadian Experience Class",
    badge: "For Temporary Workers & Graduates",
    metaTitle: "Canadian Experience Class (CEC) 2026 | Eligibility, Requirements & CRS",
    metaDescription:
      "Guide to the Canadian Experience Class (CEC). Learn Canadian work experience rules, NOC TEER categories, language benchmarks, and how to transition to PR.",
    keywords: [
      "Canadian Experience Class",
      "CEC Canada",
      "Post graduate work permit PR",
      "Canadian work experience",
      "CEC requirements",
      "Express Entry CEC",
      "PGWP to PR",
    ],
    headline: "Canadian Experience Class",
    subtitle:
      "The premier pathway for temporary foreign workers and international student graduates with Canadian work experience transitioning to Permanent Residence.",
    snapshot: {
      programType: "Federal Economic Stream (Express Entry)",
      processingRoute: "Express Entry Selection",
      minLanguageCLB: "CLB 7 (TEER 0/1) or CLB 5 (TEER 2/3)",
      workExperience: "12 months authorized Canadian skilled experience in last 3 years",
      settlementFunds: "Not required (Exempt from settlement funds requirement)",
    },
    introParagraphs: [
      "Launched in 2008, the Canadian Experience Class (CEC) is tailored for skilled individuals who already have recent Canadian work experience and are seeking to build their permanent future in Canada.",
      "Because candidates have already integrated into Canadian workplaces and communities, CEC applicants enjoy favorable CRS point profiles, expedited processing, and are fully exempt from settlement fund requirements.",
    ],
    keyHighlights: [
      "Zero settlement funds required—no bank balance verification needed.",
      "High CRS ranking due to valuable Canadian work experience points.",
      "Work experience can be non-continuous, provided it totals at least 1,560 hours.",
      "Frequently targeted in dedicated CEC Express Entry rounds of invitations.",
    ],
    requirements: [
      {
        title: "Qualifying Canadian Work Experience",
        description: "Authorized employment physically performed within Canada.",
        points: [
          "At least 12 months of full-time (or equal part-time) skilled work experience in Canada in the 3 years before applying.",
          "Must be gained with proper IRCC legal work authorization (e.g., PGWP, LMIA work permit, Spousal Open Work Permit).",
          "Work done while enrolled in full-time studies (e.g., student co-op or on-campus jobs) does not count towards CEC.",
          "Self-employment and unauthorized work are strictly ineligible.",
        ],
      },
      {
        title: "NOC TEER Skill Classification",
        description: "Eligible occupational categories recognized under CEC.",
        points: [
          "NOC TEER 0: Management occupations",
          "NOC TEER 1: Professional occupations typically requiring university degrees",
          "NOC TEER 2 & 3: Technical occupations and skilled trades typically requiring college diplomas or apprenticeships",
        ],
      },
      {
        title: "Language Proficiency Benchmarks",
        description: "Tiered language requirements based on occupational skill level.",
        points: [
          "CLB 7 in all four abilities for NOC TEER 0 and TEER 1 jobs.",
          "CLB 5 in all four abilities for NOC TEER 2 and TEER 3 jobs.",
          "Approved tests: IELTS General Training, CELPIP-G, TEF Canada, or TCF Canada.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Complete 1 Year Canadian Work",
        desc: "Accumulate 1,560 hours of authorized skilled work experience on a valid Canadian permit.",
      },
      {
        step: "02",
        title: "Take Language Exam",
        desc: "Obtain CLB 7 (for TEER 0/1) or CLB 5 (for TEER 2/3) in English or French.",
      },
      {
        step: "03",
        title: "Create Express Entry Profile",
        desc: "Enter the pool with elevated CRS points from your Canadian education and work experience.",
      },
      {
        step: "04",
        title: "ITA & Fast-Track PR",
        desc: "Receive your invitation and submit your eAPR with streamlined verification.",
      },
    ],
    additionalSections: [
      {
        title: "Ineligibility Conditions for CEC",
        content: "You cannot apply under the Canadian Experience Class if you are:",
        list: [
          "A refugee claimant currently awaiting an immigration decision in Canada",
          "Working in Canada without proper legal temporary resident authorization",
          "Counting work experience accumulated while on full-time student status",
          "Self-employed in Canada or working as an unauthorized business visitor",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I apply for CEC while on a Post-Graduation Work Permit (PGWP)?",
        answer:
          "Yes! This is the most common and successful route. Once you complete 12 months of full-time skilled work on your PGWP, you become immediately eligible for CEC.",
      },
      {
        question: "Does my 12 months of Canadian work have to be continuous?",
        answer:
          "No, unlike the Federal Skilled Worker Program, Canadian Experience Class allows your 12 months (1,560 hours) of skilled work to be non-continuous, as long as it was completed within the past 3 years.",
      },
      {
        question: "Do CEC applicants need to show proof of settlement funds?",
        answer:
          "No. All applicants qualifying under the Canadian Experience Class are completely exempt from IRCC settlement funds requirements.",
      },
    ],
  },

  "federal-skilled-trades-program": {
    slug: "federal-skilled-trades-program",
    title: "Federal Skilled Trades Program (FSTP)",
    shortTitle: "Federal Skilled Trades",
    badge: "For Certified Tradespeople",
    metaTitle: "Federal Skilled Trades Program (FSTP) Canada 2026 | Trades PR Guide",
    metaDescription:
      "Guide to the Federal Skilled Trades Program (FSTP). Learn trade eligibility, NOC groups 72/73/632/82/92, language criteria, and Canadian certificate of qualification.",
    keywords: [
      "Federal Skilled Trades Program",
      "FSTP Canada",
      "Canada skilled trades PR",
      "NOC trades Canada",
      "Red Seal certificate Canada",
      "LMIA job offer trades",
      "Trades Express Entry",
    ],
    headline: "Federal Skilled Trades Program",
    subtitle:
      "A dedicated Express Entry pathway allowing qualified, certified tradespeople from around the world to immigrate permanently to Canada.",
    snapshot: {
      programType: "Federal Economic Stream (Express Entry)",
      processingRoute: "Express Entry Selection",
      minLanguageCLB: "CLB 5 (Speaking/Listening), CLB 4 (Reading/Writing)",
      workExperience: "2 years full-time skilled trade experience in last 5 years",
      settlementFunds: "Required unless working in Canada with a valid job offer",
    },
    introParagraphs: [
      "Canada experiences high demand for skilled trade professionals across construction, electrical, mechanical, industrial, and culinary sectors. The Federal Skilled Trades Program (FSTP) offers a streamlined immigration route specifically designed for qualified tradespeople.",
      "FSTP features more accessible language benchmarks than academic streams, prioritizing hands-on certified vocational experience and valid Canadian job offers or provincial trade certifications.",
    ],
    keyHighlights: [
      "Lower language proficiency requirement (CLB 5 speaking/listening, CLB 4 reading/writing).",
      "No mandatory post-secondary university degree required.",
      "Work experience can be continuous or non-continuous within the last 5 years.",
      "Dedicated category-based Express Entry draws for skilled trades.",
    ],
    requirements: [
      {
        title: "Qualified Trade Experience",
        description: "Substantial vocational background in an eligible trade.",
        points: [
          "At least 2 years of full-time (or equal part-time) work experience in a skilled trade in the last 5 years.",
          "Must have been completed after obtaining the relevant trade credential or licence in your country.",
          "Must demonstrate you performed all primary duties and substantial duties under the corresponding NOC code.",
        ],
      },
      {
        title: "Job Offer or Certificate of Qualification",
        description: "Must fulfill at least ONE of the following two mandatory conditions:",
        points: [
          "A full-time, non-seasonal job offer of at least 1 year from up to two Canadian employers, supported by a positive LMIA.",
          "OR a formal Certificate of Qualification in your skilled trade issued by an official Canadian provincial or territorial regulatory apprenticeship body.",
        ],
      },
      {
        title: "Eligible NOC Major Groups",
        description: "Occupations recognized under the Federal Skilled Trades Program:",
        points: [
          "Major Group 72: Industrial, electrical, and construction trades",
          "Major Group 73: Maintenance and equipment operation trades",
          "Major Groups 632 and 633: Chefs, professional cooks, butchers, and bakers",
          "Major Group 82: Supervisors and technical occupations in natural resources, agriculture, and production",
          "Major Group 92: Processing, manufacturing, utilities supervisors, and central control operators",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Verify Trade Credentials",
        desc: "Confirm your 2 years of trade experience and assess your trade against Canadian standards.",
      },
      {
        step: "02",
        title: "Job Offer or Provincial Licence",
        desc: "Secure an LMIA job offer or complete Canadian provincial trade qualification examinations.",
      },
      {
        step: "03",
        title: "Language Testing",
        desc: "Pass IELTS or CELPIP with CLB 5 in speaking/listening and CLB 4 in reading/writing.",
      },
      {
        step: "04",
        title: "Submit Profile & Obtain PR",
        desc: "Enter Express Entry and accept targeted trades draws to receive your ITA.",
      },
    ],
    faqs: [
      {
        question: "What is a Canadian Certificate of Qualification for trades?",
        answer:
          "It is an official certification issued by a provincial apprenticeship authority (such as Skilled Trades Ontario or SkilledTradesBC) confirming you have passed the provincial trade exam and are certified to practice that trade in that province.",
      },
      {
        question: "Can two Canadian employers combine to make a job offer for FSTP?",
        answer:
          "Yes! FSTP uniquely allows a valid job offer to be issued by up to two different Canadian employers, provided both offers are continuous, full-time, and total at least 30 hours per week for at least 1 year.",
      },
      {
        question: "Are chefs and bakers eligible under the Federal Skilled Trades Program?",
        answer:
          "Yes. NOC Major Groups 632 and 633 specifically include chefs, specialized cooks, commercial butchers, and artisanal bakers as recognized trades.",
      },
    ],
  },

  "provincial-nominee-program": {
    slug: "provincial-nominee-program",
    title: "Provincial Nominee Program (PNP)",
    shortTitle: "Provincial Nominee Program",
    badge: "600 CRS Points Boost",
    metaTitle: "Canada Provincial Nominee Program (PNP) 2026 | Streams, OINP, AAIP & BC PNP",
    metaDescription:
      "Comprehensive Provincial Nominee Program (PNP) guide. Learn how provinces nominate workers, difference between Express Entry & Non-Express Entry streams, and earn 600 CRS points.",
    keywords: [
      "Provincial Nominee Program",
      "PNP Canada",
      "OINP Ontario",
      "AAIP Alberta",
      "BC PNP",
      "PNP 600 points",
      "Express Entry PNP stream",
      "Non express entry PNP",
    ],
    headline: "Provincial Nominee Program",
    subtitle:
      "Provinces and territories across Canada nominate skilled workers, international graduates, and entrepreneurs tailored to their unique economic and labor needs.",
    snapshot: {
      programType: "Provincial / Territorial Economic Streams",
      processingRoute: "Enhanced (Express Entry) & Base (Non-EE)",
      minLanguageCLB: "Stream-dependent (CLB 4 to CLB 7+)",
      workExperience: "1 to 2 years relevant experience or provincial degree",
      settlementFunds: "Required by most provinces unless employed locally",
    },
    introParagraphs: [
      "The Provincial Nominee Program (PNP) allows Canadian provinces and territories to nominate foreign nationals who have the education, skills, and work experience needed to contribute immediately to their local economies.",
      "A Provincial Nomination is the single most valuable credential in Canadian immigration: an 'Enhanced' Express Entry nomination grants an automatic 600 additional CRS points, virtually guaranteeing an Invitation to Apply for Permanent Residence.",
    ],
    keyHighlights: [
      "Earn an automatic +600 CRS points with an Express Entry-aligned provincial nomination.",
      "Customized streams for tech workers, healthcare workers, skilled trades, and local graduates.",
      "Base (Non-Express Entry) streams available for candidates who do not qualify for Express Entry.",
      "Covers 11 participating provinces and territories across Canada.",
    ],
    requirements: [
      {
        title: "Nomination Certificate Criteria",
        description: "Every province regulates its own immigration quotas and criteria.",
        points: [
          "Demonstrate authentic intention to permanently reside and settle in the nominating province.",
          "Meet the educational, language, and employment thresholds established by that specific provincial stream.",
          "Possess a verified provincial Nomination Certificate accepted by IRCC.",
        ],
      },
      {
        title: "Express Entry Stream (Enhanced PNP)",
        description: "Fast-track online processing linked directly to IRCC.",
        points: [
          "Candidate creates an Express Entry profile and indicates interest in target provinces.",
          "Province reviews the candidate pool and issues a Notification of Interest (NOI).",
          "Upon approval of nomination, the candidate receives +600 points in their Express Entry profile.",
        ],
      },
      {
        title: "Non-Express Entry Stream (Base PNP)",
        description: "Paper-based or provincial portal application route.",
        points: [
          "Apply directly to the provincial government through their independent portal.",
          "Once nominated, submit a federal permanent residency application through the IRCC Non-Express Entry portal.",
          "Must pass all federal health, police, and admissibility security checks.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Identify Target Province",
        desc: "Match your NOC code, education, and language levels with current provincial in-demand lists.",
      },
      {
        step: "02",
        title: "Submit Provincial EOI",
        desc: "Submit an Expression of Interest to programs like OINP, AAIP, BC PNP, SINP, or MPNP.",
      },
      {
        step: "03",
        title: "Receive Nomination",
        desc: "Receive your official provincial nomination certificate and claim 600 CRS points.",
      },
      {
        step: "04",
        title: "Federal PR Approval",
        desc: "IRCC issues your Invitation to Apply, leading to your final Canadian PR visa.",
      },
    ],
    additionalSections: [
      {
        title: "Major Canadian Provincial Nominee Programs",
        content: "Suncore Immigration actively assists clients across all major provincial streams:",
        list: [
          "Ontario Immigrant Nominee Program (OINP) – Human Capital Priorities & Tech Draws",
          "Alberta Advantage Immigration Program (AAIP) – Accelerated Tech Pathway & Rural Streams",
          "British Columbia Provincial Nominee Program (BC PNP) – Skills Immigration & Healthcare Streams",
          "Saskatchewan Immigrant Nominee Program (SINP) – International Skilled Worker Streams",
          "Manitoba Provincial Nominee Program (MPNP) – Skilled Workers in Manitoba & Overseas",
        ],
      },
    ],
    faqs: [
      {
        question: "How many points does a Provincial Nomination give in Express Entry?",
        answer:
          "An enhanced Provincial Nomination adds 600 CRS points to your Express Entry profile, which virtually guarantees an Invitation to Apply in the very next Express Entry draw.",
      },
      {
        question: "Do I have to live in the province that nominated me?",
        answer:
          "Yes. Under section 6 of the Canadian Charter of Rights, you commit to settling and contributing to the economy of the nominating province. Moving immediately upon landing can jeopardize your PR status or future citizenship application.",
      },
      {
        question: "Can I apply for PNP without a Canadian job offer?",
        answer:
          "Yes! Several streams—such as Ontario's Human Capital Priorities, Saskatchewan's In-Demand Occupation and Express Entry streams, and Alberta's Express Entry stream—frequently nominate candidates directly without requiring a job offer.",
      },
    ],
  },

  "atlantic-immigration-program": {
    slug: "atlantic-immigration-program",
    title: "Atlantic Immigration Program (AIP)",
    shortTitle: "Atlantic Immigration",
    badge: "Employer-Driven Pathway",
    metaTitle: "Atlantic Immigration Program (AIP) 2026 | New Brunswick, Nova Scotia & PEI",
    metaDescription:
      "Guide to the Atlantic Immigration Program (AIP). Immigrate to New Brunswick, Nova Scotia, PEI, or Newfoundland with designated employer job offers and fast PR.",
    keywords: [
      "Atlantic Immigration Program",
      "AIP Canada",
      "Nova Scotia immigration",
      "New Brunswick PNP",
      "AIP designated employer",
      "Prince Edward Island immigration",
      "Newfoundland immigration",
    ],
    headline: "Atlantic Immigration Program",
    subtitle:
      "A dedicated, employer-driven immigration pathway designed to attract skilled foreign workers and international graduates to Canada's four vibrant Atlantic provinces.",
    snapshot: {
      programType: "Federal-Provincial Employer Driven Program",
      processingRoute: "Direct IRCC Electronic PR Stream",
      minLanguageCLB: "CLB 5 for TEER 0/1/2/3; CLB 4 for TEER 4",
      workExperience: "1 year relevant experience (Waived for Atlantic graduates)",
      settlementFunds: "Very low settlement funds requirement (approx 12.5% of LICO)",
    },
    introParagraphs: [
      "The Atlantic Immigration Program (AIP) provides a direct permanent residency route for skilled individuals and international student graduates who want to live and work in one of Canada's four Atlantic provinces: New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland and Labrador.",
      "Unlike traditional programs, AIP is an employer-driven initiative where candidates receive a full settlement plan and provincial endorsement, making the transition seamless for newcomers and their families.",
    ],
    keyHighlights: [
      "No LMIA required from the employer (designated employers are LMIA-exempt under AIP).",
      "Work experience completely waived for international graduates of Atlantic Canadian institutions.",
      "Low language thresholds (CLB 4 or CLB 5 depending on job classification).",
      "Option to obtain a temporary work permit while your PR application is being finalized.",
    ],
    requirements: [
      {
        title: "Designated Employer Job Offer",
        description: "The cornerstone requirement of the Atlantic Immigration Program.",
        points: [
          "Must hold a genuine, full-time, non-seasonal job offer from an officially designated Atlantic employer.",
          "Must be supported by a Provincial Certificate of Endorsement confirming the employer completed an approved needs assessment and settlement plan.",
          "The employer does not need to apply for an LMIA.",
        ],
      },
      {
        title: "Work Experience or Atlantic Education",
        description: "Dual qualification streams for workers and students.",
        points: [
          "Skilled Workers: At least 1 year (1,560 hours) of paid work experience in NOC TEER 0, 1, 2, 3, or 4 in the past 5 years.",
          "International Graduates: 2-year post-secondary credential from a recognized publicly funded Atlantic institution, having lived in the province for at least 16 months in the 24 months prior to graduation.",
        ],
      },
      {
        title: "Language & Settlement Funds",
        description: "Accessible language and financial criteria.",
        points: [
          "CLB 5 for NOC TEER 0, 1, 2, and 3; CLB 4 for NOC TEER 4.",
          "Show proof of modest settlement funds (approximately 12.5% of the standard LICO benchmark) unless already living and working in Canada.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Secure Designated Job Offer",
        desc: "Receive an eligible full-time job offer from an officially designated Atlantic Canadian employer.",
      },
      {
        step: "02",
        title: "Settlement Plan & Endorsement",
        desc: "Complete a settlement needs assessment and obtain your formal Provincial Certificate of Endorsement.",
      },
      {
        step: "03",
        title: "Optional Work Permit",
        desc: "Apply for an employer-specific, LMIA-exempt work permit to begin working in Canada immediately.",
      },
      {
        step: "04",
        title: "Submit PR to IRCC",
        desc: "Submit your final permanent residency application online to IRCC with provincial endorsement.",
      },
    ],
    faqs: [
      {
        question: "Which four provinces participate in AIP?",
        answer:
          "The four participating Atlantic provinces are Nova Scotia, New Brunswick, Prince Edward Island (PEI), and Newfoundland and Labrador.",
      },
      {
        question: "Does the employer need an LMIA for the Atlantic Immigration Program?",
        answer:
          "No! Employers designated under the Atlantic Immigration Program do not need to apply for or prove an LMIA, significantly shortening the hiring timeline.",
      },
      {
        question: "Can I move to Ontario or Alberta after arriving through AIP?",
        answer:
          "Candidates accepted under AIP must have a genuine intention to reside in the Atlantic province that endorsed them. Moving immediately after landing can be interpreted as misrepresentation.",
      },
    ],
  },

  "agri-food-immigration-program": {
    slug: "agri-food-immigration-program",
    title: "Agri-Food Immigration Pilot Program",
    shortTitle: "Agri-Food Pilot",
    badge: "Specialized Industry Pathway",
    metaTitle: "Canada Agri-Food Immigration Pilot 2026 | Eligible Jobs & Requirements",
    metaDescription:
      "Guide to Canada's Agri-Food Immigration Pilot. Learn eligible occupations in meat processing, greenhouse, and livestock, along with language, education, and PR requirements.",
    keywords: [
      "Agri-Food Pilot Canada",
      "Agri-food immigration Canada",
      "Meat processing jobs Canada PR",
      "Butcher immigration Canada",
      "Farm supervisor PR Canada",
      "Greenhouse worker immigration",
    ],
    headline: "Agri-Food Immigration Pilot",
    subtitle:
      "A targeted permanent residency pathway providing experienced, dedicated workers in Canada's vital agri-food sector a stable, direct route to settle permanently in Canada.",
    snapshot: {
      programType: "Federal Economic Industry Pilot",
      processingRoute: "Direct IRCC PR Application",
      minLanguageCLB: "Minimum CLB 4 in all abilities",
      workExperience: "12 months non-seasonal Canadian work in last 3 years",
      settlementFunds: "Required unless currently authorized and working in Canada",
    },
    introParagraphs: [
      "Canada's agriculture and agri-food sector is a cornerstone of the national economy. To address chronic labor shortages, Immigration, Refugees and Citizenship Canada (IRCC) created the Agri-Food Immigration Pilot.",
      "This program provides non-seasonal agricultural and food processing workers with temporary work permits the opportunity to transition into Canadian permanent residence along with their families.",
    ],
    keyHighlights: [
      "Accessible language requirement of only Canadian Language Benchmark (CLB) 4.",
      "Requires only a Canadian high school diploma or equivalent foreign Educational Credential Assessment (ECA).",
      "Direct pathway for industrial butchers, food processing laborers, farm supervisors, and livestock workers.",
      "Spouse and dependent children included in the permanent residency grant.",
    ],
    requirements: [
      {
        title: "Eligible Industries",
        description: "Work experience and job offers must be within these designated industry codes:",
        points: [
          "Meat product manufacturing (NAICS 3116)",
          "Greenhouse, nursery, and floriculture production, including mushroom production (NAICS 1114)",
          "Animal production, excluding aquaculture (NAICS 1121, 1122, 1123, 1124, 1129)",
        ],
      },
      {
        title: "Eligible Occupations",
        description: "Specific eligible occupational classifications recognized under the pilot:",
        points: [
          "Retail butchers, industrial butchers, and meat cutters",
          "Farm supervisors and specialized livestock workers",
          "Food processing laborers and plant operators",
          "General farm workers and harvesting laborers (for greenhouse and year-round mushroom production)",
        ],
      },
      {
        title: "Employment & Education Criteria",
        description: "Core qualifications required for application submission:",
        points: [
          "A non-seasonal, full-time permanent job offer from a Canadian employer in an eligible occupation and industry outside Quebec.",
          "At least 12 months (1,560 hours) of non-seasonal Canadian work experience in an eligible occupation in the last 3 years.",
          "Language proficiency at minimum CLB 4 in English or French.",
          "High school diploma or foreign equivalent supported by an ECA report.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Gain Canadian Work Experience",
        desc: "Complete 12 months of authorized, non-seasonal work in an eligible Canadian agri-food role.",
      },
      {
        step: "02",
        title: "Secure Permanent Job Offer",
        desc: "Obtain a full-time, non-seasonal permanent job offer from your Canadian agri-food employer.",
      },
      {
        step: "03",
        title: "Language & ECA Evaluation",
        desc: "Pass your CLB 4 language test and complete your high school diploma credential assessment.",
      },
      {
        step: "04",
        title: "Submit PR Application",
        desc: "Apply directly to IRCC for Permanent Residence for yourself and accompanying family members.",
      },
    ],
    faqs: [
      {
        question: "Can seasonal farm workers apply for the Agri-Food Pilot?",
        answer:
          "No, the Canadian work experience and the job offer must be non-seasonal and full-time. Seasonal or temporary harvest work under the Seasonal Agricultural Worker Program (SAWP) does not qualify.",
      },
      {
        question: "What language test score is required for the Agri-Food Pilot?",
        answer:
          "The Agri-Food Pilot requires a very attainable Canadian Language Benchmark (CLB) 4 in English or French across reading, writing, listening, and speaking.",
      },
      {
        question: "Can I bring my family with me on this program?",
        answer:
          "Yes. When your PR application under the Agri-Food Pilot is approved, your spouse (who receives open work authorization) and dependent children become permanent residents with you.",
      },
    ],
  },

  "rural-and-northern-immigration-program": {
    slug: "rural-and-northern-immigration-program",
    title: "Rural and Northern Immigration Program (RNIP)",
    shortTitle: "Rural & Northern (RNIP)",
    badge: "Community-Driven Pathway",
    metaTitle: "Rural and Northern Immigration Pilot (RNIP) Canada 2026 | Community PR",
    metaDescription:
      "Guide to the Rural and Northern Immigration Pilot (RNIP). Learn participating communities, job offers, community recommendations, and PR requirements.",
    keywords: [
      "Rural and Northern Immigration Pilot",
      "RNIP Canada",
      "Community recommendation Canada PR",
      "Vernon RNIP",
      "Sudbury immigration",
      "Thunder Bay RNIP",
      "Rural Canada immigration",
    ],
    headline: "Rural & Northern Immigration Pilot",
    subtitle:
      "A community-driven pathway spreading the economic benefits of immigration to smaller, welcoming Canadian communities through local job matching and community endorsements.",
    snapshot: {
      programType: "Federal-Community Economic Initiative",
      processingRoute: "Community Recommendation & IRCC PR",
      minLanguageCLB: "CLB 4 to CLB 6 depending on NOC TEER",
      workExperience: "1 year relevant experience in past 3 years (or local graduate)",
      settlementFunds: "Required unless currently authorized and working locally",
    },
    introParagraphs: [
      "The Rural and Northern Immigration Pilot (RNIP) creates a welcoming pathway to permanent residence for skilled foreign workers and international student graduates who want to work and live in one of 11 participating smaller communities across Ontario, Manitoba, Saskatchewan, Alberta, and British Columbia.",
      "By connecting local employers with foreign talent and providing official Community Recommendations, RNIP offers candidates a friendly, supportive environment and an expedited journey to Canadian permanent residence.",
    ],
    keyHighlights: [
      "Official Community Recommendation unlocks direct federal permanent residence.",
      "Work experience is waived for international students who graduated from local post-secondary institutions.",
      "Personalized local settlement support and community integration.",
      "Lower cost of living, high quality of life, and accessible homeownership in participating towns.",
    ],
    requirements: [
      {
        title: "Eligible Work Experience or Local Graduate",
        description: "Proving professional or academic ties to the region.",
        points: [
          "Skilled Workers: At least 1 year (1,560 hours) of continuous or non-continuous work experience in the past 3 years.",
          "International Graduates: Graduated with a 2+ year post-secondary credential from a publicly funded institution in the community while physically living there for at least 16 months.",
        ],
      },
      {
        title: "Genuine Local Job Offer",
        description: "Securing employment in the participating community.",
        points: [
          "Full-time, permanent, non-seasonal job offer from an employer located within the boundary of the participating RNIP community.",
          "Wages must meet or exceed the provincial prevailing wage rate for that occupation.",
        ],
      },
      {
        title: "Community Recommendation & Language",
        description: "Official local endorsement and tiered language standards.",
        points: [
          "Must apply for and receive an official written Recommendation Letter from the community's designated economic development committee.",
          "CLB 6 for NOC TEER 0 and 1; CLB 5 for NOC TEER 2 and 3; CLB 4 for NOC TEER 4 and 5.",
          "Demonstrate clear, verifiable intention to live, work, and build your life permanently within the community.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Choose a Community",
        desc: "Review job postings and community criteria in participating cities like Sudbury, Thunder Bay, or Vernon.",
      },
      {
        step: "02",
        title: "Obtain a Local Job Offer",
        desc: "Interview and secure a qualifying full-time job offer from an approved local employer.",
      },
      {
        step: "03",
        title: "Community Recommendation",
        desc: "Apply to the community committee to receive your formal Community Recommendation Letter.",
      },
      {
        step: "04",
        title: "Apply for Canadian PR",
        desc: "Submit your final permanent residency application to IRCC for swift processing.",
      },
    ],
    additionalSections: [
      {
        title: "Participating RNIP Communities",
        content: "RNIP encompasses vibrant, thriving communities with expanding economies:",
        list: [
          "North Bay, Ontario",
          "Sudbury, Ontario",
          "Timmins, Ontario",
          "Sault Ste. Marie, Ontario",
          "Thunder Bay, Ontario",
          "Brandon, Manitoba",
          "Altona/Rhineland, Manitoba",
          "Moose Jaw, Saskatchewan",
          "Claresholm, Alberta",
          "Vernon, British Columbia",
          "West Kootenay (Trail, Castlegar, Rossland, Nelson), British Columbia",
        ],
      },
    ],
    faqs: [
      {
        question: "What is an RNIP Community Recommendation?",
        answer:
          "A Community Recommendation is an official endorsement letter issued by the designated economic development committee of a participating RNIP town confirming you meet community criteria and possess an in-demand job offer.",
      },
      {
        question: "Can international graduates from other Canadian provinces apply for RNIP?",
        answer:
          "Yes, but you will need 1 year of qualifying work experience and a job offer from an employer in the participating community. The work experience waiver only applies to students who graduated from institutions physically located inside the RNIP community.",
      },
      {
        question: "What language level is needed for RNIP?",
        answer:
          "Language requirements depend on your job's NOC skill level: CLB 6 for managerial and professional roles (TEER 0/1), CLB 5 for technical and trade roles (TEER 2/3), and CLB 4 for intermediate roles (TEER 4/5).",
      },
    ],
  },

  "hong-kong-to-canada": {
    slug: "hong-kong-to-canada",
    title: "Hong Kong Pathway to Canada",
    shortTitle: "Hong Kong Pathway",
    badge: "Specialized Residency Stream",
    metaTitle: "Hong Kong to Canada PR Pathway 2026 | Stream A & Stream B Open Work Permit",
    metaDescription:
      "Guide to Canada's permanent residency pathways for Hong Kong residents. Learn Stream A (In-Canada Graduates), Stream B (Work Experience), and the 3-year Open Work Permit.",
    keywords: [
      "Hong Kong to Canada PR",
      "Hong Kong pathway Canada",
      "Stream A in Canada graduates",
      "Stream B Canadian work experience",
      "Hong Kong open work permit Canada",
      "BNO Canada immigration",
      "HKSAR passport Canada PR",
    ],
    headline: "Hong Kong Pathway to Canada",
    subtitle:
      "A dedicated, humanitarian-economic immigration pathway offering open work permits and direct permanent residence for Hong Kong residents, graduates, and skilled workers.",
    snapshot: {
      programType: "Special Public Policy / Direct PR Stream",
      processingRoute: "Stream A (Graduates) & Stream B (Workers)",
      minLanguageCLB: "Minimum CLB 5 in English or French",
      workExperience: "1 year Canadian experience (Stream B) or None (Stream A)",
      settlementFunds: "Must demonstrate self-sufficiency upon application",
    },
    introParagraphs: [
      "In response to developments in Hong Kong, Immigration, Refugees and Citizenship Canada (IRCC) introduced special immigration measures designed to welcome Hong Kong youth, recent graduates, and experienced workers to build their permanent lives in Canada.",
      "The pathway offers two core elements: a multi-year Open Work Permit (OWP) allowing holders to work freely in Canada, and two distinct permanent residency streams: Stream A (In-Canada Graduates) and Stream B (Canadian Work Experience).",
    ],
    keyHighlights: [
      "Open Work Permit valid for up to 3 years with no employer restrictions.",
      "Stream A offers immediate permanent residence upon graduation from a Canadian college or university.",
      "Stream B offers permanent residence after accumulating 12 months of Canadian work experience.",
      "Open to both HKSAR passport holders and British National (Overseas) [BNO] passport holders.",
    ],
    requirements: [
      {
        title: "Passport & Identity Eligibility",
        description: "Valid identity documents issued by authorized jurisdictions.",
        points: [
          "Hold a valid passport issued by the Hong Kong Special Administrative Region (HKSAR) or a British National (Overseas) [BNO] passport issued by the United Kingdom.",
          "Passport must be valid for at least 1 month before departing Hong Kong, and valid for the duration of the work permit.",
        ],
      },
      {
        title: "Stream A: In-Canada Graduates",
        description: "Direct permanent residency for graduates of Canadian institutions.",
        points: [
          "Graduated from a designated learning institution (DLI) in Canada within 3 years prior to applying.",
          "Earned a degree (bachelor's, master's, or doctorate), a diploma from a program of at least 2 years, or a post-graduate credential of at least 1 year.",
          "At least 50% of the program must have been completed while physically living in Canada.",
        ],
      },
      {
        title: "Stream B: Canadian Work Experience",
        description: "Permanent residency for Hong Kong residents with Canadian work history.",
        points: [
          "Completed at least 12 months (1,560 hours) of full-time (or equal part-time) authorized work in Canada in the 3 years before applying.",
          "Recent expansion removed the post-secondary education restriction for Stream B, making it accessible to all qualifying workers.",
          "Attain minimum CLB 5 across all abilities in English (IELTS/CELPIP) or French.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Secure Open Work Permit",
        desc: "Apply for and receive your 3-year Open Work Permit under the Hong Kong public policy.",
      },
      {
        step: "02",
        title: "Study or Work in Canada",
        desc: "Graduate from a Canadian DLI (Stream A) or complete 12 months of Canadian work (Stream B).",
      },
      {
        step: "03",
        title: "Language Exam",
        desc: "Achieve CLB 5 or higher in English or French before submitting your PR application.",
      },
      {
        step: "04",
        title: "Apply for PR & Settle",
        desc: "Submit your PR application under the public policy and receive your Canadian Permanent Residency.",
      },
    ],
    faqs: [
      {
        question: "Can BNO passport holders apply for the Hong Kong pathway?",
        answer:
          "Yes! The public policy explicitly welcomes individuals holding either a Hong Kong Special Administrative Region (HKSAR) passport or a British National (Overseas) [BNO] passport.",
      },
      {
        question: "Does Stream B still require recent university graduation?",
        answer:
          "No! IRCC officially eliminated the educational requirement for Stream B. As long as you hold an eligible HKSAR or BNO passport and complete 12 months of Canadian work experience, you can apply for PR without an education cutoff.",
      },
      {
        question: "Can I bring my family members under the Hong Kong Pathway?",
        answer:
          "Yes, your spouse or common-law partner (who can receive an open work permit) and dependent children can be included directly in your permanent residency application.",
      },
    ],
  },
  "start-up-visa": {
    slug: "start-up-visa",
    category: "business",
    title: "Canadian Start-Up Visa & C11 Program",
    shortTitle: "Start-Up Visa & C11",
    badge: "Federal Business Stream",
    metaTitle: "Canada Start-Up Visa Program 2026 | Direct PR for Immigrant Entrepreneurs",
    metaDescription:
      "Launch your innovative business in Canada with the Start-Up Visa Program. Learn eligibility, Letter of Support from designated organizations, CLB 4/5, net worth, and direct PR pathway.",
    keywords: [
      "Canada start-up visa",
      "Start-Up Visa Canada",
      "SUV Canada immigration",
      "Canada business immigration",
      "immigrant entrepreneurs Canada",
      "letter of support designated organization",
      "angel investor Canada PR",
      "venture capital Canada PR",
      "business incubator Canada",
      "Quebec business visa",
    ],
    headline: "Canadian Start-Up Visa Program",
    subtitle:
      "Assisting immigrant entrepreneurs to establish innovative businesses in Canada, generate jobs for Canadians, and secure permanent residency for you and your family.",
    snapshot: {
      programType: "Federal Economic Business Class",
      processingRoute: "Designated Organization Support & Work Permit to PR",
      minLanguageCLB: "CLB 4 to 5 in English or French (IELTS / CELPIP / TEF)",
      workExperience: "2+ years as business owner or senior manager in past 5 years",
      settlementFunds: "Required (sufficient funds based on family size + business investment)",
    },
    introParagraphs: [
      "The Canadian Start-Up Visa (SUV) program assists immigrant entrepreneurs to not just migrate to Canada for business purposes, but to use their skills and potential to establish a business and run it successfully. This ultimately benefits both parties: it strengthens the Canadian economy and helps immigrant founders sustain themselves and their families in Canada, eventually leading to permanent residency.",
      "In order to create a strong profile, you must be able to demonstrate why your start-up idea is innovative, how it can create jobs for the people living in Canada, and the impact of it on a global scale. Only by showing the full potential of your business will you be able to acquire a start-up visa that thrives on the creativity, innovation, and dedication of the person willing to establish a business in Canada!",
    ],
    keyHighlights: [
      "Direct pathway to Canadian Permanent Residence for you and your family.",
      "Bring up to 5 co-founders and their families under a single innovative business venture.",
      "No conditional PR: your residency status is protected even if the start-up venture faces market hurdles.",
      "Work permit available to enter Canada early and launch operations within 20 months.",
    ],
    requirements: [
      {
        title: "Qualifying Business Standards",
        description:
          "Your business idea must meet rigorous criteria established by Immigration, Refugees and Citizenship Canada (IRCC).",
        points: [
          "Having a business that qualifies the standards laid out by the immigration department.",
          "Each applicant must hold at least 10% or more of the voting rights attached to all outstanding shares of the company.",
          "Applicants and the designated organization must jointly hold more than 50% of the total voting rights.",
          "The business must incorporate and maintain active, ongoing management within Canada.",
        ],
      },
      {
        title: "Letter of Support / EOI from Designated Organization",
        description:
          "You must secure backing from an IRCC-approved Canadian investment organization.",
        points: [
          "Submit an Expression of Interest (EOI) or secure a formal Letter of Support from a designated organization willing to invest and support your idea.",
          "Designated Venture Capital Fund: Must confirm a minimum investment commitment of $200,000 CAD.",
          "Designated Angel Investor Group: Must confirm a minimum investment commitment of $75,000 CAD.",
          "Designated Business Incubator: Must obtain acceptance into an approved Canadian business incubator program.",
        ],
      },
      {
        title: "Language Proficiency Requirements",
        description:
          "Demonstrate competent communication in either of Canada's official languages.",
        points: [
          "Must fulfill the language proficiency requirements by taking authorized tests like IELTS (General Training), CELPIP-General, or TEF/TCF Canada for French.",
          "Minimum benchmark of Canadian Language Benchmark (CLB) 4 to 5 in Speaking, Reading, Listening, and Writing at the time of application.",
        ],
      },
      {
        title: "Settlement Funds & Investment Net Worth",
        description:
          "Show verifiable financial stability to establish your business and live comfortably.",
        points: [
          "Must prove that you have sufficient unencumbered settlement funds to advance with the business and continue living in Canada.",
          "Must have a certain amount of verifiable investment capital and personal net worth to support the enterprise.",
          "Settlement funds must not be borrowed and must be readily transferable to Canada upon arrival.",
        ],
      },
      {
        title: "Management Experience & Business Partnership",
        description:
          "Proven entrepreneurial and executive management background.",
        points: [
          "At least two years of experience as a business owner or senior manager in the last five years.",
          "An entrepreneur must submit one business partner who should comply with all the criteria as well (up to 5 owners allowed per start-up).",
        ],
      },
      {
        title: "Business Plan, Interview & 20-Month Milestone",
        description:
          "Formal assessment, interview evaluation, and operational rollout in Canada.",
        points: [
          "A comprehensive, commercially viable business plan, interview, and performance agreement are required.",
          "Establish the business within 20 months under a valid work permit to receive a nomination for Permanent Residence (PR).",
        ],
      },
    ],
    additionalSections: [
      {
        title: "Province of Quebec Business Visas",
        content:
          "The province of Quebec, in fact, offers its own program of business visas that has certain terms different from the one applicable to all other provinces. This includes the Quebec Immigrant Investor Program (QIIP), Quebec Entrepreneur Program, and Quebec Self-Employed Worker Program. To find out more about Quebec business pathways and requirements, contact our specialized legal team!",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Concept & Business Plan",
        desc: "Formulate an innovative, globally scalable start-up idea, business plan, and financial forecast with our team.",
      },
      {
        step: "02",
        title: "Secure Letter of Support",
        desc: "Pitch to IRCC-designated venture capital funds, angel investor groups, or incubators to receive your Letter of Support.",
      },
      {
        step: "03",
        title: "Work Permit & Operations",
        desc: "Apply for a short-term work permit to enter Canada and establish the business within 20 months under the performance agreement.",
      },
      {
        step: "04",
        title: "Receive PR Nomination",
        desc: "Obtain your nomination, submit your federal application, and receive Canadian Permanent Residency for you and your family.",
      },
    ],
    faqs: [
      {
        question: "How many business partners can apply together under one Start-Up Visa?",
        answer:
          "Up to 5 business partners can be included as owners under a single start-up business application. Each applicant must hold at least 10% of voting rights, and together with the designated organization, hold more than 50% of total voting rights.",
      },
      {
        question: "What minimum language score is required for the Start-Up Visa?",
        answer:
          "Applicants must achieve at least Canadian Language Benchmark (CLB) 4 to 5 across Speaking, Listening, Reading, and Writing through authorized tests such as IELTS General Training, CELPIP-General, or TEF/TCF Canada.",
      },
      {
        question: "What happens if my start-up business does not succeed in Canada?",
        answer:
          "Your Permanent Resident status is completely unconditional once granted. Even if your business faces market difficulties or does not succeed commercially, you and your family retain your Canadian Permanent Residency.",
      },
      {
        question: "How does the Quebec business program differ from the Federal Start-Up Visa?",
        answer:
          "Quebec administers its own distinct immigration streams under the Canada-Quebec Accord. Quebec business programs (Investor, Entrepreneur, and Self-Employed) require a Certificat de sélection du Québec (CSQ), French language proficiency, and specific regional net worth and deposit criteria.",
      },
    ],
  },
  "provincial-business-program": {
    slug: "provincial-business-program",
    category: "business",
    title: "Provincial Business Stream",
    shortTitle: "Provincial Business Stream",
    badge: "PNP Business Stream",
    metaTitle: "Canada Provincial Business Program & Self-Employed Visa 2026 | PNP Investor & Cultural Stream",
    metaDescription:
      "Immigrate through Canadian Provincial Business Programs (PNP Entrepreneur Streams) or the Federal Self-Employed Persons Program for cultural, artistic, and athletic occupations. 35-point passing mark.",
    keywords: [
      "Provincial Business Program Canada",
      "provisional program Canada",
      "PNP entrepreneur stream",
      "Canada self-employed visa",
      "NOC Group 51 art and culture",
      "NOC Group 52 recreation and sports",
      "self-employment point system Canada",
      "Canada business immigration",
      "PNP investor stream",
      "self-employed persons Canada PR",
    ],
    headline: "Provincial Business Program & Self-Employed Persons",
    subtitle:
      "Avail opportunities across Canadian provinces through PNP entrepreneur streams, or immigrate as a self-employed professional in art, culture, and sports with a 35-point passing score.",
    snapshot: {
      programType: "Provincial Nominee (PNP) & Federal Self-Employed Class",
      processingRoute: "Provincial Nomination or Federal IRCC Self-Employed Stream",
      minLanguageCLB: "CLB 4 to 5 depending on province and program stream",
      workExperience: "Two 1-year periods in last 5 years (Self-Employed) or 2+ yrs business ownership",
      settlementFunds: "Required net worth & settlement funds depending on provincial PNP thresholds",
    },
    introParagraphs: [
      "The Provincial Business Program falls under the Provincial Nominee Program (PNP) offered by different provinces of Canada. The Provincial Nominee Program invites thousands of applicants to Canada to avail the opportunity of immigrating to any province and territory they want, as long as they have the skills, experience, and qualifications to do so along with meeting the eligibility criteria.",
      "This economic program is the government's own, and it is regulated by the provinces separately. From there, these provinces nominate applicants that they deem eligible to move to Canada as permanent residents. Under this program, entrepreneurs and investors are eligible to travel to Canada and conduct business activities for a specific amount of time that may differ by provincial stream.",
      "For Self-Employed Persons, Canada offers a specialized federal immigration pathway for individuals who have relevant experience in cultural activities or athletics, with the intention and ability to make a significant contribution to Canada's cultural or athletic landscape.",
    ],
    keyHighlights: [
      "Targeted regional economic streams regulated directly by individual Canadian provinces.",
      "Specialized pathway for self-employed professionals in cultural activities, arts, and athletics.",
      "Accessible self-employment point grid with a passing score of only 35 points out of 100.",
      "Opportunity to travel, conduct exploratory visits, and establish thriving business operations across Canada.",
    ],
    requirements: [
      {
        title: "Provincial Business Nominee Program (PNP)",
        description:
          "Entrepreneurs and investors immigrating under province-specific economic streams.",
        points: [
          "Regulated separately by each Canadian province to attract investors and entrepreneurs tailored to regional economic needs.",
          "Entrepreneurs and investors are permitted to travel to Canada and conduct business activities under temporary work authorizations leading to PR nomination.",
          "Must meet specific provincial investment, net worth, and job creation thresholds set by the nominating province.",
        ],
      },
      {
        title: "Self-Employed Persons: Experience Time Requirements",
        description:
          "Mandatory historical duration of qualifying full-time professional experience.",
        points: [
          "The work experience must be of two 1-year periods of full-time work completed in the last five years before applying.",
          "Can be demonstrated as two 1-year periods of self-employment in culture or athletics, two 1-year periods of world-class participation, or a combination of one 1-year period of each.",
        ],
      },
      {
        title: "Self-Employed Persons: Experience Role Criteria",
        description:
          "Eligibility is defined by active self-employment or world-class participation in recognized disciplines.",
        points: [
          "Self-employed in an eligible occupation, OR involvement in an eligible occupation at a world-class level, OR both (1 year of each).",
          "Must demonstrate verifiable contracts, invoices, published works, performances, or international athletic competition records.",
        ],
      },
      {
        title: "NOC Group 51 – Professional Occupations in Art & Culture",
        description:
          "Eligible professional cultural and artistic classifications.",
        points: [
          "Libraries, archivists, conservators, and curators.",
          "Writers, authors, journalists, translators, interpreters, and communication professionals.",
          "Creative and performing arts: choreographers, conductors, composers, musicians, singers, actors, dancers, and visual artists (painters, sculptors).",
        ],
      },
      {
        title: "NOC Group 52 – Technical Occupations in Art, Culture, Recreation & Sports",
        description:
          "Eligible technical, coordination, design, and sports occupations.",
        points: [
          "Technical occupations in libraries, public archives, museums, and art galleries.",
          "Photographers, graphic arts technicians, and technical and coordinating occupations in motion pictures, broadcasting, and performing arts.",
          "Announcers, performing artists, creative designers (graphic, interior, fashion), craftspersons, and artisans.",
          "Athletes, coaches, sports officials, referees, and recreation leaders.",
        ],
      },
      {
        title: "35-Point Selection System & Intention Criteria",
        description:
          "Self-employed candidates are assessed on a 100-point grid with a passing mark of only 35 points.",
        points: [
          "Educational level and qualification (up to 25 points).",
          "Language proficiency in English or French (up to 24 points).",
          "Experience in work (up to 35 points for 2 to 5 years).",
          "Age assessment (up to 10 points for ages 21 to 49).",
          "Adaptability factors (up to 6 points).",
          "Intention and Ability: You must be able to prove your intention to continue the business and dedication towards it through a comprehensive business plan, business experience, partners, exploratory visits, and finances.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Stream & NOC Evaluation",
        desc: "Evaluate your eligibility under provincial PNP entrepreneur streams or NOC Group 51 & 52 cultural/athletic occupations.",
      },
      {
        step: "02",
        title: "Document Experience & Portfolio",
        desc: "Compile your two 1-year experience records, portfolio, awards, contracts, and financial evidence to score above 35 points.",
      },
      {
        step: "03",
        title: "Business Plan & Submission",
        desc: "Prepare a solid business plan demonstrating your intention and ability to establish your practice or provincial business.",
      },
      {
        step: "04",
        title: "Nomination & PR Landing",
        desc: "Receive your provincial nomination or federal self-employed approval and transition to Canadian Permanent Resident status.",
      },
    ],
    faqs: [
      {
        question: "What is the passing score for the Self-Employed Persons Program?",
        answer:
          "The passing score is only 35 points out of a maximum 100 points on the selection grid, evaluating education, experience, age, language proficiency, and adaptability.",
      },
      {
        question: "What occupations fall under NOC Group 51 and 52?",
        answer:
          "NOC Group 51 covers professional art and culture occupations (writers, journalists, translators, musicians, actors, painters). NOC Group 52 covers technical occupations in art, culture, recreation, and sports (photographers, designers, filmmakers, athletes, coaches, and sports officials).",
      },
      {
        question: "What work experience is needed for self-employed immigration?",
        answer:
          "You must have at least two 1-year periods of full-time qualifying work experience in the last five years prior to applying: either self-employed in art/culture/athletics, or participating at a world-class level, or a combination of 1 year of each.",
      },
      {
        question: "How does the Provincial Business Program (PNP) work?",
        answer:
          "Each province and territory regulates its own PNP business stream to nominate entrepreneurs and investors who commit to establishing or purchasing a local business, investing capital, and creating jobs for Canadian citizens and PRs.",
      },
    ],
  },
  "provisional-program": {
    slug: "provisional-program",
    category: "business",
    title: "Provincial Business Stream",
    shortTitle: "Provincial Business Stream",
    badge: "PNP Business Stream",
    metaTitle: "Canada Provincial Business Program & Self-Employed Visa 2026 | PNP Investor & Cultural Stream",
    metaDescription:
      "Immigrate through Canadian Provincial Business Programs (PNP Entrepreneur Streams) or the Federal Self-Employed Persons Program for cultural, artistic, and athletic occupations. 35-point passing mark.",
    keywords: [
      "Provincial Business Program Canada",
      "provisional program Canada",
      "PNP entrepreneur stream",
      "Canada self-employed visa",
      "NOC Group 51 art and culture",
      "NOC Group 52 recreation and sports",
    ],
    headline: "Provincial Business Program & Self-Employed Persons",
    subtitle:
      "Avail opportunities across Canadian provinces through PNP entrepreneur streams, or immigrate as a self-employed professional in art, culture, and sports with a 35-point passing score.",
    snapshot: {
      programType: "Provincial Nominee (PNP) & Federal Self-Employed Class",
      processingRoute: "Provincial Nomination or Federal IRCC Self-Employed Stream",
      minLanguageCLB: "CLB 4 to 5 depending on province and program stream",
      workExperience: "Two 1-year periods in last 5 years (Self-Employed) or 2+ yrs business ownership",
      settlementFunds: "Required net worth & settlement funds depending on provincial PNP thresholds",
    },
    introParagraphs: [
      "The Provincial Business Program falls under the Provincial Nominee Program (PNP) offered by different provinces of Canada. The Provincial Nominee Program invites thousands of applicants to Canada to avail the opportunity of immigrating to any province and territory they want, as long as they have the skills, experience, and qualifications to do so along with meeting the eligibility criteria.",
      "This economic program is the government's own, and it is regulated by the provinces separately. From there, these provinces nominate applicants that they deem eligible to move to Canada as permanent residents. Under this program, entrepreneurs and investors are eligible to travel to Canada and conduct business activities for a specific amount of time that may differ by provincial stream.",
      "For Self-Employed Persons, Canada offers a specialized federal immigration pathway for individuals who have relevant experience in cultural activities or athletics, with the intention and ability to make a significant contribution to Canada's cultural or athletic landscape.",
    ],
    keyHighlights: [
      "Targeted regional economic streams regulated directly by individual Canadian provinces.",
      "Specialized pathway for self-employed professionals in cultural activities, arts, and athletics.",
      "Accessible self-employment point grid with a passing score of only 35 points out of 100.",
      "Opportunity to travel, conduct exploratory visits, and establish thriving business operations across Canada.",
    ],
    requirements: [
      {
        title: "Provincial Business Nominee Program (PNP)",
        description:
          "Entrepreneurs and investors immigrating under province-specific economic streams.",
        points: [
          "Regulated separately by each Canadian province to attract investors and entrepreneurs tailored to regional economic needs.",
          "Entrepreneurs and investors are permitted to travel to Canada and conduct business activities under temporary work authorizations leading to PR nomination.",
          "Must meet specific provincial investment, net worth, and job creation thresholds set by the nominating province.",
        ],
      },
      {
        title: "Self-Employed Persons: Experience Time Requirements",
        description:
          "Mandatory historical duration of qualifying full-time professional experience.",
        points: [
          "The work experience must be of two 1-year periods of full-time work completed in the last five years before applying.",
          "Can be demonstrated as two 1-year periods of self-employment in culture or athletics, two 1-year periods of world-class participation, or a combination of one 1-year period of each.",
        ],
      },
      {
        title: "Self-Employed Persons: Experience Role Criteria",
        description:
          "Eligibility is defined by active self-employment or world-class participation in recognized disciplines.",
        points: [
          "Self-employed in an eligible occupation, OR involvement in an eligible occupation at a world-class level, OR both (1 year of each).",
          "Must demonstrate verifiable contracts, invoices, published works, performances, or international athletic competition records.",
        ],
      },
      {
        title: "NOC Group 51 – Professional Occupations in Art & Culture",
        description:
          "Eligible professional cultural and artistic classifications.",
        points: [
          "Libraries, archivists, conservators, and curators.",
          "Writers, authors, journalists, translators, interpreters, and communication professionals.",
          "Creative and performing arts: choreographers, conductors, composers, musicians, singers, actors, dancers, and visual artists (painters, sculptors).",
        ],
      },
      {
        title: "NOC Group 52 – Technical Occupations in Art, Culture, Recreation & Sports",
        description:
          "Eligible technical, coordination, design, and sports occupations.",
        points: [
          "Technical occupations in libraries, public archives, museums, and art galleries.",
          "Photographers, graphic arts technicians, and technical and coordinating occupations in motion pictures, broadcasting, and performing arts.",
          "Announcers, performing artists, creative designers (graphic, interior, fashion), craftspersons, and artisans.",
          "Athletes, coaches, sports officials, referees, and recreation leaders.",
        ],
      },
      {
        title: "35-Point Selection System & Intention Criteria",
        description:
          "Self-employed candidates are assessed on a 100-point grid with a passing mark of only 35 points.",
        points: [
          "Educational level and qualification (up to 25 points).",
          "Language proficiency in English or French (up to 24 points).",
          "Experience in work (up to 35 points for 2 to 5 years).",
          "Age assessment (up to 10 points for ages 21 to 49).",
          "Adaptability factors (up to 6 points).",
          "Intention and Ability: You must be able to prove your intention to continue the business and dedication towards it through a comprehensive business plan, business experience, partners, exploratory visits, and finances.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Stream & NOC Evaluation",
        desc: "Evaluate your eligibility under provincial PNP entrepreneur streams or NOC Group 51 & 52 cultural/athletic occupations.",
      },
      {
        step: "02",
        title: "Document Experience & Portfolio",
        desc: "Compile your two 1-year experience records, portfolio, awards, contracts, and financial evidence to score above 35 points.",
      },
      {
        step: "03",
        title: "Business Plan & Submission",
        desc: "Prepare a solid business plan demonstrating your intention and ability to establish your practice or provincial business.",
      },
      {
        step: "04",
        title: "Nomination & PR Landing",
        desc: "Receive your provincial nomination or federal self-employed approval and transition to Canadian Permanent Resident status.",
      },
    ],
    faqs: [
      {
        question: "What is the passing score for the Self-Employed Persons Program?",
        answer:
          "The passing score is only 35 points out of a maximum 100 points on the selection grid, evaluating education, experience, age, language proficiency, and adaptability.",
      },
      {
        question: "What occupations fall under NOC Group 51 and 52?",
        answer:
          "NOC Group 51 covers professional art and culture occupations (writers, journalists, translators, musicians, actors, painters). NOC Group 52 covers technical occupations in art, culture, recreation, and sports (photographers, designers, filmmakers, athletes, coaches, and sports officials).",
      },
    ],
  },
  "study-in-canada": {
    slug: "study-in-canada",
    category: "study",
    title: "Study in Canada: Student Permit, SDS & Post-Graduation Work Permit (PGWP)",
    shortTitle: "Study in Canada",
    badge: "Canadian Student Stream",
    metaTitle: "Canada Study Visa & PGWP Guide 2026 | Student Direct Stream (SDS) & Work Rights",
    metaDescription:
      "Study in Canada with Suncore Immigration. Learn university admission procedures, Student Direct Stream (SDS), on-campus & off-campus work rights, and 3-year PGWP leading to PR.",
    keywords: [
      "Canada study visa",
      "study in Canada",
      "Student Direct Stream Canada",
      "SDS Canada",
      "PGWP Canada",
      "post graduation work permit",
      "work while studying in Canada",
      "international students Canada",
      "Canadian student permit",
      "Canada study to PR",
    ],
    headline: "Study in Canada & Post-Graduation Work Permit",
    subtitle:
      "Secure admission to premier Canadian universities, leverage Student Direct Stream (SDS) fast-track processing, work while studying, and transition to permanent residence via PGWP.",
    snapshot: {
      programType: "International Student Permit & PGWP",
      processingRoute: "Student Direct Stream (SDS) or Standard Study Permit",
      minLanguageCLB: "IELTS 6.0+ (or PTE / TOEFL equivalent for SDS/University)",
      workExperience: "None required for study permit; 20 hrs/week off-campus during term, full-time during breaks",
      settlementFunds: "Tuition + minimum $20,635 CAD living expenses (GIC for SDS)",
    },
    introParagraphs: [
      "Canada is a land of opportunity not just for skilled workers but also for students willing to study in Canada from all around the world. Every year, thousands of students come to Canada to benefit from its advanced educational system, scholarships, exchange programs, and so much more! You can avail yourself a Bachelor's degree, a Master's degree, and even a post-graduate degree from world-renowned Canadian institutions.",
      "Your initial goal in applying for a Canadian study visa is to secure admission to any Canadian university or college. Once you are able to secure admission to your preferred institute and degree, you can apply for a study permit along with a temporary resident visa through the online process or by visiting their visa office.",
      "Suncore Immigration Solutions can assist you in not just helping find a university and applying for it, but also in processing the visa application through their portal. We have a team of experts who specialize in study visa processing and finding out the best options for you and your family to help you move to Canada in no time and pursue your higher education from there!",
    ],
    keyHighlights: [
      "Accelerated processing via the Student Direct Stream (SDS) for students from Pakistan, India, the Philippines, Senegal, Vietnam, China, and Morocco.",
      "Work up to 20 hours per week off-campus during academic sessions and full-time during holidays and scheduled breaks.",
      "No separate work permit required for on-campus or off-campus jobs with a valid study permit and SIN.",
      "Earn up to a 3-year Post-Graduation Work Permit (PGWP) following completion of your higher education.",
      "Direct pathway to transition from student status to Canadian Permanent Residence via CEC, PNP, AIP, FSWP, and FSTP.",
    ],
    requirements: [
      {
        title: "University Admission & Study Permit Procedure",
        description:
          "Admission to a Canadian institution and filing for legal temporary resident status.",
        points: [
          "Secure an official Letter of Acceptance (LOA) from a Canadian Designated Learning Institution (DLI).",
          "Apply for a Canadian study permit along with a Temporary Resident Visa (TRV) or eTA online or through the visa office.",
          "Obtain a Provincial Attestation Letter (PAL) from the provincial education ministry where required.",
          "Hold a valid international passport covering the full intended duration of studies.",
        ],
      },
      {
        title: "Student Direct Stream (SDS) Fast-Track",
        description:
          "Expedited study permit processing for selected Asian and African countries.",
        points: [
          "Available for students hailing from India, Pakistan, the Philippines, Senegal, Vietnam, China, and Morocco.",
          "Helps speed up the process of availing a study permit with streamlined documentary criteria.",
          "Requires a Guaranteed Investment Certificate (GIC) of $20,635 CAD from an approved Canadian financial institution.",
          "Proof of full upfront payment for the first year of tuition fees.",
          "Authorized language proficiency test (IELTS Academic/General 6.0 in each band or approved equivalent).",
        ],
      },
      {
        title: "Working While Studying (On-Campus & Off-Campus)",
        description:
          "Legal work authorizations available to international students during studies.",
        points: [
          "On-Campus Jobs: You do not require a separate work permit. You must have a valid study permit, be studying at a Canadian institute for higher education, and possess a Social Insurance Number (SIN).",
          "Off-Campus Jobs: You do not require a separate work permit. You must have a valid study permit, be enrolled full-time at a Canadian higher education institute in a program 6 months or longer, and hold a SIN.",
          "Off-Campus Hours: You are permitted to work up to 20 hours a week during the academic session and full-time during holidays and semester breaks.",
          "Co-op or Intern: A valid co-op work permit is required along with a valid study permit; the intended employment must be a part of the academic program but not exceed 50% of the total curriculum.",
        ],
      },
      {
        title: "Post-Graduation Work Permit (PGWP)",
        description:
          "Open work authorization allowing graduates to live and work in Canada after completing studies.",
        points: [
          "Allows you to continue living and working in Canada even after completion of your higher education.",
          "Must have graduated from an eligible designated Canadian post-secondary institution (DLI).",
          "Distance learning is applicable if it constitutes less than 50% of the academic program.",
          "Must apply within 180 days after written completion of your studies and hold a valid study permit at some point in those 180 days.",
          "Programs of 2 years or longer qualify for a PGWP of up to 3 years.",
          "Time studying overseas as part of the program does not count toward the length of the program at PGWP.",
          "Must not have been issued a prior PGWP (granted once in a lifetime).",
          "If applying for PGWP before your study permit expires, you can work full-time immediately while awaiting the decision.",
        ],
      },
      {
        title: "Settlement Funds & Admissibility",
        description:
          "Sufficient financial means, health examination, and background clearances.",
        points: [
          "Must prove sufficient funds to pay tuition fees, living expenses for yourself and family members, and return transportation.",
          "Undergo an IRCC upfront medical examination by an approved panel physician.",
          "Provide police clearance certificates proving you are a law-abiding applicant.",
        ],
      },
    ],
    additionalSections: [
      {
        title: "Pathways from Study Visa to Permanent Residence",
        content:
          "There are often times when students decide to live in Canada permanently and apply for Permanent Residence after completing their studies and work experience. Graduates can transition to PR through the following economic immigration programs: Atlantic Immigration Program (AIP), Canadian Experience Class (CEC), Federal Skilled Worker Program (FSWP), Federal Skilled Trades Program (FSTP), and Provincial Nominee Programs (PNP). Contact Suncore Immigration Solutions for professional consultancy to chart your customized route from study visa to Canadian Permanent Residence!",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "University Admission",
        desc: "Choose your program and secure your official Letter of Acceptance (LOA) from a Canadian DLI.",
      },
      {
        step: "02",
        title: "Tuition, GIC & Proof of Funds",
        desc: "Pay your first-year tuition fee, open your GIC account, and compile financial support documents.",
      },
      {
        step: "03",
        title: "Apply for Study Permit",
        desc: "Submit your online study permit and TRV application through IRCC or under Student Direct Stream (SDS).",
      },
      {
        step: "04",
        title: "Study, Work & PGWP to PR",
        desc: "Arrive in Canada, work on/off campus during studies, obtain your 3-year PGWP, and apply for Canadian PR.",
      },
    ],
    faqs: [
      {
        question: "Can international students work off-campus in Canada?",
        answer:
          "Yes! International students enrolled full-time in a post-secondary program of 6 months or longer at an eligible DLI can work up to 20 hours per week off-campus during the academic semester and full-time during scheduled breaks, without needing a separate work permit.",
      },
      {
        question: "What is the Student Direct Stream (SDS)?",
        answer:
          "The Student Direct Stream (SDS) is an expedited study permit program for legal residents of Pakistan, India, the Philippines, Senegal, Vietnam, China, and Morocco that speeds up the processing of study permits when submitting upfront tuition payment, GIC, and IELTS.",
      },
      {
        question: "How long is the Post-Graduation Work Permit (PGWP)?",
        answer:
          "For academic programs of 2 years or longer, IRCC grants a PGWP of up to 3 years. For programs between 8 months and 2 years, the PGWP duration matches the duration of the program.",
      },
      {
        question: "Can I apply for Canadian Permanent Residence after studying in Canada?",
        answer:
          "Yes! International graduates with Canadian degrees and post-graduation work experience can apply for Permanent Residence through the Canadian Experience Class (CEC), Provincial Nominee Programs (PNP), Atlantic Immigration Program (AIP), or Federal Skilled Worker Program (FSWP).",
      },
    ],
  },
  "study-visa": {
    slug: "study-visa",
    category: "study",
    title: "Study in Canada: Student Permit, SDS & Post-Graduation Work Permit (PGWP)",
    shortTitle: "Study in Canada",
    badge: "Canadian Student Stream",
    metaTitle: "Canada Study Visa & PGWP Guide 2026 | Student Direct Stream (SDS) & Work Rights",
    metaDescription:
      "Study in Canada with Suncore Immigration. Learn university admission procedures, Student Direct Stream (SDS), on-campus & off-campus work rights, and 3-year PGWP leading to PR.",
    keywords: [
      "Canada study visa",
      "study in Canada",
      "Student Direct Stream Canada",
      "SDS Canada",
      "PGWP Canada",
      "post graduation work permit",
      "work while studying in Canada",
    ],
    headline: "Study in Canada & Post-Graduation Work Permit",
    subtitle:
      "Secure admission to premier Canadian universities, leverage Student Direct Stream (SDS) fast-track processing, work while studying, and transition to permanent residence via PGWP.",
    snapshot: {
      programType: "International Student Permit & PGWP",
      processingRoute: "Student Direct Stream (SDS) or Standard Study Permit",
      minLanguageCLB: "IELTS 6.0+ (or PTE / TOEFL equivalent for SDS/University)",
      workExperience: "None required for study permit; 20 hrs/week off-campus during term, full-time during breaks",
      settlementFunds: "Tuition + minimum $20,635 CAD living expenses (GIC for SDS)",
    },
    introParagraphs: [
      "Canada is a land of opportunity not just for skilled workers but also for students willing to study in Canada from all around the world. Every year, thousands of students come to Canada to benefit from its advanced educational system, scholarships, exchange programs, and so much more! You can avail yourself a Bachelor's degree, a Master's degree, and even a post-graduate degree from world-renowned Canadian institutions.",
      "Your initial goal in applying for a Canadian study visa is to secure admission to any Canadian university or college. Once you are able to secure admission to your preferred institute and degree, you can apply for a study permit along with a temporary resident visa through the online process or by visiting their visa office.",
    ],
    keyHighlights: [
      "Accelerated processing via the Student Direct Stream (SDS) for students from Pakistan, India, the Philippines, Senegal, Vietnam, China, and Morocco.",
      "Work up to 20 hours per week off-campus during academic sessions and full-time during holidays and scheduled breaks.",
      "No separate work permit required for on-campus or off-campus jobs with a valid study permit and SIN.",
      "Earn up to a 3-year Post-Graduation Work Permit (PGWP) following completion of your higher education.",
    ],
    requirements: [
      {
        title: "University Admission & Study Permit Procedure",
        description: "Admission to a Canadian institution and filing for legal temporary resident status.",
        points: [
          "Secure an official Letter of Acceptance (LOA) from a Canadian Designated Learning Institution (DLI).",
          "Apply for a Canadian study permit along with a Temporary Resident Visa (TRV) or eTA online or through the visa office.",
          "Hold a valid international passport covering the full intended duration of studies.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "University Admission",
        desc: "Choose your program and secure your official Letter of Acceptance (LOA) from a Canadian DLI.",
      },
      {
        step: "02",
        title: "Tuition, GIC & Proof of Funds",
        desc: "Pay your first-year tuition fee, open your GIC account, and compile financial support documents.",
      },
      {
        step: "03",
        title: "Apply for Study Permit",
        desc: "Submit your online study permit and TRV application through IRCC or under Student Direct Stream (SDS).",
      },
      {
        step: "04",
        title: "Study, Work & PGWP to PR",
        desc: "Arrive in Canada, work on/off campus during studies, obtain your 3-year PGWP, and apply for Canadian PR.",
      },
    ],
    faqs: [
      {
        question: "Can international students work off-campus in Canada?",
        answer:
          "Yes! International students enrolled full-time in a post-secondary program of 6 months or longer at an eligible DLI can work up to 20 hours per week off-campus during the academic semester and full-time during scheduled breaks.",
      },
    ],
  },
  "study-in-europe": {
    slug: "study-in-europe",
    category: "study",
    title: "Study in Europe: University Admissions & Post-Study Work Visas",
    shortTitle: "Study in Europe",
    badge: "European Student Stream",
    metaTitle: "Study in Europe 2026 | European University Admissions & Post-Study Work Visas",
    metaDescription:
      "Study in top European countries including Germany, France, UK, and Italy. Learn admission requirements, Schengen student visas, low/free tuition options, and 1-2 year post-study work permits.",
    keywords: [
      "study in Europe",
      "Europe study visa",
      "study in Germany",
      "study in France",
      "study in UK",
      "study in Italy",
      "European student visa",
      "Schengen study visa",
      "post-study work visa Europe",
      "European university admission",
    ],
    headline: "Study in Europe & Post-Study Work Visas",
    subtitle:
      "Access world-renowned European universities across Germany, France, the UK, and Italy with affordable tuition, Schengen mobility, and 1 to 2-year post-study work extensions.",
    snapshot: {
      programType: "European National / Schengen Student Visa",
      processingRoute: "Direct University Admission & National Embassy Visa",
      minLanguageCLB: "IELTS 5.5 - 6.5 (or University English Proficiency Certificate / MOI)",
      workExperience: "None required; 20 hrs/week part-time permitted during semester",
      settlementFunds: "Blocked Account / Proof of Funds (~€11,208/yr in Germany / €800-€1,000/mo)",
    },
    introParagraphs: [
      "Suncore Immigration Solutions can help you attain not just a student visa for Canada but also for Australia and Europe. All you need to do is contact us, and our consultants will help guide you through the ropes of applying for it in a seamless manner. European countries range from Germany and France to the UK and Italy, and with a study visa in Europe, you can avail yourself the opportunity to study in any country that you like and are eligible for!",
      "After applying to a European university or college, you must wait for your acceptance in the said institute so that you can show the letter of offer and other things in your application.",
      "European universities offer an extraordinary breadth of programs, low tuition fees, high quality of living, and an international graduate environment that positions you for a successful global career.",
    ],
    keyHighlights: [
      "Study across leading European countries including Germany, France, the UK, Italy, and more.",
      "Affordable or tuition-free options at world-class public institutions.",
      "Travel freely across 29 Schengen member states without separate border visas.",
      "Post-study work visa in Europe granted through an extension of your residence permit for 1 to 2 years.",
      "Option to study without IELTS at select universities by submitting Medium of Instruction (MOI) proof.",
    ],
    requirements: [
      {
        title: "Acceptance Letter & Application Form",
        description: "Official confirmation of university admission and visa paperwork.",
        points: [
          "Your acceptance letter or letter of offer from the selected European University.",
          "An entry visa application form completed accurately for the destination country.",
          "Receipt of paid tuition fees or confirmation of scholarship/tuition waiver where applicable.",
        ],
      },
      {
        title: "Proof of Accommodation & Health Insurance",
        description: "Arranged residential stay and comprehensive medical cover.",
        points: [
          "Proof of accommodation in Europe (dormitory reservation, lease agreement, or host invitation).",
          "A paid health insurance certificate covering emergency medical care and hospitalization across Europe for your entire stay.",
        ],
      },
      {
        title: "Proof of Funds & Financial Passport",
        description: "Demonstrating sufficient finances to cover your stay in Europe.",
        points: [
          "Proof of funds that shows you have enough financial passport to live in Europe.",
          "Can be demonstrated through an official Blocked Account (e.g., Sperrkonto in Germany), bank statement, or scholarship letter.",
        ],
      },
      {
        title: "Language Proficiency Flexibility",
        description: "English or national language requirements depending on institution.",
        points: [
          "You may or may not have to provide language proficiency; this totally depends on the requirement of each University.",
          "In some cases, you will have to submit proof of no objection / Medium of Instruction (MOI) from the institute to qualify without authorized tests like IELTS.",
          "Chances of visa approval are a lot higher if you provide authorized language proficiency test results like IELTS, TOEFL, or PTE.",
        ],
      },
      {
        title: "Post-Study Work Visa in Europe",
        description: "Extension of stay following graduation to transition to employment.",
        points: [
          "You can avail of a work visa in Europe after the completion of your studies.",
          "Comes through an extension of the residence permit issued during your stay.",
          "Students first need to secure a job in Europe, and the extension will be granted for one to two years, allowing them to apply for a work permit during their stay.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Course Selection & Admission",
        desc: "Select your desired European university and degree, submit your application, and receive your Letter of Offer.",
      },
      {
        step: "02",
        title: "Proof of Funds & Accommodation",
        desc: "Open your European Blocked Account or financial guarantee and secure student accommodation.",
      },
      {
        step: "03",
        title: "Visa Application & Insurance",
        desc: "Obtain paid health insurance, complete your embassy visa forms, and attend your visa interview.",
      },
      {
        step: "04",
        title: "Study & Post-Study Work Permit",
        desc: "Relocate to Europe, complete your degree, and apply for your 1-2 year post-study work visa extension.",
      },
    ],
    faqs: [
      {
        question: "Can I study in Europe without IELTS?",
        answer:
          "Yes! Depending on the European university and country, you may qualify without IELTS if your prior degree was taught in English and you submit an official Medium of Instruction (MOI) certificate. However, providing an IELTS score significantly strengthens your visa application.",
      },
      {
        question: "How long is the post-study work visa in Europe?",
        answer:
          "Following graduation, European countries grant an extension of your residence permit for one to two years (e.g., 18 months in Germany, 12 months in France, 2 years in the UK) allowing you to look for a job and convert into a full work permit or EU Blue Card.",
      },
      {
        question: "Can I travel to other European countries on a student visa?",
        answer:
          "Yes! A National Long-Stay Student Visa (Type D) from any Schengen member country allows you to travel freely across all 29 Schengen zone nations for up to 90 days within any 180-day period.",
      },
    ],
  },
  "australian-study-visa": {
    slug: "australian-study-visa",
    category: "study",
    title: "Australian Student Visa (Subclass 500)",
    shortTitle: "Australian Study Visa",
    badge: "Australian Student Stream",
    metaTitle: "Australia Student Visa Subclass 500 Guide 2026 | Requirements, CoE, OSHC & Work Rights",
    metaDescription:
      "Complete guide to Australian Student Visa Subclass 500. Learn Confirmation of Enrolment (CoE), Genuine Student criteria, OSHC health cover, English scores, and unlimited break work rights.",
    keywords: [
      "Australian student visa",
      "Subclass 500 Australia",
      "study in Australia",
      "Confirmation of Enrolment Australia",
      "CoE Australia",
      "OSHC Australia",
      "Genuine Student Australia",
      "GTE Australia",
      "work rights student visa Australia",
      "Australia study visa requirements",
    ],
    headline: "Australian Student Visa (Subclass 500)",
    subtitle:
      "Study, live, and work in Australia for up to 5 years at top-ranked universities, with generous work rights and direct pathways to post-study work visas.",
    snapshot: {
      programType: "Subclass 500 Student Visa",
      processingRoute: "Confirmation of Enrolment (CoE) & Department of Home Affairs",
      minLanguageCLB: "IELTS 6.0+ (or PTE Academic 50+ / TOEFL iBT 64+)",
      workExperience: "None required; 40-48 hrs/fortnight during term, unlimited during semester breaks",
      settlementFunds: "1 year tuition fee + AUD $29,710 living expenses + travel return fare",
    },
    introParagraphs: [
      "Suncore Immigration Solutions can help you attain not just a student visa for Canada but also for Australia and Europe. All you need to do is contact us, and our team will help guide you through the ropes of applying for it in a seamless manner.",
      "Australia operates on advantageous terms when it comes to obtaining a student visa which is applicable for up to five years. This is what is called Subclass 500, under which you can study, work, and live in Australia for a maximum of five years. In this visa, you are permitted to work during your study term and work unlimited hours during holidays or a semester break.",
      "Moreover, students also have the opportunity to start working in Australia as soon as they reach there without having to wait for the term to begin, so that they can sustain themselves without having to depend on others or cut corners. Subclass 500 provides students with tremendous feasibility to build a strong foundation in Australia.",
    ],
    keyHighlights: [
      "Live, study, and work in Australia for up to 5 years under Subclass 500.",
      "Work up to 40-48 hours per fortnight during active academic terms.",
      "Work UNLIMITED hours during semester breaks, summer vacations, and scheduled holidays.",
      "Start working immediately upon arrival in Australia without waiting for classes to begin.",
      "Clear pathway to the Temporary Graduate Visa (Subclass 485) and Australian Permanent Residency.",
    ],
    requirements: [
      {
        title: "Letter of Offer & Confirmation of Enrolment (COE)",
        description: "Official admissions documentation from an Australian institution.",
        points: [
          "You will require a Letter of Offer demonstrating that you have been accepted into an Australian institute and are eligible for applying for a study visa (only accept if satisfied with terms and financial obligations).",
          "You must submit a Confirmation of Enrollment (COE), which is an official document verifying that you have accepted the offer, paid for your course, and are enrolled in a registered Australian university or college.",
        ],
      },
      {
        title: "English Language Proficiency",
        description: "Demonstrating competency in English for academic instruction.",
        points: [
          "English language proficiency is needed in order to avail of a study permit because Australia is a predominantly English-speaking country.",
          "Their courses are taught in English; hence you are required to take an authorized English proficiency test like IELTS, PTE Academic, or TOEFL in order to be eligible.",
        ],
      },
      {
        title: "Genuine Temporary Entrant (GTE) / Genuine Student",
        description: "Proof of genuine educational intent and ties.",
        points: [
          "You will be required to submit a Genuine Temporary Entrant (GTE) / Genuine Student statement.",
          "Requires your address, proof that your purpose of visiting Australia is educational, and an outline of your future academic and professional goals.",
          "Used as proof of genuine intent that you are required to display while staying in Australia.",
        ],
      },
      {
        title: "Proof of Funds & Financial Sufficiency",
        description: "Demonstrating financial capability to live and study in Australia.",
        points: [
          "You must show proof of funds so that your stay in Australia is well-funded and sustainable.",
          "Covers first-year tuition fees, living costs, and return airfare without resorting to illegal means.",
        ],
      },
      {
        title: "Overseas Student Health Cover (OSHC)",
        description: "Mandatory health insurance for international students in Australia.",
        points: [
          "You must obtain Overseas Student Health Cover (OSHC) for the full duration of your visa.",
          "Helps you pay for medical bills, hospital treatments, doctor prescriptions, and emergency ambulance services during your stay in Australia.",
        ],
      },
      {
        title: "Medical Examination & Police Certificate",
        description: "Health and character clearances for Australian immigration.",
        points: [
          "You are required to submit a recent medical examination report demonstrating you are a healthy individual visiting Australia.",
          "You are required to submit a police report and certification (Character Certificate) testifying that you are a lawful, trustworthy citizen.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "University Offer & COE",
        desc: "Apply to your chosen Australian university, accept your Letter of Offer, pay fees, and receive your Confirmation of Enrolment (COE).",
      },
      {
        step: "02",
        title: "English Exam & OSHC",
        desc: "Achieve qualifying IELTS/PTE scores and purchase your Overseas Student Health Cover (OSHC) for your full study period.",
      },
      {
        step: "03",
        title: "GTE Statement & Visa Lodgement",
        desc: "Draft your Genuine Student statement, assemble proof of funds, complete medicals, and lodge your Subclass 500 application.",
      },
      {
        step: "04",
        title: "Land in Australia & Start Working",
        desc: "Receive your Australian visa, travel to Australia, and start working immediately with unlimited break hours.",
      },
    ],
    faqs: [
      {
        question: "How many hours can I work on an Australian student visa (Subclass 500)?",
        answer:
          "Students holding a Subclass 500 visa can work up to 40-48 hours per fortnight during active semester terms. During semester breaks and scheduled holidays, students can work unlimited hours. You can also start working immediately upon landing in Australia without waiting for classes to begin.",
      },
      {
        question: "What is a Confirmation of Enrolment (COE)?",
        answer:
          "A Confirmation of Enrolment (COE) is an official electronic document issued by an Australian educational institution confirming that you have formally accepted your offer, paid course fees, and are enrolled in a registered course.",
      },
      {
        question: "What is Overseas Student Health Cover (OSHC)?",
        answer:
          "OSHC is compulsory health insurance for international students in Australia that covers medical appointments, hospital care, emergency ambulance, and select prescription medicines throughout your stay.",
      },
      {
        question: "Can I stay in Australia after completing my degree?",
        answer:
          "Yes! Graduates of Australian tertiary institutions can apply for the Temporary Graduate Visa (Subclass 485), which provides unrestricted work rights in Australia for 2 to 4+ years and serves as a direct bridge to skilled permanent residency.",
      },
    ],
  },
  "study-in-australia": {
    slug: "study-in-australia",
    category: "study",
    title: "Australian Student Visa (Subclass 500)",
    shortTitle: "Australian Study Visa",
    badge: "Australian Student Stream",
    metaTitle: "Australia Student Visa Subclass 500 Guide 2026 | Requirements, CoE, OSHC & Work Rights",
    metaDescription:
      "Complete guide to Australian Student Visa Subclass 500. Learn Confirmation of Enrolment (CoE), Genuine Student criteria, OSHC health cover, English scores, and unlimited break work rights.",
    keywords: [
      "Australian student visa",
      "Subclass 500 Australia",
      "study in Australia",
      "Confirmation of Enrolment Australia",
    ],
    headline: "Australian Student Visa (Subclass 500)",
    subtitle:
      "Study, live, and work in Australia for up to 5 years at top-ranked universities, with generous work rights and direct pathways to post-study work visas.",
    snapshot: {
      programType: "Subclass 500 Student Visa",
      processingRoute: "Confirmation of Enrolment (CoE) & Department of Home Affairs",
      minLanguageCLB: "IELTS 6.0+ (or PTE Academic 50+ / TOEFL iBT 64+)",
      workExperience: "None required; 40-48 hrs/fortnight during term, unlimited during semester breaks",
      settlementFunds: "1 year tuition fee + AUD $29,710 living expenses + travel return fare",
    },
    introParagraphs: [
      "Suncore Immigration Solutions can help you attain not just a student visa for Canada but also for Australia and Europe. All you need to do is contact us, and our team will help guide you through the ropes of applying for it in a seamless manner.",
      "Australia operates on advantageous terms when it comes to obtaining a student visa which is applicable for up to five years. This is what is called Subclass 500, under which you can study, work, and live in Australia for a maximum of five years.",
    ],
    keyHighlights: [
      "Live, study, and work in Australia for up to 5 years under Subclass 500.",
      "Work up to 40-48 hours per fortnight during active academic terms.",
      "Work UNLIMITED hours during semester breaks, summer vacations, and scheduled holidays.",
      "Start working immediately upon arrival in Australia without waiting for classes to begin.",
    ],
    requirements: [
      {
        title: "Letter of Offer & Confirmation of Enrolment (COE)",
        description: "Official admissions documentation from an Australian institution.",
        points: [
          "You will require a Letter of Offer demonstrating that you have been accepted into an Australian institute.",
          "You must submit a Confirmation of Enrollment (COE) verifying your confirmed admission and paid fees.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "University Offer & COE",
        desc: "Apply to your chosen Australian university, accept your Letter of Offer, pay fees, and receive your Confirmation of Enrolment (COE).",
      },
      {
        step: "02",
        title: "English Exam & OSHC",
        desc: "Achieve qualifying IELTS/PTE scores and purchase your Overseas Student Health Cover (OSHC) for your full study period.",
      },
      {
        step: "03",
        title: "GTE Statement & Visa Lodgement",
        desc: "Draft your Genuine Student statement, assemble proof of funds, complete medicals, and lodge your Subclass 500 application.",
      },
      {
        step: "04",
        title: "Land in Australia & Start Working",
        desc: "Receive your Australian visa, travel to Australia, and start working immediately with unlimited break hours.",
      },
    ],
    faqs: [
      {
        question: "How many hours can I work on an Australian student visa (Subclass 500)?",
        answer:
          "Students holding a Subclass 500 visa can work up to 40-48 hours per fortnight during active semester terms and unlimited hours during scheduled holidays and breaks.",
      },
    ],
  },
  "work-visa": {
    slug: "work-visa",
    category: "services",
    title: "Canadian Work Visa: TFWP, LMIA & LMIA-Exempt Work Permits",
    shortTitle: "Work Visa (TFWP & LMIA)",
    badge: "Employment & Work Permits",
    metaTitle: "Canada Work Visa Guide 2026 | TFWP, LMIA, Exemptions & Open Work Permits",
    metaDescription:
      "Complete guide to Canadian Work Visas. Learn Temporary Foreign Worker Program (TFWP), LMIA requirements, LMIA-exempt work permits (IMP), vulnerable worker protections, and work permit exemptions.",
    keywords: [
      "Canada work visa",
      "TFWP Canada",
      "LMIA Canada",
      "LMIA exempt work permit",
      "Canada temporary foreign worker",
      "open work permit Canada",
      "IMP Canada",
      "vulnerable worker permit",
      "work permit exemptions Canada",
      "Canadian job offer visa",
    ],
    headline: "Canadian Work Visa: TFWP, LMIA & Exemptions",
    subtitle:
      "Navigate Canadian work authorizations, employer-specific LMIA permits, International Mobility Program (IMP) exemptions, and pathways from temporary foreign worker to PR.",
    snapshot: {
      programType: "Temporary Foreign Worker & IMP Work Permit",
      processingRoute: "Employer Portal / ESDC LMIA & IRCC Work Permit",
      minLanguageCLB: "Varies by NOC / Job Offer (typically CLB 4-5)",
      workExperience: "Verifiable experience matching Canadian employer job offer",
      settlementFunds: "Proof of financial support / contract compensation",
    },
    introParagraphs: [
      "A Canadian work visa is an official legal authorization that permits a foreign national to undertake lawful employment in Canada. Under the Temporary Foreign Worker Program (TFWP), Canadian employers facing acute labor shortages have the option to recruit international talent by sponsoring a temporary foreign work visa.",
      "Navigating Canadian work permits requires understanding whether your intended employment requires a Labor Market Impact Assessment (LMIA) issued by Employment and Social Development Canada (ESDC) or qualifies under the LMIA-exempt International Mobility Program (IMP). Both federal and provincial authorities regulate these streams collaboratively to protect workers and maintain labor standards.",
      "Suncore Immigration Solutions devises comprehensive strategic pathways to maximize your chances of obtaining a Canadian work permit. From assisting Canadian employers with LMIA submissions to assessing LMIA exemptions, intra-company transfers, open spousal work permits, and vulnerable worker protections, our licensed team ensures an expedited, legally sound process.",
    ],
    keyHighlights: [
      "Assistance for employer-sponsored Temporary Foreign Worker Program (TFWP) with LMIA compliance.",
      "Expert assessment for LMIA-Exempt Work Permits under the International Mobility Program (IMP).",
      "Spousal open work permits for partners of skilled workers (NOC TEER 0, 1, 2, 3) and international students.",
      "Special open work permits and fee waivers for vulnerable workers at risk of workplace mistreatment.",
      "Identification of work permit exemptions for qualifying business visitors, performers, researchers, and athletes.",
    ],
    requirements: [
      {
        title: "Temporary Foreign Worker (TFWP) Core Requirements",
        description:
          "Essential criteria for employer-sponsored temporary foreign worker permits in Canada.",
        points: [
          "You must have gone through a Labor Market Impact Assessment (LMIA) issued by ESDC (unless categorized as LMIA-exempt).",
          "You must be a temporary resident or have an Electronic Travel Authorization (eTA) / Temporary Resident Visa (TRV).",
          "You must have a genuine, signed job offer or employment contract from a Canadian employer.",
          "You must have proof of financial support to sustain yourself and accompanying dependents in Canada.",
          "You must acquire a police certificate and undergo an upfront medical examination where required.",
          "Different provinces of Canada regulate this program according to their specific labor market terms collaboratively.",
        ],
      },
      {
        title: "LMIA-Exempt Work Permit Pathways (IMP)",
        description:
          "Circumstances under which temporary foreign workers are legally exempted from requiring an LMIA.",
        points: [
          "Worker under an international trade agreement (such as CUSMA/USMCA, CETA, CPTPP).",
          "Worker under the International Mobility Program (IMP) or Intra-Company Transferee (ICT) category.",
          "Spouse of skilled foreign workers (NOC TEER 0, 1, 2, 3) who have a Canadian work permit of 6+ months.",
          "Worker nominated by a province for Permanent Residence (PNP) with a valid job offer.",
          "Entrepreneur or specialized knowledge worker transferred to a Canadian affiliate company.",
          "Academics including researchers, guest lecturers, and visiting professors.",
          "Co-op students, religious workers, refugee claimants, and International Experience Canada (IEC) exchange participants.",
          "Spouse of someone holding a valid study permit who is eligible for a Post-Graduation Work Permit (PGWP).",
          "Your employer must post an offer of employment through their IRCC Employer Portal so you can apply for the LMIA-exempt work permit seamlessly.",
        ],
      },
      {
        title: "Protections & Open Work Permits for Vulnerable Workers",
        description:
          "Legal recourse and fee-exempt open work permits for foreign workers experiencing workplace exploitation.",
        points: [
          "LMIA exemptions and open work permits are offered to vulnerable workers in Canada who are at risk of or experiencing abuse by their employers.",
          "Applicable as long as workers comply with original requirements and apply from within Canada (not at the port of entry).",
          "The worker is completely exempted from government work permit processing fees.",
          "Accompanying family members currently in Canada qualify for matching open work permits for the exact same duration.",
        ],
      },
      {
        title: "Work Permit Exemptions (Work in Canada Without a Permit)",
        description:
          "Specific professional activities authorized to work in Canada without needing a work permit.",
        points: [
          "Academic examiners or evaluators, and guest speakers.",
          "Athletes and coaches competing in Canadian sporting events.",
          "Aviation accident or incident investigators, and civil aviation inspectors.",
          "Clergy and religious leaders performing spiritual leadership duties.",
          "Convention organizers, crew members, and emergency service providers.",
          "Expert witnesses, investigators, and family members of accredited foreign representatives.",
          "Foreign government officers with formal accreditation letters of 3+ months.",
          "Healthcare foreign students with written institutional approval.",
          "Judges, referees, and other officials for international amateur athletic competitions.",
          "Military personnel under the Visiting Forces Act.",
          "News reporters, film, and media crews working for foreign media organizations.",
          "Full-time post-secondary students working on-campus or off-campus within authorized guidelines.",
          "Performing artists, recording studio users, and commercial business visitors.",
        ],
      },
      {
        title: "Grounds for Work Permit Ineligibility & Refusal",
        description:
          "Critical conditions that lead to work permit refusal under Canadian immigration law.",
        points: [
          "The evidence indicates that the candidate will not be able to continue working or comply with permit conditions.",
          "The applicant intends to work in Quebec but does not hold a valid Certificat d'acceptation du Québec (CAQ).",
          "The applicant's employment would intervene in an active Canadian labor dispute in progress.",
          "The applicant is engaged in unauthorized work or has failed to maintain legal temporary resident status.",
          "The applicant intends to work in restricted, non-compliant, or exploitative businesses.",
          "The employer is listed on the government public ineligible list of non-compliant employers.",
          "The applicant is the spouse of a lower-skilled worker who does not meet current spousal open work permit eligibility thresholds.",
        ],
      },
    ],
    additionalSections: [
      {
        title: "Suncore Immigration Solutions Strategy",
        content:
          "Suncore Immigration Solutions will come up with a host of plans to figure out how you can benefit from any economic program as well as the exemptions that the Canadian immigration department provides. Suncore has accumulated years of experience and has developed a team of professional consultants who will help you find the ropes of this complex yet crucial process of acquiring work permits and transitioning to permanent resident status. We will give you full details on whether you are eligible for LMIA exemptions or standard TFWP processing!",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Job Offer & LMIA Audit",
        desc: "Assess the Canadian job offer and determine whether an ESDC LMIA or an LMIA-exempt IMP code applies.",
      },
      {
        step: "02",
        title: "Employer Compliance Portal",
        desc: "Employer submits the Offer of Employment through the IRCC Employer Portal and pays the compliance fee.",
      },
      {
        step: "03",
        title: "Lodge Work Permit",
        desc: "Submit your online work permit application with contracts, police certificates, medicals, and biometrics.",
      },
      {
        step: "04",
        title: "Port of Entry & Start Working",
        desc: "Receive your approval letter, arrive in Canada, receive your formal work permit document, and begin employment.",
      },
    ],
    faqs: [
      {
        question: "What is an LMIA and who is exempted from it?",
        answer:
          "A Labor Market Impact Assessment (LMIA) verifies that a Canadian employer needs a foreign worker because no Canadian worker is available. Exemptions include International Mobility Program (IMP) streams, intra-company transfers, trade agreements (CUSMA), spousal work permits, and provincial nominees.",
      },
      {
        question: "Can spouses of work permit holders work in Canada?",
        answer:
          "Yes! Spouses of foreign workers employed in skilled positions (NOC TEER 0, 1, 2, or 3) holding a work permit valid for at least 6 months are eligible to apply for an open work permit, giving them the freedom to work for any employer in Canada.",
      },
      {
        question: "What protections exist for vulnerable workers in Canada?",
        answer:
          "Temporary foreign workers experiencing or at risk of abuse by their employer in Canada can apply for an open work permit for vulnerable workers. This permit is exempt from government fees, allows immediate departure from the abusive employer, and includes family members in Canada.",
      },
    ],
  },
  "visitor-visa": {
    slug: "visitor-visa",
    category: "services",
    title: "Canadian Visitor Visa: Tourist, Family & Super Visa",
    shortTitle: "Visitor Visa & Super Visa",
    badge: "Temporary Resident Visa (TRV)",
    metaTitle: "Canada Visitor Visa & Super Visa Guide 2026 | Requirements, LICO & Insurance",
    metaDescription:
      "Visit Canada for tourism, family visits, or parent/grandparent stays. Learn Single Entry, 10-Year Multiple Entry Visas, and 10-Year Super Visa requirements ($100k insurance & LICO).",
    keywords: [
      "Canada visitor visa",
      "Canada tourist visa",
      "Super Visa Canada",
      "parent and grandparent visa Canada",
      "multiple entry visa Canada",
      "temporary resident visa Canada",
      "TRV Canada",
      "Canada visitor visa requirements",
      "Super Visa insurance Canada",
      "LICO Canada super visa",
    ],
    headline: "Canadian Visitor Visa & Super Visa",
    subtitle:
      "Travel to Canada for tourism, business, or family reunification with flexible Single Entry, 10-Year Multiple Entry, and 10-Year Super Visas for parents and grandparents.",
    snapshot: {
      programType: "Temporary Resident Visa (TRV) & Super Visa",
      processingRoute: "IRCC Portal / Canadian Visa Application Centre (VAC)",
      minLanguageCLB: "None required for visitor or Super Visa",
      workExperience: "None required (strictly non-working visitor status)",
      settlementFunds: "Sufficient funds for trip duration / LICO threshold for Super Visa sponsors",
    },
    introParagraphs: [
      "Visitor visas are provided to tourists, business guests, or visitors who want to visit their families in Canada for a limited amount of time. This program includes different kinds of visas provided to individuals or families for six months typically; however, this may change depending on the type of visa you avail under this program as the guidelines vary for each. The time duration usually ranges from a couple of days up to 6 months.",
      "The Multiple Entry Visa allows you to enter Canada for up to six months as many times as you want. Since a multiple-entry visa is issued based on passport validity, you get the opportunity to use it for up to ten years. The only condition is that you have to exit or renew your visitor record within each authorized six-month period.",
      "For parents and grandparents, the Canadian Super Visa allows parents and grandparents of Canadian permanent residents and citizens to enter Canada multiple times over a ten-year period, with each individual visit lasting up to two years, giving them sufficient time to spend with their children and grandchildren.",
    ],
    keyHighlights: [
      "10-Year Multiple Entry Visa allowing visits of up to 6 months per stay throughout passport validity.",
      "10-Year Super Visa for parents and grandparents with extended stays of up to 2 years per visit.",
      "Relatively easier process with fast online application filing through IRCC's portal.",
      "Guidance on family sponsorship financial agreements complying with federal LICO income thresholds.",
      "Full advisory on mandatory $100,000 CAD Canadian medical health insurance coverage.",
    ],
    requirements: [
      {
        title: "Standard Visitor Visa (Single & Multiple Entry)",
        description:
          "Core requirements for tourists, family visitors, and general short-term travelers.",
        points: [
          "Valid passport or travel document with validity extending past the intended stay.",
          "Proof of financial sufficiency (bank statements, investments, income proofs) to cover your entire stay in Canada.",
          "Demonstrate strong home country ties (employment, assets, family obligations) proving you will return home after your visit.",
          "Invitation letter from your Canadian host (if visiting relatives or attending weddings/events).",
          "Pass criminal background checks and upfront or requested immigration medical examinations.",
        ],
      },
      {
        title: "Multiple Entry Visa (Up to 10 Years)",
        description:
          "Long-term multi-entry authorization for frequent visitors to Canada.",
        points: [
          "Allows you to enter Canada for up to six months as many times as you want during its validity.",
          "Valid for up to 10 years or one month before your passport expires, whichever comes first.",
          "Holder must depart Canada or apply for a Visitor Record extension before each 6-month stay concludes.",
        ],
      },
      {
        title: "Super Visa Eligibility Requirements (Parents & Grandparents)",
        description:
          "Specialized extended-stay visa exclusively for parents and grandparents of Canadian PRs and citizens.",
        points: [
          "This visa is strictly for the biological or adoptive parents or grandparents of a permanent resident or citizen of Canada.",
          "Allows multiple entries to Canada for up to ten years with authorized stays of up to two years at a time per visit.",
          "Parent and Grandparent must pass an upfront IRCC medical examination by an approved panel physician.",
          "Must have Canadian medical insurance of at least $100,000 CAD coverage for a minimum of one year from the date of entry.",
          "Must have a written financial agreement and sponsorship declaration from the child or grandchild in Canada.",
          "The Canadian child or grandchild must prove annual household income meeting or exceeding the Low Income Cut-Off (LICO).",
        ],
      },
    ],
    additionalSections: [
      {
        title: "Suncore Immigration Solutions Consultation",
        content:
          "We have enabled hundreds of applicants to travel to Canada on a visit visa for various purposes: from attending weddings and meeting family members, to touring the country and experiencing Canadian culture. While visitor visas are widely sought after, applying for any visa—especially for first-timers—can be a daunting task. Suncore Immigration Solutions has a team of seasoned professionals that cater to your specific case, ensuring you do not miss critical details, proof of funds, or ties that guarantee a smooth, successful application!",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Purpose of Visit & Documentation",
        desc: "Establish your purpose of visit, compile bank statements, employment ties, and Canadian invitation letters.",
      },
      {
        step: "02",
        title: "Super Visa Undertaking & Insurance",
        desc: "For Super Visa applicants: verify your child's LICO income Notice of Assessment and secure $100k medical insurance.",
      },
      {
        step: "03",
        title: "Submit Online & Biometrics",
        desc: "Submit your online application through the IRCC portal and attend your local VAC for biometric fingerprinting.",
      },
      {
        step: "04",
        title: "Visa Stamping & Travel",
        desc: "Submit your passport for the visa counterfoil stamp and travel to Canada with multi-entry privileges.",
      },
    ],
    faqs: [
      {
        question: "How long can I stay in Canada on a visitor visa versus a Super Visa?",
        answer:
          "A regular visitor visa allows you to stay in Canada for up to 6 months per entry. A Super Visa allows parents and grandparents of Canadian citizens and PRs to stay for up to 2 years continuously without needing to apply for an extension.",
      },
      {
        question: "What are the financial requirements for sponsoring a Super Visa?",
        answer:
          "The sponsoring child or grandchild in Canada must prove that their household income meets or exceeds the federal Low Income Cut-Off (LICO) established by the Canadian government, demonstrated via Canada Revenue Agency (CRA) Notice of Assessment documents.",
      },
      {
        question: "Can I extend my visitor visa while inside Canada?",
        answer:
          "Yes! You can apply online for a Visitor Record to extend your authorized stay in Canada, provided you apply at least 30 days before your initial 6-month stay expires.",
      },
    ],
  },
  "documentation-and-naturalization-services": {
    slug: "documentation-and-naturalization-services",
    category: "services",
    title: "Documentation & Naturalization: Citizenship, Extensions & GCMS Notes",
    shortTitle: "Documentation & Naturalization",
    badge: "Legal & Status Services",
    metaTitle: "Canada Documentation & Naturalization 2026 | Citizenship, PR Renewal, Extensions & GCMS",
    metaDescription:
      "Complete Canadian documentation & naturalization services by Suncore Immigration. Canadian citizenship applications (3 in 5 years), visa extensions, status restoration, PR card renewal, and GCMS notes.",
    keywords: [
      "Canadian citizenship application",
      "naturalization Canada",
      "PR card renewal Canada",
      "Canada visa extension",
      "restoration of status Canada",
      "GCMS notes Canada",
      "CAIPS notes Canada",
      "IRCC documentation services",
      "Canadian citizenship requirements",
      "restore temporary resident status",
    ],
    headline: "Documentation & Naturalization Services",
    subtitle:
      "Secure your status at every stage of your Canadian journey: Canadian citizenship applications, PR card renewals, visa extensions, 90-day status restoration, and GCMS file notes.",
    snapshot: {
      programType: "Naturalization, Status Maintenance & Documentation",
      processingRoute: "Centralized Intake Office (CIO) & IRCC Digital Portals",
      minLanguageCLB: "CLB 4 in English or French (for Citizenship applicants aged 18-54)",
      workExperience: "N/A (Status maintenance, citizenship physical presence, or file disclosure)",
      settlementFunds: "IRCC statutory filing fees and renewal fee structures",
    },
    introParagraphs: [
      "Becoming a permanent resident and citizen in Canada is something that requires you to be attentive and aware of what is required of you in terms of files, deadlines, and documentation. Suncore Immigration Solutions provides dedicated services that help ease the process of naturalization and status maintenance for you!",
      "To become a naturalized citizen in Canada, you need to have lived at least 3 out of the last 5 years (1,095 days) in Canada as a permanent resident. Completing your citizenship application requires precise physical presence calculations, tax filing records, and document preparation before submission to the Centralized Intake Office (CIO).",
      "In addition to citizenship, maintaining legal status through visa extensions, 90-day status restoration, PR card renewals, and retrieving official CAIPS/GCMS case notes ensures that your Canadian journey remains seamless and protected at every step.",
    ],
    keyHighlights: [
      "End-to-end guidance for Canadian Citizenship Applications submitted to the Centralized Intake Office (CIO).",
      "Timely Visa Extension filing (30-40 days prior to expiry) ensuring legal Maintained Status in Canada.",
      "Status Restoration filings within the 90-day statutory window for expired student, worker, or visitor permits.",
      "Expedited Permanent Resident (PR) Card renewals for expiring, expired, lost, or damaged cards.",
      "Official CAIPS and Global Case Management System (GCMS) case notes retrieval within 4 to 6 weeks.",
    ],
    requirements: [
      {
        title: "Canadian Citizenship Application (Naturalization)",
        description:
          "Requirements to transition from Canadian Permanent Resident to a Canadian Citizen.",
        points: [
          "Must have lived in Canada for at least 3 out of the last 5 years (1,095 days) prior to applying.",
          "Must have met your personal income tax filing obligations for at least 3 tax years within the 5-year period.",
          "Must complete the Canadian Citizen Application form on the official IRCC portal with all supporting documents verified.",
          "Pay the required statutory government application fee and transmit complete files to the Centralized Intake Office (CIO).",
          "Applicants aged 18-54 must demonstrate basic English or French language proficiency (CLB 4) and pass the Canadian citizenship knowledge test.",
        ],
      },
      {
        title: "Visa Extension & Maintained Status",
        description:
          "Extending temporary student, visitor, or worker status legally within Canada.",
        points: [
          "If you are a student, visitor, or worker, you may feel the need to extend your visa or permit in Canada.",
          "You must ensure that you apply at least 30 to 40 days before your current visa/permit expires.",
          "Applying before your expiry date provides legal Maintained Status, allowing you to continue studying, working, or visiting under existing terms while waiting for your decision.",
        ],
      },
      {
        title: "Restoration of Temporary Resident Status (90 Days)",
        description:
          "Restoring legal temporary status after an authorized permit has expired.",
        points: [
          "In case your temporary permit expires, the Canadian immigration department allows you to restore your permit.",
          "You must apply within 90 days of the permit's expiry date.",
          "You must continue to fulfill all requirements for the specific category you are restoring into and pay restoration fees.",
          "You cannot work or study while the restoration application is under review until approval is granted.",
        ],
      },
      {
        title: "PR Card Renewal & Replacement",
        description:
          "Renewing or replacing your Canadian Permanent Resident Card.",
        points: [
          "You should apply for a PR card renewal if your card is expiring in less than 9 months or has already expired.",
          "Required if your card was lost, stolen, or destroyed, or if you need to change or correct personal information on it.",
          "As long as you are a permanent resident and have fulfilled the 730-day residency obligation, you can submit your PR card renewal.",
        ],
      },
      {
        title: "CAIPS & GCMS Case File Notes",
        description:
          "Official IRCC internal officer case management records and processing details.",
        points: [
          "The Computer Assisted Immigration Processing System (CAIPS) and Global Case Management System (GCMS) notes are used for visa processing worldwide.",
          "These official files contain the exact status of your application, notes written by the processing immigration officers, and detailed assessment reasons.",
          "Our team can retrieve your complete GCMS case notes within 4 to 6 weeks, providing vital insight into pending files or visa refusals.",
        ],
      },
    ],
    additionalSections: [
      {
        title: "Expert Assistance for Canadian Documentation",
        content:
          "If you want to know more about the process of Naturalization, citizenship testing, or the documentation required by the immigration department, feel free to reach out to Suncore Immigration Solutions! Our licensed team provides direct review and submission support to prevent costly delays.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Case Review & Eligibility",
        desc: "Evaluate your physical presence count, permit expiration timeline, or reason for GCMS notes retrieval.",
      },
      {
        step: "02",
        title: "Document Assembly & Forms",
        desc: "Complete official IRCC forms, gather tax filings, police clearances, travel logs, and fee receipts.",
      },
      {
        step: "03",
        title: "Submission to CIO / Portal",
        desc: "Submit your application to the Centralized Intake Office (CIO) or through the IRCC portal with tracking.",
      },
      {
        step: "04",
        title: "Biometrics, Oath & Delivery",
        desc: "Complete biometrics or your citizenship test & oath ceremony, and receive your new Canadian document.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to get Canadian Citizenship after applying?",
        answer:
          "Standard citizenship processing typically takes between 8 and 14 months after submitting your complete dossier to the Centralized Intake Office (CIO). You must complete your physical presence calculation, pass the citizenship test, and attend the oath ceremony.",
      },
      {
        question: "What happens if I miss the 90-day window to restore my status in Canada?",
        answer:
          "If you fail to apply for Restoration of Status within 90 days of your permit's expiry, you are no longer eligible for restoration from within Canada and must immediately depart the country to avoid compounding inadmissibility.",
      },
      {
        question: "How long do GCMS notes take to arrive?",
        answer:
          "GCMS notes typically arrive within 4 to 6 weeks from the date of submission through the Access to Information and Privacy (ATIP) framework, giving complete visibility into officer reasoning.",
      },
    ],
  },
  "naturalization-services": {
    slug: "naturalization-services",
    category: "services",
    title: "Documentation & Naturalization: Citizenship, Extensions & GCMS Notes",
    shortTitle: "Documentation & Naturalization",
    badge: "Legal & Status Services",
    metaTitle: "Canada Documentation & Naturalization 2026 | Citizenship, PR Renewal, Extensions & GCMS",
    metaDescription:
      "Complete Canadian documentation & naturalization services by Suncore Immigration. Canadian citizenship applications, visa extensions, status restoration, PR card renewal, and GCMS notes.",
    keywords: [
      "Canadian citizenship application",
      "naturalization Canada",
      "PR card renewal Canada",
      "Canada visa extension",
    ],
    headline: "Documentation & Naturalization Services",
    subtitle:
      "Secure your status at every stage of your Canadian journey: Canadian citizenship applications, PR card renewals, visa extensions, 90-day status restoration, and GCMS file notes.",
    snapshot: {
      programType: "Naturalization, Status Maintenance & Documentation",
      processingRoute: "Centralized Intake Office (CIO) & IRCC Digital Portals",
      minLanguageCLB: "CLB 4 in English or French (for Citizenship applicants aged 18-54)",
      workExperience: "N/A (Status maintenance, citizenship physical presence, or file disclosure)",
      settlementFunds: "IRCC statutory filing fees and renewal fee structures",
    },
    introParagraphs: [
      "Becoming a permanent resident and citizen in Canada is something that requires you to be attentive and aware of what is required of you in terms of files, deadlines, and documentation. Suncore Immigration Solutions provides dedicated services that help ease the process of naturalization and status maintenance for you!",
    ],
    keyHighlights: [
      "End-to-end guidance for Canadian Citizenship Applications submitted to the Centralized Intake Office (CIO).",
      "Timely Visa Extension filing (30-40 days prior to expiry) ensuring legal Maintained Status in Canada.",
      "Status Restoration filings within the 90-day statutory window for expired student, worker, or visitor permits.",
    ],
    requirements: [
      {
        title: "Canadian Citizenship Application (Naturalization)",
        description: "Requirements to transition from Canadian Permanent Resident to a Canadian Citizen.",
        points: [
          "Must have lived in Canada for at least 3 out of the last 5 years (1,095 days) prior to applying.",
          "Must complete the Canadian Citizen Application form with all supporting documents verified.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Case Review & Eligibility",
        desc: "Evaluate your physical presence count, permit expiration timeline, or reason for GCMS notes retrieval.",
      },
      {
        step: "02",
        title: "Document Assembly & Forms",
        desc: "Complete official IRCC forms, gather tax filings, police clearances, travel logs, and fee receipts.",
      },
      {
        step: "03",
        title: "Submission to CIO / Portal",
        desc: "Submit your application to the Centralized Intake Office (CIO) or through the IRCC portal with tracking.",
      },
      {
        step: "04",
        title: "Biometrics, Oath & Delivery",
        desc: "Complete biometrics or your citizenship test & oath ceremony, and receive your new Canadian document.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to get Canadian Citizenship after applying?",
        answer:
          "Standard citizenship processing typically takes between 8 and 14 months after submitting your complete dossier to the Centralized Intake Office (CIO).",
      },
    ],
  },
  "spousal-sponsorship": {
    slug: "spousal-sponsorship",
    category: "sponsorship",
    title: "Canadian Spousal & Partner Sponsorship (SOWP Included)",
    shortTitle: "Spousal Sponsorship",
    badge: "Family Class Sponsorship",
    metaTitle: "Canada Spousal Sponsorship Guide 2026 | Spouse, Common-Law & Open Work Permit",
    metaDescription:
      "Sponsor your spouse, common-law partner, or conjugal partner for Canadian Permanent Residence. Learn marriage proof, cohabitation records, Spousal Open Work Permit (SOWP), and 3-year undertaking.",
    keywords: [
      "Canada spousal sponsorship",
      "sponsor spouse Canada",
      "common law sponsorship Canada",
      "conjugal partner Canada",
      "spousal open work permit Canada",
      "SOWP Canada",
      "inland spousal sponsorship",
      "outland spousal sponsorship",
      "Canada family class sponsorship",
      "sponsor undertaking Canada",
    ],
    headline: "Canadian Spousal & Partner Sponsorship",
    subtitle:
      "Sponsor your legally married spouse, common-law partner, or conjugal partner for Canadian Permanent Residence, with immediate access to a Spousal Open Work Permit (SOWP).",
    snapshot: {
      programType: "Family Class Economic Sponsorship",
      processingRoute: "Inland / Outland Family Class & Spousal Open Work Permit (SOWP)",
      minLanguageCLB: "None required for sponsored spouse or partner",
      workExperience: "None required (Spousal Open Work Permit granted during processing)",
      settlementFunds: "Exempt from LICO (unless sponsoring with a dependent child who has a child)",
    },
    introParagraphs: [
      "In Spousal sponsorship, you can sponsor your spouse, a common-law partner, or even a conjugal partner to become a permanent resident of Canada. Family reunification is a cornerstone of Canadian immigration, providing spouses and partners the freedom to build their lives together in Canada.",
      "If your spouse is sponsoring you to become a permanent resident of Canada, the good news for you is that you can now avail of an open work permit (Spousal Open Work Permit - SOWP) which will allow you to work with few restrictions while your application is being processed.",
      "In order to submit your work permit application, you need to have an authentic status in Canada as a student, visitor, worker, etc., along with your permanent residency application. You will then be asked to fulfill standard medical examination and police record clearance requirements, and provide undeniable proof of relationship with your Canadian sponsor.",
    ],
    keyHighlights: [
      "Sponsor your legally married spouse, common-law partner, or conjugal partner.",
      "Eligible for a Spousal Open Work Permit (SOWP) to work full-time anywhere in Canada while your PR application is processed.",
      "Exempt from minimum income (LICO) requirements for sponsoring spouses without dependent grandchildren.",
      "Both Inland (living together in Canada) and Outland (partner living abroad) routes supported.",
      "3-Year Undertaking guaranteeing essential care and shelter for your sponsored partner.",
    ],
    requirements: [
      {
        title: "Recognized Relationship Categories & Proofs",
        description:
          "Eligibility criteria and evidentiary requirements for each recognized partnership category.",
        points: [
          "Spouse: You must provide an official marriage certificate to prove that your marriage is legal and valid in Canada and the country you got married in.",
          "Common-Law Partner: You must prove your joint finances, leases, contracts, bills, photographs, and shared residence showing you have lived together in a conjugal relationship for at least 12 continuous ongoing months.",
          "Conjugal Partner: Canadian law requires you to prove that you cannot live together or marry because of significant external barriers: immigration barriers, illegal divorce from a previous partner, or prohibited sexual orientation in your home country.",
        ],
      },
      {
        title: "Spousal Open Work Permit (SOWP)",
        description:
          "Open employment authorization available to sponsored partners during inland processing.",
        points: [
          "Allows the sponsored spouse or partner to work legally for any employer in Canada.",
          "Requires holding authentic temporary resident status in Canada as a student, visitor, or worker.",
          "Submitted concurrently with or after receiving an Acknowledgement of Receipt (AOR) for the inland PR application.",
          "Must complete an upfront medical examination and submit clean police clearances.",
        ],
      },
      {
        title: "Eligibility Requirements of the Sponsor",
        description:
          "Mandatory legal and residency qualifications for the Canadian sponsor.",
        points: [
          "Must be at least 18 years of age or older at the time of filing.",
          "Must be a Canadian citizen, permanent resident living in Canada, or person registered under the Canadian Indian Act.",
          "Must sign a formal undertaking promising to provide for the basic requirements of the sponsored person.",
          "Must sign an official sponsorship agreement with the sponsored person.",
          "Exempt from meeting the LICO income threshold for the past 12 months, except when sponsoring a spouse, common-law partner, or conjugal partner with a dependent child who has a dependent child of their own.",
        ],
      },
      {
        title: "Sponsor Restrictions & Disqualifications",
        description:
          "Conditions under which an individual is barred from sponsoring a partner.",
        points: [
          "You will not be eligible to sponsor if receiving social assistance for a reason other than a disability.",
          "Cannot sponsor if in undischarged bankruptcy.",
          "Cannot sponsor if subject to an active removal order from Canada.",
          "Cannot sponsor if convicted of a violent crime, an offense of a sexual nature, or an offense causing bodily harm to a family member.",
          "Cannot sponsor if detained in any penitentiary, jail, reformatory, or prison.",
          "Cannot sponsor if you did not declare your relative on your own permanent resident application.",
          "Cannot sponsor if you were previously sponsored as a spouse, common-law partner, or conjugal partner and became a PR less than 5 years ago.",
        ],
      },
      {
        title: "Length of Sponsorship Undertaking",
        description:
          "Statutory duration of the sponsor's financial responsibility.",
        points: [
          "The sponsor's legal undertaking lasts for 3 years from the day the sponsored partner becomes a permanent resident of Canada.",
          "The undertaking remains legally binding even in the event of divorce, separation, or relationship breakdown.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Category & Relationship Proof",
        desc: "Determine your partnership stream (Spouse, Common-law, Conjugal) and assemble marriage/cohabitation records.",
      },
      {
        step: "02",
        title: "PR & SOWP Application",
        desc: "Draft the permanent residence sponsorship package along with the Spousal Open Work Permit (if inland).",
      },
      {
        step: "03",
        title: "Submit to IRCC & Biometrics",
        desc: "Lodge your complete digital dossier through the IRCC PR portal and complete biometrics and medicals.",
      },
      {
        step: "04",
        title: "Work Permit & PR Landing",
        desc: "Receive your Spousal Open Work Permit, obtain PR approval, and celebrate permanent residency in Canada.",
      },
    ],
    faqs: [
      {
        question: "Can my spouse work in Canada while the sponsorship application is processing?",
        answer:
          "Yes! Under Inland Spousal Sponsorship, your spouse or partner can apply for a Spousal Open Work Permit (SOWP), allowing them to work for any employer in Canada while awaiting their permanent residency decision.",
      },
      {
        question: "Do I need to meet a minimum income to sponsor my spouse or common-law partner?",
        answer:
          "In most cases, no! There is no Low Income Cut-Off (LICO) minimum income requirement to sponsor a spouse, common-law partner, or conjugal partner, unless the sponsored partner has a dependent child who has a child of their own.",
      },
      {
        question: "How long is the sponsorship undertaking for a spouse?",
        answer:
          "The undertaking for a sponsored spouse, common-law partner, or conjugal partner lasts for 3 years starting from the day they officially become a Canadian Permanent Resident.",
      },
    ],
  },
  "child-sponsorship": {
    slug: "child-sponsorship",
    category: "sponsorship",
    title: "Canadian Child & Adopted Child Sponsorship",
    shortTitle: "Child Sponsorship",
    badge: "Family Class Sponsorship",
    metaTitle: "Canada Child & Adopted Child Sponsorship Guide 2026 | Eligibility & Undertaking",
    metaDescription:
      "Sponsor your biological or adopted dependent child for Canadian Permanent Residence. Learn age limits (<22 years), dependency proofs, sponsor eligibility, and 10-year undertaking.",
    keywords: [
      "Canada child sponsorship",
      "sponsor child Canada",
      "sponsor adopted child Canada",
      "dependent child sponsorship Canada",
      "Canada family sponsorship child",
      "child permanent residence Canada",
      "undertaking for child Canada",
    ],
    headline: "Child & Adopted Child Sponsorship",
    subtitle:
      "Reunite with your biological or adopted dependent children in Canada with permanent residence status and full healthcare and education rights.",
    snapshot: {
      programType: "Family Class Dependent Child Sponsorship",
      processingRoute: "IRCC Family Class Portal & Centralized Intake Processing",
      minLanguageCLB: "None required for dependent children",
      workExperience: "None required",
      settlementFunds: "Exempt from LICO in most cases (unless child has dependent child)",
    },
    introParagraphs: [
      "People living in Canada as residents or citizens can also sponsor their children who are dependent on them. The child can be biological, a step-child, or legally adopted under the age of 22 years at the time of becoming a permanent resident.",
      "Canada's family reunification programs are designed to keep families united, ensuring dependent children obtain permanent residency and enjoy universal public healthcare, schooling, and a secure future.",
      "Suncore Immigration Solutions assists families in gathering official birth registries, dependency documentation, adoption records, and income statements to make child sponsorship seamless and successful.",
    ],
    keyHighlights: [
      "Sponsor biological, step, or internationally adopted dependent children.",
      "Children under 22 years of age qualify as dependents (children 22+ qualify if dependent due to physical or mental health).",
      "Exempt from minimum income (LICO) in standard dependent child cases.",
      "Grants direct Canadian Permanent Residency with access to provincial healthcare and education.",
      "Comprehensive undertaking protecting the welfare and support of the child in Canada.",
    ],
    requirements: [
      {
        title: "Eligibility Requirements of the Sponsor",
        description:
          "Qualifications for Canadian citizens and permanent residents sponsoring a child.",
        points: [
          "Must be at least 18 years of age or older.",
          "Must be a Canadian citizen, permanent resident living in Canada, or registered Indian under the Indian Act.",
          "Must sign an undertaking promising to provide for the basic requirements of the sponsored child.",
          "Must sign an official agreement with the sponsored child (if 18 or older).",
          "Meet the LICO minimum income requirement only in cases where the dependent child has a dependent child of their own.",
        ],
      },
      {
        title: "Proofs Needed for Child Sponsorship",
        description:
          "Mandatory documentation verifying relationship, custody, and dependency.",
        points: [
          "Must prove your relationship with your child through official long-form birth certificates and legal adoption orders.",
          "Must provide proof of custody, parental consent, and legal dependency.",
          "Must provide upfront or requested medical examination records by an IRCC-approved panel physician.",
          "Must provide police clearance certificates for dependent children aged 18 and older.",
          "Must provide an income statement and proof of financial stability showing you will be able to take care of the dependent child.",
          "All documents must be in English or French, or accompanied by certified translations.",
        ],
      },
      {
        title: "Length of Undertaking",
        description:
          "Statutory period of financial support required for dependent children.",
        points: [
          "For biological or adopted children under the age of 22: The undertaking lasts for 10 years or until the day the child turns 25 years old (whichever comes first) from the date of PR landing.",
          "For dependent children above the age of 22: The undertaking lasts for 3 years from the date they become a permanent resident of Canada.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Custody & Age Audit",
        desc: "Verify your child's age under 22, legal custody, and parental consent documentation.",
      },
      {
        step: "02",
        title: "Document Preparation",
        desc: "Compile birth certificates, adoption papers, medicals, police clearances, and income statements.",
      },
      {
        step: "03",
        title: "Lodge Application",
        desc: "Submit your complete family class sponsorship package through the IRCC permanent resident portal.",
      },
      {
        step: "04",
        title: "PR Visa & Landing",
        desc: "Receive Confirmation of Permanent Residence (COPR) and welcome your child to Canada.",
      },
    ],
    faqs: [
      {
        question: "Can I sponsor my adopted child to Canada?",
        answer:
          "Yes! Canadian citizens and permanent residents can sponsor an adopted child under 22 years of age, provided the adoption complies with the laws of both Canada and the child's country of origin.",
      },
      {
        question: "What is the age limit for sponsoring a dependent child?",
        answer:
          "The child must be under 22 years of age and not married or in a common-law relationship. Children aged 22 or older qualify if they have been financially dependent due to a physical or mental health condition since before age 22.",
      },
      {
        question: "How long is the sponsorship undertaking for a child?",
        answer:
          "For children under 22, the undertaking lasts for 10 years or until the child turns 25 (whichever comes first). For children 22 or older, the undertaking lasts for 3 years.",
      },
    ],
  },
  "child-and-adopted-child-sponsorship": {
    slug: "child-and-adopted-child-sponsorship",
    category: "sponsorship",
    title: "Canadian Child & Adopted Child Sponsorship",
    shortTitle: "Child Sponsorship",
    badge: "Family Class Sponsorship",
    metaTitle: "Canada Child & Adopted Child Sponsorship Guide 2026 | Eligibility & Undertaking",
    metaDescription:
      "Sponsor your biological or adopted dependent child for Canadian Permanent Residence. Learn age limits (<22 years), dependency proofs, sponsor eligibility, and 10-year undertaking.",
    keywords: [
      "Canada child sponsorship",
      "sponsor child Canada",
      "sponsor adopted child Canada",
    ],
    headline: "Child & Adopted Child Sponsorship",
    subtitle:
      "Reunite with your biological or adopted dependent children in Canada with permanent residence status and full healthcare and education rights.",
    snapshot: {
      programType: "Family Class Dependent Child Sponsorship",
      processingRoute: "IRCC Family Class Portal & Centralized Intake Processing",
      minLanguageCLB: "None required for dependent children",
      workExperience: "None required",
      settlementFunds: "Exempt from LICO in most cases",
    },
    introParagraphs: [
      "People living in Canada as residents or citizens can also sponsor their children who are dependent on them. The child can be biological, a step-child, or legally adopted under the age of 22 years at the time of becoming a permanent resident.",
    ],
    keyHighlights: [
      "Sponsor biological, step, or internationally adopted dependent children.",
      "Children under 22 years of age qualify as dependents.",
      "Exempt from minimum income (LICO) in standard dependent child cases.",
    ],
    requirements: [
      {
        title: "Eligibility Requirements of the Sponsor",
        description: "Qualifications for Canadian citizens and permanent residents sponsoring a child.",
        points: [
          "Must be at least 18 years of age or older.",
          "Must be a Canadian citizen, permanent resident living in Canada, or registered Indian under the Indian Act.",
          "Must sign an undertaking promising to provide for the basic requirements of the sponsored child.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Custody & Age Audit",
        desc: "Verify your child's age under 22, legal custody, and parental consent documentation.",
      },
      {
        step: "02",
        title: "Document Preparation",
        desc: "Compile birth certificates, adoption papers, medicals, police clearances, and income statements.",
      },
      {
        step: "03",
        title: "Lodge Application",
        desc: "Submit your complete family class sponsorship package through the IRCC permanent resident portal.",
      },
      {
        step: "04",
        title: "PR Visa & Landing",
        desc: "Receive Confirmation of Permanent Residence (COPR) and welcome your child to Canada.",
      },
    ],
    faqs: [
      {
        question: "Can I sponsor my adopted child to Canada?",
        answer:
          "Yes! Canadian citizens and permanent residents can sponsor an adopted child under 22 years of age.",
      },
    ],
  },
  "parents-and-grandparents-sponsorship": {
    slug: "parents-and-grandparents-sponsorship",
    category: "sponsorship",
    title: "Parents & Grandparents Sponsorship (PGP)",
    shortTitle: "Parents & Grandparents",
    badge: "Family Class Sponsorship",
    metaTitle: "Canada Parents & Grandparents Sponsorship (PGP) 2026 | LICO + 30% & Undertaking",
    metaDescription:
      "Sponsor your parents and grandparents for Canadian Permanent Residence through the PGP program. Learn LICO + 30% income requirements, 20-year undertaking, and Super Visa alternative.",
    keywords: [
      "parents and grandparents sponsorship Canada",
      "PGP Canada",
      "sponsor parents Canada",
      "sponsor grandparents Canada",
      "LICO plus 30 Canada",
      "parents PR Canada",
      "PGP lottery Canada",
      "super visa vs PGP",
      "family sponsorship parents Canada",
    ],
    headline: "Parents & Grandparents Sponsorship (PGP)",
    subtitle:
      "Sponsor your parents and grandparents for Canadian Permanent Residence, or leverage the 10-Year Super Visa for immediate family reunification.",
    snapshot: {
      programType: "Family Class Parents & Grandparents Program (PGP)",
      processingRoute: "Interest to Sponsor Lottery & IRCC PR Application",
      minLanguageCLB: "None required for sponsored parents or grandparents",
      workExperience: "None required",
      settlementFunds: "Must meet LICO + 30% for 3 consecutive tax years (CRA NOA proof)",
    },
    introParagraphs: [
      "Family sponsorship also covers parent and grandparent sponsorship as it allows Canadian residents or citizens to sponsor their immediate family members for Canadian Permanent Residence.",
      "The Parents and Grandparents Program (PGP) is a highly prestigious immigration pathway operated through an intake lottery. Sponsors must demonstrate financial capability to support their parents or grandparents by meeting the federal Low Income Cut-Off plus 30% (LICO + 30%) for three consecutive tax years.",
      "Parents also have the option to apply through a Super Visa if their children are unable to sponsor them immediately or have not yet been selected in the annual PGP lottery. Suncore Immigration Solutions provides complete evaluation of both options to keep families united.",
    ],
    keyHighlights: [
      "Direct pathway to Canadian Permanent Residence for biological or adoptive parents and grandparents.",
      "Co-signing permitted: Combine income with your spouse or common-law partner to meet LICO + 30%.",
      "Full access to universal Canadian healthcare upon landing as a Permanent Resident.",
      "10-Year Super Visa available as an immediate alternative (up to 2 years stay per visit).",
      "20-Year Undertaking ensuring elderly family members are supported responsibly.",
    ],
    requirements: [
      {
        title: "Eligibility Requirements of the Sponsor",
        description:
          "Mandatory criteria for Canadian sponsors applying under the PGP stream.",
        points: [
          "Must be 18 years of age or older at the time of application.",
          "Must be a Canadian citizen, permanent resident living in Canada, or registered Indian under the Indian Act.",
          "Must sign an undertaking promising to provide for the basic requirements of the sponsored parent/grandparent.",
          "Must sign an agreement with the sponsored parent/grandparent outlining mutual obligations.",
          "Must meet the Minimum Necessary Income (LICO + 30%) for the 3 previous taxation years, proved exclusively through Canada Revenue Agency (CRA) Notices of Assessment.",
        ],
      },
      {
        title: "Financial Evaluation (LICO + 30% for 3 Tax Years)",
        description:
          "Demonstrating consistent income capability for multi-generational sponsorship.",
        points: [
          "Sponsors must meet or exceed the LICO + 30% threshold for each of the 3 taxation years prior to applying.",
          "Income can be pooled with a spouse or common-law partner as a co-signer.",
          "Household size count includes the sponsor, spouse, dependent children, previously sponsored persons, and the parents/grandparents plus their accompanying dependents.",
        ],
      },
      {
        title: "Super Visa Immediate Alternative",
        description:
          "Alternative extended-stay travel visa for parents and grandparents.",
        points: [
          "Parents also have the option to apply through a Super Visa if their children are unable to sponsor them or have not been drawn in the PGP lottery.",
          "Super Visa grants multi-entry access for up to 10 years, with stays of up to 2 years at a time.",
          "Requires Canadian medical insurance of $100,000 CAD and sponsor income meeting standard LICO for 1 year.",
        ],
      },
      {
        title: "Length of Undertaking (20 Years)",
        description:
          "Statutory duration of financial responsibility for parents and grandparents.",
        points: [
          "Your parent, grandparent, or accompanying dependents have an undertaking of 20 years from the day they become permanent residents of Canada.",
          "The sponsor is legally obligated to repay any provincial social assistance paid to the sponsored person during this 20-year period.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "3-Year Income Review",
        desc: "Examine CRA Notices of Assessment for the past 3 tax years to verify household LICO + 30% compliance.",
      },
      {
        step: "02",
        title: "Interest to Sponsor & ITA",
        desc: "Submit your Interest to Sponsor profile and await your official Invitation to Apply (ITA) from IRCC.",
      },
      {
        step: "03",
        title: "Full Dossier Lodgement",
        desc: "Submit complete family class sponsorship forms, parent birth certificates, medicals, and police certificates.",
      },
      {
        step: "04",
        title: "Permanent Residency Confirmation",
        desc: "Receive Confirmation of Permanent Residence (COPR) and welcome your parents to Canada.",
      },
    ],
    faqs: [
      {
        question: "Can my spouse co-sign the parent sponsorship application?",
        answer:
          "Yes! Your spouse or common-law partner can co-sign your PGP sponsorship application, allowing you to combine your incomes to meet the LICO + 30% threshold for all 3 required taxation years.",
      },
      {
        question: "What is the income requirement for the Parents and Grandparents Program?",
        answer:
          "You must prove that your household income met or exceeded the federal Low Income Cut-Off plus 30% (LICO + 30%) for each of the three taxation years prior to applying, verified exclusively through CRA Notices of Assessment.",
      },
      {
        question: "How long is the sponsorship undertaking for parents and grandparents?",
        answer:
          "The sponsorship undertaking for parents and grandparents lasts for 20 years from the day they officially become Canadian Permanent Residents.",
      },
    ],
  },
  "parent-and-grandparent-sponsorship": {
    slug: "parent-and-grandparent-sponsorship",
    category: "sponsorship",
    title: "Parents & Grandparents Sponsorship (PGP)",
    shortTitle: "Parents & Grandparents",
    badge: "Family Class Sponsorship",
    metaTitle: "Canada Parents & Grandparents Sponsorship (PGP) 2026 | LICO + 30% & Undertaking",
    metaDescription:
      "Sponsor your parents and grandparents for Canadian Permanent Residence through the PGP program. Learn LICO + 30% income requirements, 20-year undertaking, and Super Visa alternative.",
    keywords: [
      "parents and grandparents sponsorship Canada",
      "PGP Canada",
      "sponsor parents Canada",
    ],
    headline: "Parents & Grandparents Sponsorship (PGP)",
    subtitle:
      "Sponsor your parents and grandparents for Canadian Permanent Residence, or leverage the 10-Year Super Visa for immediate family reunification.",
    snapshot: {
      programType: "Family Class Parents & Grandparents Program (PGP)",
      processingRoute: "Interest to Sponsor Lottery & IRCC PR Application",
      minLanguageCLB: "None required for sponsored parents or grandparents",
      workExperience: "None required",
      settlementFunds: "Must meet LICO + 30% for 3 consecutive tax years",
    },
    introParagraphs: [
      "Family sponsorship also covers parent and grandparent sponsorship as it allows Canadian residents or citizens to sponsor their immediate family members for Canadian Permanent Residence.",
    ],
    keyHighlights: [
      "Direct pathway to Canadian Permanent Residence for biological or adoptive parents and grandparents.",
      "Co-signing permitted: Combine income with your spouse or common-law partner to meet LICO + 30%.",
    ],
    requirements: [
      {
        title: "Eligibility Requirements of the Sponsor",
        description: "Mandatory criteria for Canadian sponsors applying under the PGP stream.",
        points: [
          "Must be 18 years of age or older at the time of application.",
          "Must be a Canadian citizen, permanent resident living in Canada, or registered Indian under the Indian Act.",
          "Must meet LICO + 30% for the 3 previous taxation years.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "3-Year Income Review",
        desc: "Examine CRA Notices of Assessment for the past 3 tax years to verify household LICO + 30% compliance.",
      },
      {
        step: "02",
        title: "Interest to Sponsor & ITA",
        desc: "Submit your Interest to Sponsor profile and await your official Invitation to Apply (ITA) from IRCC.",
      },
      {
        step: "03",
        title: "Full Dossier Lodgement",
        desc: "Submit complete family class sponsorship forms, parent birth certificates, medicals, and police certificates.",
      },
      {
        step: "04",
        title: "Permanent Residency Confirmation",
        desc: "Receive Confirmation of Permanent Residence (COPR) and welcome your parents to Canada.",
      },
    ],
    faqs: [
      {
        question: "Can my spouse co-sign the parent sponsorship application?",
        answer:
          "Yes! Your spouse or common-law partner can co-sign your PGP sponsorship application.",
      },
    ],
  },
  "refugee-and-asylum": {
    slug: "refugee-and-asylum",
    category: "asylum",
    title: "Canada Asylum & Refugee Protection: In-Land Claims & IRB Defense",
    shortTitle: "Asylum & Refugee Claims",
    badge: "Refugee & Humanitarian Protection",
    metaTitle: "Canada Asylum & Refugee Claims Guide 2026 | In-Land Process, IRB Hearings & H&C",
    metaDescription:
      "Comprehensive legal guide to Canadian asylum claims, Refugee Protection Division (RPD/IRB) hearings, Basis of Claim (BOC) preparation, open work permits, and Humanitarian & Compassionate (H&C) applications.",
    keywords: [
      "Canada asylum claim",
      "Canada refugee protection",
      "Refugee Protection Division IRB",
      "Basis of Claim BOC Canada",
      "Canada in-land refugee process",
      "Convention Refugee Canada",
      "Person in need of protection Canada",
      "Humanitarian and compassionate Canada",
      "Pre-removal risk assessment PRRA",
      "Canada refugee work permit",
      "asylum lawyer Canada",
      "IRB hearing preparation",
    ],
    headline: "Canada Asylum & Refugee Protection",
    subtitle:
      "Compassionate, licensed legal representation for Convention Refugees, Persons in Need of Protection, and Humanitarian & Compassionate (H&C) cases across Canada.",
    snapshot: {
      programType: "Refugee Protection (In-Land & POE) / Protected Person Status",
      processingRoute: "IRCC Portal / CBSA Port of Entry & Immigration and Refugee Board (IRB)",
      minLanguageCLB: "No language requirement (Official IRB interpreters provided free of charge)",
      workExperience: "None required (Eligible for Open Work Permit & Interim Federal Health)",
      settlementFunds: "None required (Federal resettlement support & social assistance available)",
    },
    introParagraphs: [
      "Canada is internationally recognized for its humanitarian tradition of offering sanctuary to individuals fleeing war, armed conflict, state-sponsored violence, or severe human rights abuses. Under the Canadian Immigration and Refugee Protection Act (IRPA) and the 1951 United Nations Refugee Convention, Canada provides legal protection to foreign nationals who cannot safely return to their home countries.",
      "The Canadian refugee determination process has two main entry streams: In-Land Refugee Claims submitted electronically through the IRCC portal by individuals already within Canada, and Port of Entry (POE) Claims made directly upon arrival at a Canadian international airport, land border, or marine terminal through the Canada Border Services Agency (CBSA). Once eligibility is determined, claims are referred to the Immigration and Refugee Board of Canada (IRB)—an independent quasi-judicial tribunal.",
      "At Suncore Immigration Solutions, our licensed legal consultants provide end-to-end advocacy. From preparing an exhaustive Basis of Claim (BOC) narrative and assembling corroborating country condition packages to representing you before the Refugee Protection Division (RPD), we ensure your story is articulated clearly, credibly, and persuasively.",
    ],
    keyHighlights: [
      "Legal protection from removal (Principle of Non-Refoulement) while your claim is under consideration.",
      "Immediate eligibility for an open work permit and provincial health coverage (Interim Federal Health Program - IFHP).",
      "Basis of Claim (BOC) narrative preparation with detailed factual evidence and human rights documentation.",
      "Comprehensive hearing preparation for the Refugee Protection Division (RPD) with official interpreters provided.",
      "Direct pathway to apply for Canadian Permanent Residence for you and your family upon claim approval.",
    ],
    requirements: [
      {
        title: "Convention Refugee Standard (Section 96 IRPA)",
        description:
          "For individuals with a well-founded fear of persecution in their country of origin or habitual residence.",
        points: [
          "Well-founded fear of persecution based on at least one of five recognized grounds: Race, Religion, Nationality, Membership in a particular social group (e.g., gender, sexual orientation, caste, family lineage), or Political Opinion.",
          "Demonstrate that persecution is conducted by state authorities, or by non-state actors that the state cannot or will not effectively protect you against.",
          "Inability or genuine unwillingness to seek police or state protection in your home country due to objective fear.",
          "Absence of an internal flight alternative (IFA)—meaning there is no region in your country where you could relocate and live safely without unreasonable hardship.",
        ],
      },
      {
        title: "Person in Need of Protection Standard (Section 97 IRPA)",
        description:
          "For individuals who face direct personal danger if returned to their country of nationality.",
        points: [
          "Direct danger of torture by state officials or acting agents.",
          "Substantial grounds to believe you would face a serious risk to your life upon removal.",
          "Risk of cruel and unusual treatment or punishment by authorities or non-state groups.",
          "Risk must be personal (not faced generally by the entire civilian population) and cannot be the consequence of lawful criminal sanctions consistent with international norms.",
        ],
      },
      {
        title: "Inadmissibility & Safe Third Country Rules",
        description:
          "Statutory criteria that dictate eligibility for referral to the Immigration and Refugee Board.",
        points: [
          "Safe Third Country Agreement (STCA): Applies to land border crossings from the United States, subject to exceptions (family member exception, unaccompanied minors, valid Canadian visa holders).",
          "Must not have been previously recognized as a Convention Refugee by Canada or another country offering durable protection.",
          "Must not have had a previous refugee claim rejected, abandoned, or withdrawn before the IRB.",
          "Must not be inadmissible on grounds of serious criminality, security violations, organized crime, or crimes against humanity.",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Claim Submission & Basis of Claim (BOC) Drafting",
        desc: "File your in-land claim online via the IRCC eApp or declare at a CBSA port of entry. Complete the crucial Basis of Claim (BOC) form outlining your narrative and fear of persecution.",
      },
      {
        step: "02",
        title: "Eligibility Interview & Claimant Document (RPCD)",
        desc: "Attend your IRCC or CBSA appointment for biometrics (fingerprints and photo), identity verification, and issuance of your Refugee Protection Claimant Document (RPCD).",
      },
      {
        step: "03",
        title: "Open Work Permit & Health Coverage Activation",
        desc: "Undergo your immigration medical exam, receive free healthcare through the Interim Federal Health Program (IFHP), and obtain an Open Work Permit to support yourself.",
      },
      {
        step: "04",
        title: "RPD Tribunal Hearing & Witness Testimony",
        desc: "Appear before an independent IRB decision-maker. Present corroborating country reports, medical/psychological evaluations, and personal witness statements with your counsel.",
      },
      {
        step: "05",
        title: "Notice of Decision & Permanent Residence Application",
        desc: "Upon a positive decision granting Protected Person status, immediately apply for Canadian Permanent Residence for yourself and all eligible family members in Canada or abroad.",
      },
    ],
    additionalSections: [
      {
        title: "Humanitarian & Compassionate (H&C) Applications (Section 25 IRPA)",
        content:
          "For foreign nationals in Canada who face exceptional hardship but do not strictly fall under refugee definitions, Section 25 of the IRPA allows the Minister to grant Permanent Residence on Humanitarian and Compassionate grounds. Key assessment factors include:",
        list: [
          "Degree of establishment in Canada (employment stability, volunteer work, home ownership, family integration).",
          "The Best Interests of any Child (BIOC) directly affected by a potential removal from Canada.",
          "Adverse conditions, health system deficits, or severe personal disruption in the country of origin.",
          "Family ties and emotional dependencies built within Canadian communities over years.",
        ],
      },
      {
        title: "Refugee Appeal Division (RAD) & Judicial Review",
        content:
          "If an initial claim is rejected by the Refugee Protection Division (RPD), legal avenues for appeal remain. Claimants typically have 15 days to file a Notice of Appeal to the Refugee Appeal Division (RAD) to challenge factual or legal errors. If the RAD confirms the refusal or if a claim is RAD-exempt, counsel can file for Leave and Judicial Review before the Federal Court of Canada to seek a fresh redetermination.",
      },
    ],
    faqs: [
      {
        question: "Can I work legally in Canada while waiting for my refugee hearing?",
        answer:
          "Yes! Once your claim is deemed eligible and you have completed your immigration medical examination, you can apply for a fee-exempt Open Work Permit from IRCC. This allows you to work legally for any Canadian employer anywhere in Canada.",
      },
      {
        question: "What is the Basis of Claim (BOC) form and why is it so important?",
        answer:
          "The Basis of Claim (BOC) is the central legal document in your Canadian asylum application. It documents your identity, life history, detailed account of the events leading to your flight, reasons you fear returning, and evidence of failed state protection. Inconsistencies or omissions in your BOC can severely damage your credibility at the IRB hearing.",
      },
      {
        question: "Can I sponsor my spouse and children if my refugee claim is approved?",
        answer:
          "Yes! When the IRB approves your claim and grants you Protected Person status, you can submit your application for Canadian Permanent Residence and concurrently sponsor your spouse, partner, and dependent children—whether they are currently residing with you in Canada or living abroad—through the Concurrent Processing stream.",
      },
      {
        question: "What healthcare benefits do refugee claimants receive in Canada?",
        answer:
          "Refugee claimants receive coverage under the Interim Federal Health Program (IFHP). This federal program pays for essential medical services including doctors' visits, emergency hospital services, prescription medications, laboratory testing, and basic diagnostic care throughout your claim processing.",
      },
      {
        question: "What should I do if my refugee claim is denied by the RPD?",
        answer:
          "If your claim is rejected by the Refugee Protection Division, you may have the legal right to appeal to the Refugee Appeal Division (RAD) within 15 calendar days. Alternatively, you may apply for Leave and Judicial Review before the Federal Court of Canada, or apply for a Pre-Removal Risk Assessment (PRRA) or Humanitarian & Compassionate (H&C) review.",
      },
    ],
  },
};

export const IMMIGRATION_PROGRAM_LIST = Object.values(IMMIGRATION_PROGRAMS).filter(
  (prog) =>
    (!prog.category || prog.category === "immigrate") &&
    prog.slug !== "provisional-program"
);

export const SPONSORSHIP_PROGRAM_LIST = [
  IMMIGRATION_PROGRAMS["spousal-sponsorship"],
  IMMIGRATION_PROGRAMS["child-sponsorship"],
  IMMIGRATION_PROGRAMS["parents-and-grandparents-sponsorship"],
];

export const BUSINESS_PROGRAM_LIST = [
  IMMIGRATION_PROGRAMS["start-up-visa"],
  IMMIGRATION_PROGRAMS["provincial-business-program"],
];

export const STUDY_PROGRAM_LIST = [
  IMMIGRATION_PROGRAMS["study-in-canada"],
  IMMIGRATION_PROGRAMS["study-in-europe"],
  IMMIGRATION_PROGRAMS["australian-study-visa"],
];

export const SERVICES_PROGRAM_LIST = [
  IMMIGRATION_PROGRAMS["work-visa"],
  IMMIGRATION_PROGRAMS["visitor-visa"],
  IMMIGRATION_PROGRAMS["documentation-and-naturalization-services"],
];

export const ASYLUM_PROGRAM_LIST = [
  IMMIGRATION_PROGRAMS["refugee-and-asylum"],
];

export const ALL_PROGRAM_LIST = [
  ...IMMIGRATION_PROGRAM_LIST,
  ...SPONSORSHIP_PROGRAM_LIST,
  ...BUSINESS_PROGRAM_LIST,
  ...STUDY_PROGRAM_LIST,
  ...SERVICES_PROGRAM_LIST,
  ...ASYLUM_PROGRAM_LIST,
];
