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
    role: "Cybersecurity Intern",
    period: "June 2025",
    highlights: [
      "Developed secure authentication modules using AES-256 and RSA encryption, improving secure data transmission across web applications.",
      "Built 20+ workflow automations using n8n, reducing repetitive manual tasks and improving workflow efficiency.",
    ],
  },
  {
    company: "Doorbox.ai",
    location: "Remote",
    role: "Cybersecurity Intern",
    period: "Dec 2025",
    highlights: [
      "Performed reconnaissance using Nmap and WHOIS on 20+ target environments to identify exposed services and common vulnerabilities.",
    ],
  },
  {
    company: "SystemTron",
    location: "Remote",
    role: "Cybersecurity Intern",
    period: "June 2026",
    highlights: [
      "Conducted vulnerability assessments and penetration testing across multiple client environments.",
    ],
  },
];

export const skills = {
  "Programming Languages": ["Java", "Python", "C"],
  Databases: ["MySQL"],
  Tools: ["Git", "GitHub", "VS Code"],
  Cybersecurity: [
    "Network Security",
    "Web Security",
    "Penetration Testing",
    "Vulnerability Assessment",
  ],
  "Foundational Skills": [
    "OOPs",
    "Computer Networks",
    "Operating Systems",
    "DBMS",
    "Data Structures & Algorithms",
  ],
};

export const projects = [
  {
    title: "Phishing Detection System",
    description: [
      "Built a phishing detection system using Python, Scikit-learn, Flask, SQLite, and Pandas.",
      "Trained multiple classification models for malicious URL detection.",
      "Implemented REST endpoints using Flask for real-time prediction.",
      "Achieved 87% accuracy on the evaluation dataset.",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "Flask", "HTML/CSS", "SQLite"],
    icon: "shield",
  },
  {
    title: "Deepfake Detection",
    description: [
      "Experimented with machine learning models to identify manipulated videos.",
      "Used OpenCV for preprocessing and TensorFlow for basic image classification.",
    ],
    tech: ["Python", "OpenCV", "TensorFlow"],
    icon: "eye",
  },
  {
    title: "Network Intrusion Detection Tool",
    description: [
      "Captured live packets using Scapy.",
      "Extracted network traffic features.",
      "Used TensorFlow anomaly detection to identify suspicious traffic.",
      "Visualized attacks using Matplotlib.",
      "Tested against simulated DDoS and port scanning traffic.",
    ],
    tech: ["Python", "TensorFlow", "Wireshark", "Scapy", "NumPy", "Matplotlib"],
    icon: "network",
  },
];

export const certifications = [
  { name: "NPTEL – Python for Data Science", badge: "Silver" },
  { name: "NPTEL – C Programming", badge: "Silver" },
  { name: "NPTEL – System Usability and Security", badge: "Elite" },
  { name: "Infosys Springboard – C Programming", badge: "Certified" },
  { name: "Infosys Springboard – Programming using Java", badge: "Certified" },
  { name: "Oracle Certified Foundations Associate", badge: "Certified" },
];

export const achievements = [
  { title: "OWASP National CTF", rank: "1st", detail: "Winner (1/200+)", highlight: true },
  { title: "NYX CTF – KCG College of Technology", rank: "1st", detail: "Winner (First Place)", highlight: true },
  { title: "WICYS October CTF", rank: "1st", detail: "Winner (First Place)", highlight: true },
  { title: "Spirex CTF – Jerusalem College of Engineering", rank: "2nd", detail: "Second Place" },
  { title: "Obscura CTF – Sathyabama University", rank: "2nd", detail: "Second Place" },
  { title: "ZeroDay CTF", rank: "2nd", detail: "Second Place" },
  { title: "Sairam Cocoenz CTF", rank: "3rd", detail: "Third Place" },
  { title: "Hacksync Coding Competition", rank: "Top 10", detail: "Top 10 Finish" },
];

export const ctfParticipations = [
  "ExploitX (10/30+)",
  "Phantom 2.0 (11/200+)",
  "Cyscom VIT (5/50+)",
];

export const otherActivities = [
  'Challenge Creator for "Ghost in the Machine" CTF',
  "Participant – Vizfest, Makeathon, SIH Internal",
];
