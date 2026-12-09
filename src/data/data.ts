/**
 * Central data source for the whole site.
 * Every section reads from here through getProfile(), and /api/profile serves it as JSON.
 * Edit the values below to update the site; no database is needed.
 */

export type ContactKind = "whatsapp" | "phone" | "email" | "instagram" | "facebook";

export interface ContactLink {
  kind: ContactKind;
  label: string;
  href: string;
  /** Text copied by the Copy button. Leave out to hide the button. */
  copy?: string;
}

export interface Certificate {
  short: string;
  name: string;
  detail: string;
  /** Optional: add the school and year to show them. */
  school?: string;
  year?: string;
}

export interface Award {
  id: string;
  kind: string;
  title: string;
  issuer: string;
  place: string;
  date: string;
  summary: string;
  details: { label: string; value: string }[];
  image: { src: string; alt: string; width: number; height: number };
}

export interface Role {
  company: string;
  tag: string;
  title: string;
  detail: string;
  period: string;
}

export interface Product {
  id: string;
  brand: string;
  title: string;
  description: string;
  meta: { label: string; value: string }[];
  logo: { src: string; alt: string; width: number; height: number };
  cta?: { label: string; href: string };
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  year: number;
  tagline: [string, string];
  footnote: [string, string];
  portrait: { src: string; alt: string };
  bio: string[];
  exams: Certificate[];
  awards: Award[];
  languages: { name: string; level: string }[];
  tools: { label: string; name: string; color: string }[];
  experience: Role[];
  skills: { group: string; items: string[] }[];
  productsHeading: { bold: string; light: string };
  products: Product[];
  contact: {
    status: string;
    lineOne: string;
    lineTwo: string;
    links: ContactLink[];
  };
}

const phone = "+880 1793-051680";
const phoneDigits = "8801793051680";

export const profile: Profile = {
  name: "A R Mahin",
  firstName: "Mahin",
  role: "Junior web developer",
  year: 2026,
  tagline: ["Built on curiosity,", "shipped with care."],
  footnote: ["Designed and built by A R Mahin.", "All brand marks belong to their owners."],

  portrait: {
    src: "/images/hero.jpg",
    alt: "A R Mahin in a checked suit, black and white portrait lit through window blinds",
  },

  bio: [
    "I'm Mahin, a junior web developer at STACKSOFT in the UK. I build fast, accessible websites and help turn designs into pages that feel good to use on every screen.",
    "Before and alongside development, I've worked on the marketing side as Regional Marketing Assistant for Doddle3D, which taught me how real customers find, judge and remember a brand online.",
    "Bringing both sides together is what I enjoy most: clean code, clear messages and small details that make people trust what they see. Every project is a chance to learn something new and ship it well.",
  ],

  exams: [
    {
      short: "JSC",
      name: "Junior School Certificate",
      detail: "National exam at the end of Class 8, Bangladesh",
    },
    {
      short: "PSC",
      name: "Primary School Certificate",
      school: "Jontipur Govt. Primary School",
      detail: "National exam at the end of Class 5, Bangladesh",
    },
  ],

  // Newest first. Shown as alternating rows in the Certificates section.
  awards: [
    {
      id: "uniathena-full-stack",
      kind: "Course completion certificate",
      title: "Full Stack Web Development & Programming",
      issuer: "UniAthena × Cambridge International Qualifications",
      place: "United Kingdom",
      date: "3 December 2026",
      summary: "Completed a full stack web development and programming course developed and delivered by UniAthena in partnership with Cambridge International Qualifications, UK.",
      details: [
        { label: "Awarded to", value: "A R Mahin" },
        { label: "Signed by", value: "Huw Flynn Hughes, CIQ" },
        { label: "Verification", value: "Blockchain verified" },
        { label: "Blockchain ID", value: "9122-5796-6791" },
      ],
      image: { src: "/images/certificates/uniathena-full-stack-2026.png", alt: "UniAthena and Cambridge International Qualifications certificate for Full Stack Web Development & Programming, awarded to A R Mahin on 3 December 2026", width: 1213, height: 864 },
    },
    {
      id: "praxis-english",
      kind: "Certificate of appreciation",
      title: "English Language Course",
      issuer: "Praxis Kanaighat",
      place: "Kanaighat, Sylhet",
      date: "23 February 2024",
      summary: "Recognised for completing a two-month English language course with excellent performance.",
      details: [
        { label: "Awarded to", value: "Abdur Rahman Mahin" },
        { label: "Duration", value: "2 months" },
        { label: "Result", value: "Excellent performance" },
        { label: "Issued", value: "23 Feb 2024" },
      ],
      image: { src: "/images/certificates/praxis-english-2024.jpg", alt: "Praxis Kanaighat certificate of appreciation awarded to Abdur Rahman Mahin, issued 23 February 2024", width: 1152, height: 864 },
    },
    {
      id: "sajida-shakur",
      kind: "Merit scholarship certificate",
      title: "2nd Merit Scholarship Exam 2022",
      issuer: "Sajida Shakur Memorial Trust",
      place: "Kanaighat Pourashava, Sylhet",
      date: "24 December 2022",
      summary: "Took part in the trust's 2nd merit scholarship exam and placed 7th in the general grade.",
      details: [
        { label: "Awarded to", value: "Abdur Rahman Mahin" },
        { label: "School", value: "Jontipur Govt. Primary School" },
        { label: "Class", value: "Five" },
        { label: "Result", value: "7th place, general grade" },
      ],
      image: { src: "/images/certificates/sajida-shakur-scholarship-2022.jpg", alt: "Sajida Shakur Memorial Trust certificate for the 2nd merit scholarship exam 2022, awarded to Abdur Rahman Mahin", width: 1152, height: 864 },
    },
    {
      id: "abdul-malik",
      kind: "Merit scholarship certificate",
      title: "1st Merit Scholarship Exam 2022",
      issuer: "Abdul Malik Shiksha Trust",
      place: "Kanaighat Pourashava, Sylhet",
      date: "2022",
      summary: "Passed the trust's first merit scholarship exam as a Class 5 student, ranked 8th.",
      details: [
        { label: "Awarded to", value: "Abdur Rahman Mahin" },
        { label: "School", value: "Jontipur Govt. Primary School" },
        { label: "Class", value: "Five" },
        { label: "Result", value: "Passed, 8th position" },
      ],
      image: { src: "/images/certificates/abdul-malik-scholarship-2022.jpg", alt: "Abdul Malik Shiksha Trust certificate for the 1st merit scholarship exam, awarded to Abdur Rahman Mahin in 2022", width: 1152, height: 864 },
    },
  ],

  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Professional" },
  ],

  tools: [
    { label: "Ht", name: "HTML", color: "#ff7a45" },
    { label: "Cs", name: "CSS", color: "#4aa8ff" },
    { label: "Js", name: "JavaScript", color: "#f7df1e" },
    { label: "Re", name: "React", color: "#61dafb" },
    { label: "Nx", name: "Next.js", color: "#efece4" },
    { label: "Gt", name: "Git", color: "#f05133" },
  ],

  experience: [
    {
      company: "STACKSOFT",
      tag: "UK",
      title: "Junior web developer",
      detail: "Front-end builds, responsive layouts",
      period: "Current",
    },
    {
      company: "Doddle3D",
      tag: "Bangladesh",
      title: "Regional marketing assistant",
      detail: "Local campaigns, social content, outreach",
      period: "Marketing",
    },
  ],

  skills: [
    { group: "Web development", items: ["HTML, CSS & JavaScript", "React & Next.js", "Responsive design"] },
    { group: "Workflow", items: ["Git & version control", "Clean, readable code", "Testing in the browser"] },
    { group: "Marketing", items: ["Social media content", "Local campaigns", "Customer outreach"] },
  ],

  productsHeading: { bold: "Physical", light: "products" },

  products: [
    {
      id: "doddle3d",
      brand: "Doddle3D",
      title: "Doddle3D",
      description:
        "Doddle3D designs and 3D-prints custom products to order. As Regional Marketing Assistant, I help bring the brand to local customers: planning social posts, supporting campaigns and sharing customer feedback with the team.",
      meta: [
        { label: "Role", value: "Regional marketing assistant" },
        { label: "Field", value: "3D printing" },
        { label: "Focus", value: "Local marketing" },
      ],
      logo: { src: "/images/doddle3d.webp", alt: "Doddle3D logo: orange 3D-printed script lettering beside a black 3D mark and a print head", width: 2000, height: 1116 },
      cta: { label: "Ask about Doddle3D", href: "#contact" },
    },
  ],

  contact: {
    status: "Open to new projects",
    lineOne: "Your turn!",
    lineTwo: "Let's build something worth using.",
    links: [
      { kind: "whatsapp", label: `WhatsApp ${phone}`, href: `https://wa.me/${phoneDigits}`, copy: phone },
      { kind: "phone", label: phone, href: `tel:+${phoneDigits}`, copy: phone },
      { kind: "email", label: "armahin0.2@gmail.com", href: "mailto:armahin0.2@gmail.com", copy: "armahin0.2@gmail.com" },
      { kind: "instagram", label: "@enox_0.2", href: "https://www.instagram.com/enox_0.2/" },
      { kind: "facebook", label: "heresmahin10", href: "https://www.facebook.com/heresmahin10" },
    ],
  },
};

/** Single entry point for reading the site's data. */
export async function getProfile(): Promise<Profile> {
  return profile;
}
