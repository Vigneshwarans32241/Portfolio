export const personalInfo = {
  name: "VIGNESHWARAN S",
  tagline: "Cybersecurity Enthusiast — Developer — CTF Player",
  email: "vigneshwarans3224@gmail.com",
  phone: "+91 7010878781",
  linkedin: "https://linkedin.com/in/vigneshwarans3224",
  github: "https://github.com/Vigneshwarans32241",
  location: "Chennai, India",
};

export const education = {
  institution: "St. Joseph's College of Engineering",
  location: "Chennai, India",
  degree: "B.E. in Computer Science and Engineering",
  specialization: "Cybersecurity Specialization",
  cgpa: "8.08",
  duration: "2024 – 2028",
};

export const internships = [
  {
    company: "Pinnacle Labs",
    location: "Kolkata, India",
    role: "CyberSecurity Intern",
    period: "June 2025",
    highlights: [
      "Developed secure authentication modules using AES-256 and RSA encryption, improving secure data transmission across web applications.",
    ],
  },
  {
    company: "Doorbox.ai",
    location: "Remote",
    role: "CyberSecurity Intern",
    period: "Dec 2025",
    highlights: [
      "Built 20+ workflow automations using n8n, reducing repetitive manual tasks and improving workflow efficiency.",
    ],
  },
  {
    company: "SystemTron",
    location: "Remote",
    role: "CyberSecurity Intern",
    period: "June 2026",
    highlights: [
      "Performed reconnaissance using Nmap and WHOIS on 20+ target environments to identify exposed services and common vulnerabilities.",
    ],
  },
];

export const skills = {
  "Programming Languages": ["Java", "Python", "C"],
  Databases: ["MySQL"],
  Cybersecurity: [
    "Web Security",
    "Penetration Testing",
    "Vulnerability Assessment",
  ],
  "Foundational Skills": [
    "OOPS",
    "Computer Networks",
    "OS",
    "DBMS",
    "Data Structures and Algorithms",
  ],
};

export const projects = [
  {
    title: "AI Simplified News Platform",
    description: [
      "Built a multilingual news platform using FastAPI, React, and Groq Llama 3 to ingest RSS feeds and simplify articles.",
      "Added AI quizzes, multi-language translation, and text-to-speech, deployed via Docker/Render with CI/CD.",
    ],
    tech: ["Python", "FastAPI", "React", "MongoDB/PostgreSQL", "Groq LLaMA 3"],
    icon: "robot",
  },
  {
    title: "QDS – Quantum-Inspired Cyber Threat Detection for Digital Signature Security",
    description: [
      "Built a full-stack prototype (SIH 2026) simulating quantum-teleportation-based signature verification with a deterministic threat engine (QBER, CHSH).",
      "Simulated adversarial attacks (MITM, forgery, replay, noise) and visualized real-time detection results on a React SOC dashboard.",
    ],
    tech: ["Python", "FastAPI", "Qiskit", "PostgreSQL", "React"],
    icon: "shield",
  },
  {
    title: "Network Intrusion Detection Tool",
    description: [
      "Captured live packets using Scapy.",
      "Tested against simulated DDoS and port scanning traffic.",
    ],
    tech: ["Python", "TensorFlow", "Wireshark", "Scapy", "NumPy", "Matplotlib"],
    icon: "network",
  },
];

export const certifications = [
  {
    name: "Microsoft SC-900",
    badge: "Certified",
    image: "./certs/microsoft.svg",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/VigneshwaranS-1531/E4695F8B0216930A?sharingId=E3439A31F2C5BE3D",
  },
  {
    name: "Oracle Certified Foundations Associate",
    badge: "Certified",
    image: "./certs/oracle.svg",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=57963956785907f14a9b82c6ac80c91421fccf19c581f5c5273d97c6c8ad9dca",
  },
  {
    name: "NPTEL – Demystifying Networks",
    badge: "Silver",
    image: "./certs/nptel.svg",
    url: "https://beta.nptel.ac.in/verify/NOC-4NCS-N2GM-7PEBV",
  },
  {
    name: "NPTEL – Python for Data Science",
    badge: "Silver",
    image: "./certs/nptel.svg",
    url: "https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs60/Course/NPTEL25CS60S14330130601411260.pdf",
  },
  {
    name: "NPTEL – C Programming",
    badge: "Silver",
    image: "./certs/nptel.svg",
    url: "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs119/Course/NPTEL25CS119S53330891209154617.pdf",
  },
];

export const achievements = [
  { title: "Petpooja Hall of Fame", rank: "Hall of Fame", detail: "Valid Production Security Disclosure", highlight: true },
  { title: "OWASP National CTF", rank: "1st", detail: "Winner (1/200+)", highlight: true },
  { title: "NYX CTF – KCG College", rank: "1st", detail: "First Place", highlight: true },
  { title: "WICYS October CTF", rank: "1st", detail: "First Place", highlight: true },
  { title: "ExploitX 2026 – CIT", rank: "2nd", detail: "Second Place" },
  { title: "CyberQuest 2026 – VIT", rank: "2nd", detail: "Second Place" },
  { title: "Spirex CTF – Jerusalem College", rank: "2nd", detail: "Second Place" },
  { title: "Obscura CTF – Sathyabama Univ.", rank: "2nd", detail: "Second Place" },
  { title: "ZeroDay CTF", rank: "2nd", detail: "Second Place" },
  { title: "DOOM CTF 2026 – Jerusalem College", rank: "3rd", detail: "Third Place" },
  { title: "Sairam Cocoenz CTF", rank: "3rd", detail: "Third Place" },
  { title: "Hacksync Coding Competition", rank: "Top 15", detail: "Top 15 Finish" },
];

export const ctfParticipations = [
  "ExploitX CTF (Top 15)",
  "Phantom 2.0 (Top 15)",
  "Cyscom VIT CTF (Top 15)",
];

export const otherActivities = [
  'Challenge Creator – "Ghost in the Machine" CTF, Obscura CTF',
  "Hall of Fame Recipient (Petpooja) – Valid Production Security Disclosure",
];
