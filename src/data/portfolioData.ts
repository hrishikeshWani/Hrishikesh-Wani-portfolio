import { Project, StatItem, HackathonItem } from '../types';

export const personalInfo = {
  name: "Hrishikesh Wani",
  college: "Shah and Anchor Kutchhi Engineering College (SAKEC)",
  branch: "Information Technology",
  currentStatus: "Information Technology Student",
  introduction: "I build modern, responsive, scalable and user-focused digital experiences using contemporary web technologies.",
  github: "https://github.com/hrishikeshWani",
  linkedin: "https://www.linkedin.com/in/hrishikesh-wani-452548386",
  email: "hrishikeshwani25@gmail.com",
  resumeUrl: "#" // Placeholder or trigger dynamic download simulation
};

export const typewriterRoles = [
  "Full Stack Developer",
  "AI/ML Enthusiast",
  "Software Developer",
  "Information Technology Student"
];

export const techStack = [
  { name: "HTML", logo: "HTML" },
  { name: "CSS", logo: "CSS" },
  { name: "JavaScript", logo: "JS" },
  { name: "TypeScript", logo: "TS" },
  { name: "Node.js", logo: "Node" },
  { name: "Express.js", logo: "Express" },
  { name: "Flask", logo: "Flask" },
  { name: "MongoDB", logo: "MongoDB" },
  { name: "Python", logo: "Python" },
  { name: "Java", logo: "Java" },
  { name: "C", logo: "C" },
  { name: "SQL", logo: "SQL" }
];

export const stats: StatItem[] = [
  {
    id: "stat-projects",
    value: "3+",
    label: "Projects Completed"
  },
  {
    id: "stat-hackathons",
    value: "3",
    label: "Hackathons Attended"
  },
  {
    id: "stat-certifications",
    value: "2",
    label: "Certifications Completed"
  }
];

export const projects: Project[] = [
  {
    id: "project-1",
    name: "PulsePoint",
    description: "An advanced, real-time health monitoring and emergency response network designed to streamline patient triaging, track vitals, and connect citizens to essential healthcare facilities instantly.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    githubUrl: "https://github.com/mananmmaisheri/PulsePoint",
    liveUrl: "https://pulse-point-rust.vercel.app/",
    imageUrl: "/src/assets/images/project_dashboard_1784111680155.jpg"
  },
  {
    id: "project-2",
    name: "ClaimWise",
    description: "An automated, AI-driven insurance claim validation system. It processes claim forms, parses policy details, detects anomalies, and facilitates seamless billing with exceptional precision.",
    techStack: ["React", "Python", "Flask", "Tailwind CSS", "ML Models"],
    githubUrl: "https://github.com/dikshachaudhari24-max/ClaimWise",
    liveUrl: "https://github.com/dikshachaudhari24-max/ClaimWise",
    imageUrl: "/src/assets/images/project_editor_1784111696480.jpg"
  },
  {
    id: "project-3",
    name: "Climate Actions",
    description: "An interactive educational dashboard tracking global climate indicators, carbon footprints, and sustainability goals. It leverages real-time environmental data streams to advocate for local action.",
    techStack: ["HTML5", "CSS3", "JavaScript", "D3.js", "Chart.js"],
    githubUrl: "https://github.com/harshmaru05-hash/Microproject_Climate_Actions",
    liveUrl: "https://github.com/harshmaru05-hash/Microproject_Climate_Actions",
    imageUrl: "/src/assets/images/project_ai_1784111711043.jpg"
  }
];

export const hackathons: HackathonItem[] = [
  {
    id: "hackathon-1",
    title: "SAKEC Annual Hackathon",
    date: "February 2026",
    description: "Developed a full-stack platform addressing localized urban mobility issues in Mumbai under intense 24-hour time pressure.",
    status: "completed"
  },
  {
    id: "hackathon-2",
    title: "National Smart India Hackathon (SIH)",
    date: "October 2025",
    description: "Engineered an AI-powered automated grading helper application for national school boards, parsing answers with state-of-the-art vision models.",
    status: "completed"
  },
  {
    id: "hackathon-3",
    title: "Inter-College AI Innovation Hack",
    date: "Coming Soon",
    description: "Working on a next-generation decentralized model routing solution for collaborative workspace efficiency.",
    status: "coming_soon"
  }
];
