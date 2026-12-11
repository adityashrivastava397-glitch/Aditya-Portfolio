// ─────────────────────────────────────────────────────────────
//  All personal content lives here. Edit this file to update
//  the portfolio — no need to touch the components.
// ─────────────────────────────────────────────────────────────
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaRobot,
  FaLightbulb,
  FaGitAlt,
  FaCamera,
  FaLaptopCode,
  FaUserGraduate,
} from "react-icons/fa";
import { SiCplusplus, SiPython, SiJavascript, SiMysql } from "react-icons/si";

export const profile = {
  name: "Aditya Raj Shrivastava",
  firstName: "Aditya",
  initials: "AS",
  role: "Software Engineer",
  titles: [
    "Software Engineer",
    "AI & ML Enthusiast",
    "Problem Solver",
    "Python & C++ Developer",
  ],
  intro:
    "I am an aspiring Software Engineer passionate about coding, problem-solving, and developing innovative solutions. I am always eager to learn new technologies and enhance my technical skills.",
  about: [
    "I am a passionate and dedicated Computer Science student specializing in Artificial Intelligence and Machine Learning. I have a strong interest in software development, programming, and problem-solving.",
    "I am a quick learner who enjoys exploring new technologies, building innovative projects, and continuously improving my technical skills. My goal is to become a skilled Software Engineer and contribute to meaningful projects.",
  ],
  education: "BCA (AI & ML) · Maharishi Markandeshwar University",
  location: "Ambala, Haryana, India",
  email: "adityashrivastava397@gmail.com",
  phone: "+91 7372007230",
  phoneHref: "tel:+917372007230",
  photo: "/aditya.jpeg",
  resume: "/Aditya_Raj_Shrivastava_Resume.pdf",
  resumeFileName: "Aditya_Raj_Shrivastava_Resume.pdf",
  openToWork: true,
};

export const socials = [
  {
    name: "GitHub",
    url: "https://github.com/adityashrivastava397-glitch",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/aditya-raj-shrivastava-9190a1323",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/heystallion_",
    icon: FaInstagram,
  },
  {
    name: "Email",
    url: `mailto:${profile.email}`,
    icon: FaEnvelope,
  },
];

export const stats = [
  { value: 3, suffix: "", label: "Projects built" },
  { value: 5, suffix: "", label: "Certifications" },
  { value: 1, suffix: "", label: "AI internship" },
];

export const skillTabs = ["All", "Languages", "Web", "Data & AI", "Tools & Core"];

export const skills = [
  {
    name: "C / C++",
    icon: SiCplusplus,
    color: "#5b9bd5",
    desc: "DSA & problem solving",
    tags: ["Languages"],
  },
  {
    name: "Python",
    icon: SiPython,
    color: "#ffd43b",
    desc: "ML, scripting & apps",
    tags: ["Languages", "Data & AI"],
  },
  {
    name: "Java",
    icon: FaJava,
    color: "#f89820",
    desc: "OOP fundamentals",
    tags: ["Languages"],
  },
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#e34f26",
    desc: "Semantic page structure",
    tags: ["Web"],
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#4f8cff",
    desc: "Responsive layouts",
    tags: ["Web"],
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#f7df1e",
    desc: "Interactive web apps",
    tags: ["Languages", "Web"],
  },
  {
    name: "SQL / MySQL",
    icon: SiMysql,
    color: "#4ea8de",
    desc: "Databases & queries",
    tags: ["Data & AI"],
  },
  {
    name: "AI & Machine Learning",
    icon: FaRobot,
    color: "#a78bfa",
    desc: "Models, vision & analytics",
    tags: ["Data & AI"],
  },
  {
    name: "Problem Solving",
    icon: FaLightbulb,
    color: "#34d399",
    desc: "Logical, analytical thinking",
    tags: ["Tools & Core"],
  },
  {
    name: "Git & GitHub",
    icon: FaGitAlt,
    color: "#f05032",
    desc: "Version control & collaboration",
    tags: ["Tools & Core"],
  },
];

const GITHUB = "https://github.com/adityashrivastava397-glitch";

export const projects = [
  {
    title: "Face Recognition System",
    description:
      "An AI/ML-based system for identifying and recognizing faces, built with deep learning and computer vision — covering image processing and facial feature extraction.",
    tech: ["Python", "Deep Learning", "Computer Vision"],
    icon: FaCamera,
    gradient: "from-violet-600/40 via-fuchsia-500/20 to-transparent",
    github: GITHUB,
    live: null,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive, animated website showcasing my skills, projects and professional profile — the very site you are looking at.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    icon: FaLaptopCode,
    gradient: "from-cyan-500/40 via-blue-500/20 to-transparent",
    github: GITHUB,
    live: null,
  },
  {
    title: "Student Management System",
    description:
      "A system to manage student records and academic information with CRUD operations and database connectivity for efficient record management.",
    tech: ["Python", "MySQL", "CRUD"],
    icon: FaUserGraduate,
    gradient: "from-emerald-500/40 via-teal-500/20 to-transparent",
    github: GITHUB,
    live: null,
  },
];

export const timeline = [
  {
    period: "May 2025 – Jul 2025",
    title: "Artificial Intelligence Intern",
    org: "CodeClause Services Pvt. Ltd. · Remote",
    kind: "work",
    points: [
      "Implemented Machine Learning and Deep Learning models for AI-based problem solving.",
      "Performed data preprocessing, feature handling and model evaluation.",
      "Improved model performance through hyperparameter tuning and accuracy optimization.",
    ],
  },
  {
    period: "Jul 2026",
    title: "GenAI Powered Data Analytics — Job Simulation",
    org: "Tata · Forage",
    kind: "work",
    points: [
      "Worked on data cleaning, analysis and visualization with business-oriented datasets.",
      "Applied AI-assisted analytics concepts to improve reporting workflows.",
    ],
  },
  {
    period: "2024 – 2027",
    title: "Bachelor of Computer Applications (AI & ML)",
    org: "Maharishi Markandeshwar (Deemed to be University), Mullana, Ambala",
    kind: "education",
    points: [
      "Core focus: Data Structures & Algorithms, Operating Systems, Computer Networks, Cloud Computing.",
    ],
  },
];

export const certifications = [
  { title: "Google AI Essentials Specialization", issuer: "Google" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte Australia · Forage" },
  { title: "Cybersecurity Analyst Job Simulation", issuer: "Tata · Forage" },
  { title: "Spark-Wars 4.0 — Round 1", issuer: "Celebal Technologies" },
  { title: "SQL Course", issuer: "SkillCourse" },
];

export const contactSubjects = [
  "Job Opportunity",
  "Internship Opportunity",
  "Project Collaboration",
  "General Inquiry",
  "Other",
];

export const defaultMessage =
  "Hello Aditya, I would like to connect with you regarding a job opportunity, project, or collaboration.";
