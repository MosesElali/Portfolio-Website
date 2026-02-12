import { Tab, Experience, Education, Project, BlogPost } from "./types";

export const navigationTabs: Tab[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "academia", label: "Academia" },
  { id: "professional", label: "Professional" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
];

export const professionalExperience: Experience[] = [
  {
    title: "Software Engineer Intern",
    company: "Safita Pty Ltd",
    type: "Internship",
    period: "Sep 2025 - Nov 2025",
    location: "Sydney, New South Wales, Australia · Hybrid",
    description:
      "Safita is a home automation startup based in Sydney Australia. Their aim is to automate household appliances, electronics and software as an all-in-one SAAS product.",
    responsibilities: [
      "Developed key frontend pages for a Next.js 13 website using TypeScript, React, and Tailwind CSS",
      "Configured Supabase for user authentication and SMTP email handling to support automated customer inquiries",
      "Contributed to UI/UX design and component styling across the company website",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Supabase"],
  },
  {
    title: "Marketing & Web Developer",
    company: "TCB Building Group",
    type: "Part-time",
    period: "Mar 2019 - Jul 2021",
    location: "Sydney, New South Wales, Australia",
    description:
      "TCB Building Group is a construction company that utilises their website in bringing clients in and new contracts for renovations.",
    responsibilities: [
      "Improve website SEO",
      "Improve website functionality with velo javascript on WIX website",
      "Improve online presence",
    ],
    technologies: ["SEO", "JavaScript", "WIX", "Web Development"],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Primary Education",
    university: "University of Notre Dame Australia",
    period: "January 2021 - April 2022",
  },
  {
    degree: "Bachelor of Engineering (Honours)",
    major: "Software Engineering",
    university: "University of Technology Sydney",
    period: "July 2022 - December 2026",
  },
];

export const projects: Project[] = [
  {
    title: "Fort-Portal-Map",
    githubUrl: "https://github.com/SDS-ASEI/Fort-Portal-Map-Web",
    description:
      "Collaborated with a team of 9 to develop a prototype street mapping interface, focusing on front-end development to address urbanisation challenges in Fort Portal, Uganda.",
  },
  {
    title: "Blending Machine",
    githubUrl: "https://github.com/MosesElali/Blending-Machine",
    description:
      "Built a creative tool in Processing where users can draw freely on a blank canvas. The drawings dissolve into particles, and the color and size of each stroke influence the resulting particle patterns, creating unique, visual effects.",
  },
  {
    title: "TranscriptManager",
    githubUrl: "https://github.com/DaveyD24/TranscriptManager/tree/Moses-Feature-Encrypt",
    description:
      "Collaborated on an application for encrypting and decrypting as well as compressing academic results of students using C.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "sustainability",
    title: "Principles of Sustainability to Create Viable Systems",
    excerpt:
      "Exploring sustainability in software engineering through my internship experience at a smart home automation startup...",
    readTime: "5 min read",
    category: "Sustainability",
  },
  {
    id: "intercultural",
    title: "Professional Practice within Intercultural and Global Contexts",
    excerpt:
      "Learning about effective teamwork and communication in diverse software development environments...",
    readTime: "4 min read",
    category: "Teamwork & Culture",
  },
];
