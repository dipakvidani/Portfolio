export const profile = {
  name: "Dipak Vidani",
  title: "Software Developer",
  company: "Dev Information Technology Limited",
  location: "Ahmedabad, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/dipak-vidani-b546492b4",
  github: "https://github.com/dipakvidani",
};

export const experience = [
  {
    role: "Software Developer",
    company: profile.company,
    period: "Feb 2026 – Present",
    current: true,
    description: "Develop web applications using React, Next.js and Node.js, with a focus on scalable implementations, reusable interfaces and SQL-backed services.",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL", "MySQL"],
  },
  {
    role: "Cloud Services Trainee",
    company: profile.company,
    period: "Jul 2025 – Feb 2026",
    current: false,
    description: "Cloud services internship and professional development before transitioning into the software developer role.",
    skills: [],
  },
  {
    role: "Junior Intern",
    company: "Infolabz",
    period: "Jan 2025 – May 2025",
    current: false,
    description: "Built practical full-stack development experience during an internship, including a textile enquiry portal with CRUD operations, role-based access and MongoDB integration.",
    skills: ["MERN", "MongoDB", "REST APIs", "CRUD"],
  },
  {
    role: "Web Design with React.js",
    company: "Stypix",
    period: "Jun 2024 – Jul 2024",
    current: false,
    description: "Developed an early foundation in React-based web design and responsive frontend development.",
    skills: ["React", "Web design"],
  },
];

export const education = {
  degree: "Bachelor of Engineering · Information Technology",
  college: "Shantilal Shah Engineering College",
  university: "Gujarat Technological University",
  period: "2021 – 2025",
};

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5 & CSS3", "Material UI", "Bootstrap"] },
  { title: "Backend & architecture", items: ["Node.js", "Express.js", "REST APIs", "JWT authentication", "Microservices", "Socket.IO"] },
  { title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Drizzle ORM", "Isar"] },
  { title: "Mobile & tooling", items: ["Flutter & Dart (personal projects)", "Riverpod", "Git & GitHub", "GSAP", "Vite"] },
];
