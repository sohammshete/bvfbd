import projectImage from "@/assets/ai-healthcare-assistant.jpg.asset.json";
import resumeFile from "@/assets/resume.pdf.asset.json";

/**
 * Everything personal on the site lives here, so details are easy to update.
 * Leave a value as "" until the real one is known: the site then shows a clear
 * "to be added" note instead of a made-up detail.
 */
export const site = {
  name: "Swayam Dinesh Naik",
  initials: "SN",
  roles: ["Computer Science Student", "Data Analytics Intern", "Aspiring Developer"],
  intro:
    "A highly motivated Computer Science student seeking an entry-level opportunity to leverage programming, analytical and problem-solving skills. I have a creative mindset, leadership abilities and a strong passion for learning new technologies.",
  /** Profile photo URL. Empty shows the monogram frame. */
  photoUrl: "",
  resumeUrl: resumeFile.url,
  resumeFileName: "Swayam-Dinesh-Naik-Resume.pdf",
  contact: {
    email: "swayamdineshnaik24@gmail.com",
    phone: "+91 91375 38344",
    linkedin: "https://www.linkedin.com/in/swayam-naik-a868593aa",
    github: "https://github.com/swayamdineshnaik24",
    location: "Mumbai, Maharashtra",
  },
  about: [
    "I am currently pursuing a Bachelor of Science in Computer Science at Pune Vidyarthi Griha College of Science and Technology. I am passionate about programming, data analytics, database management and technology-driven problem solving.",
    "Alongside my academic journey, I am gaining practical experience through an internship in Data Analytics. I enjoy exploring new technologies, working with data and developing innovative solutions.",
    "My goal is to build a successful career in the technology industry while continuously improving my technical and professional skills.",
  ],
  highlights: [
    "Computer Science Student",
    "Data Analytics Intern",
    "Creative Thinker",
    "Leadership Skills",
    "Continuous Learner",
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "Pune Vidyarthi Griha College of Science and Technology",
    duration: "2024–2027",
    status: "Currently Pursuing",
  },
  skills: [
    { title: "Programming Languages", items: ["Python", "Java", "C", "C++"] },
    { title: "Web Development", items: ["HTML", "CSS", "JavaScript"] },
    { title: "Database Management", items: ["MySQL", "SQL"] },
    {
      title: "Data Analytics",
      items: ["Microsoft Excel", "Power BI", "Tableau", "Python for Data Analysis"],
    },
    {
      title: "Professional Skills",
      items: ["Leadership", "Communication", "Creative Thinking", "Problem Solving"],
    },
  ],
  experience: {
    position: "Data Analytics Intern",
    organization: "",
    duration: "",
    description:
      "Currently gaining practical exposure to Data Analytics, working with datasets, understanding data patterns, performing analysis and developing analytical skills.",
    tags: ["Datasets", "Data Patterns", "Analysis", "Visualization"],
  },
  services: [
    {
      title: "Data Analytics & Data Visualization",
      items: [
        "Data analysis and interpretation.",
        "Data cleaning and organization.",
        "Identifying trends and patterns.",
        "Creating meaningful visualizations.",
        "Developing interactive dashboards.",
      ],
    },
    {
      title: "Database Management",
      items: [
        "SQL queries.",
        "Database organization.",
        "Database design fundamentals.",
        "Data storage and retrieval.",
        "MySQL database management.",
      ],
    },
  ],
  project: {
    name: "AI Healthcare Assistant",
    label: "Academic Project",
    technologies: ["Python", "Streamlit", "SQLite"],
    description:
      "An AI-powered healthcare assistance platform designed to provide general healthcare information, symptom-related educational guidance, medicine reminders, appointment management and patient profile management.",
    features: [
      "AI Healthcare Chatbot",
      "Patient Profile Management",
      "Medicine Reminders",
      "Appointment Scheduling",
      "Conversation History",
      "Admin Dashboard",
    ],
    image: projectImage.url,
    /** Live project link. Empty keeps the button switched off. */
    liveUrl: "",
    /** GitHub repository link. Empty keeps the button switched off. */
    repoUrl: "",
  },
  achievements: [
    "Currently pursuing Computer Science.",
    "Data Analytics internship experience.",
    "AI Healthcare Assistant academic project.",
    "Programming and analytical skills.",
    "Leadership and creative thinking.",
  ],
  contactIntro:
    "I am actively looking for entry-level opportunities and internships where I can apply my technical knowledge, learn from experienced professionals and contribute to meaningful projects.",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;
