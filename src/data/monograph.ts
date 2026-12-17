export interface ImpactPillar {
  title: string;
  focus: string;
  summary: string;
}

export interface CareerChapter {
  id: string;
  period: string;
  organization: string;
  role: string;
  place: string;
  note: string;
}

export interface VerbatimVoice {
  numeral: string;
  theme: string;
  quote: string;
  citation: string;
}

export interface PressEntry {
  year: string;
  outlet: string;
  title: string;
  href: string;
}

export const GLOBAL_RECOGNITION = [
  "Forbes 30 Under 30",
  "United Nations",
  "World Energy Council",
  "Warwick Business School",
  "The Express Tribune",
  "Dawn",
];

export const ADVISORY_PILLARS: ImpactPillar[] = [
  {
    title: "Women’s Economic Empowerment",
    focus: "Leadership & Ownership",
    summary:
      "Moving marginalized women from passive aid recipients to enterprise owners—from rural Roshna Bibis to national economic policy.",
  },
  {
    title: "Multi-Sectorial Partnerships",
    focus: "Public & Private Alignment",
    summary:
      "Designing ‘win-win’ alliances across governments, UN agencies, multilateral lenders, and private capital that endure beyond donor cycles.",
  },
  {
    title: "Climate & Green Economy",
    focus: "Inclusive Transition",
    summary:
      "Championing climate-smart agriculture, off-grid renewable energy, and green skills so smallholder farmers and youth are never left behind.",
  },
  {
    title: "Sustainable Development Goals",
    focus: "Triple Bottom Line",
    summary:
      "Structuring financially self-sustaining initiatives where commercial viability and measurable human development reinforce one another.",
  },
];

export const CAREER_CHAPTERS: CareerChapter[] = [
  {
    id: "ora-global",
    period: "Present",
    organization: "ORA Global Development Advisors",
    role: "Founder & Chief Executive",
    place: "Lahore · Global",
    note: "Leads a strategic development advisory practice working with governments, United Nations bodies, development organizations, and private enterprises on women’s economic empowerment, climate strategy, financial inclusion, and cross-sector partnerships.",
  },
  {
    id: "un-panel",
    period: "2016 — Present",
    organization: "United Nations & Global Councils",
    role: "UN High-Level Panel Member",
    place: "New York · Geneva",
    note: "Appointed in 2016 to the UN Secretary-General’s High-Level Panel on Women’s Economic Empowerment—advancing global frameworks for financial inclusion, workplace equity, and women-led enterprises across emerging markets.",
  },
  {
    id: "forbes-wec",
    period: "2015 — 2016",
    organization: "Forbes 30 Under 30 & World Energy Council",
    role: "Two-Time Honoree · Future Energy Leader",
    place: "Global Recognition",
    note: "Named twice to the Forbes 30 Under 30 list of Social Entrepreneurs (2015 and 2016) and recognized by the World Energy Council as a Pakistani Future Energy Leader for bringing profitable ‘triple bottom line’ solar models to off-grid communities.",
  },
  {
    id: "buksh-foundation",
    period: "2009 — 2016",
    organization: "Buksh Foundation & Buksh Energy",
    role: "Co-Founder & Chief Executive",
    place: "Pakistan",
    note: "Built one of Pakistan’s pioneering clean-energy microfinance enterprises and led the flagship ‘Lighting a Million Lives’ initiative—training rural women (‘Roshna Bibis’) to operate solar charging stations and bring clean electricity to off-grid households.",
  },
  {
    id: "education",
    period: "Foundations",
    organization: "Warwick Business School · LUMS",
    role: "MSc Management · BSc Economics",
    place: "United Kingdom · Lahore",
    note: "Earned her undergraduate degree from the Lahore University of Management Sciences (LUMS) and her Master’s from Warwick Business School in the United Kingdom—profiled by WBS as a change-maker and ‘rebel with a cause.’",
  },
];

export const VERBATIM_VOICES: VerbatimVoice[] = [
  {
    numeral: "I",
    theme: "Inclusive Green Transition",
    quote:
      "No one should be left behind in Pakistan’s green transition. Rather than another space of exclusion, the green economy needs to become a pathway to resilience, employment and inclusive growth.",
    citation: "The Express Tribune Op-Ed by Fiza Farhan, June 2026",
  },
  {
    numeral: "II",
    theme: "Triple Bottom Line",
    quote:
      "Pakistan presents a great opportunity for international investments with profitable ‘triple bottom line’ impacts.",
    citation: "World Energy Council Feature, March 2015",
  },
  {
    numeral: "III",
    theme: "Community Ownership",
    quote:
      "In 2009, we saw other microfinance models collapsing around us, so we went about it with a different philosophy — a sustainable one. They need to own the project or else we scrap it.",
    citation: "The Express Tribune Interview, January 2015",
  },
];

export const PUBLISHED_ARCHIVE: PressEntry[] = [
  {
    year: "2026",
    outlet: "The Express Tribune · Op-Ed",
    title: "Skilling Young Entrepreneurs in a Fast-Evolving Green Economy — By Fiza Farhan",
    href: "https://tribune.com.pk/story/2614287/skilling-young-entrepreneurs-in-a-fast-evolving-green-economy",
  },
  {
    year: "2020",
    outlet: "Warwick Business School",
    title: "Change-Maker: Fiza Farhan, the Rebel With a Cause",
    href: "https://www.wbs.ac.uk/news/change-maker-fiza-farhan-the-rebel-with-a-cause/",
  },
  {
    year: "2016",
    outlet: "UN Women",
    title: "Fiza Farhan Appointed Member of UN High-Level Panel on Women’s Economic Empowerment",
    href: "https://www.unwomen.org/en/news/stories/2016/2/fiza-farhan-appointed-member-of-panel-on-wee",
  },
  {
    year: "2016",
    outlet: "Dawn",
    title: "Pakistani Appointed Member of UN High-Level Panel on Women’s Empowerment",
    href: "https://www.dawn.com/news/1239910",
  },
  {
    year: "2015",
    outlet: "World Energy Council",
    title: "Pakistani Future Energy Leader Gets Forbes Award for ‘Lighting a Million Lives’",
    href: "https://www.worldenergy.org/news-views/entry/pakistani-future-energy-leader-gets-forbes-award-for-alighting-a-million-livesa",
  },
  {
    year: "2015",
    outlet: "The Express Tribune",
    title: "Forbes 30 Under 30: Of Powerhouse Proportions",
    href: "https://tribune.com.pk/story/825209/forbes-30-under-30-of-powerhouse-proportions",
  },
  {
    year: "Profile",
    outlet: "Forbes",
    title: "Forbes 30 Under 30 Honoree Directory — Fiza Farhan",
    href: "https://www.forbes.com/profile/fiza-farhan/",
  },
];
