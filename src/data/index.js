export const NAV_ITEMS = ["Home", "About", "Education", "Skills", "Projects", "Contact"];

export const SKILLS = [
  { name: "React",      level: 92, color: "#61dafb" },
  { name: "JavaScript", level: 90, color: "#f7df1e" },
  { name: "CSS",        level: 88, color: "#cc0000"  },
  { name: "Python",     level: 74, color: "#3572A5"  },
];

export const PROJECTS = [
  {
    title: "Stock Prediction Portal",
    desc: "Full-stack web app predicting stock market trends using deep learning. Features LSTM neural networks, real-time data feeds, interactive charts, and buy/sell signal generation.",
    tags: ["Python", "Keras", "Pandas", "LSTM"],
    icon: "📈",
    color: "#cc0000",
  },
  {
    title: "QR Code Generator",
    desc: "Full-stack web application for generating, customizing, and downloading QR codes instantly. Supports URLs, text, and contact cards with live preview and style customization options.",
    tags: ["Python", "Django", "HTML", "CSS", "qrcode"],
    icon: "📱",
    color: "#e63946",
  },
  {
    title: "Smart Cart",
    desc: "Intelligent e-commerce shopping cart with real-time product recommendations, dynamic pricing, and seamless checkout flow. Django REST API backend with a blazing-fast React frontend.",
    tags: ["Python", "Django", "React", "REST API", "MySQL"],
    icon: "🛒",
    color: "#cc0000",
  },
];

export const EDUCATION = [
  {
    degree: "BTech Computer Science",
    institution: "Mount Zion College Of Engineering",
    year: "2021 — 2025",
    cgpa: "6.5",
    icon: "🎓",
    desc: "Specialized in full-stack development, machine learning, and software engineering. Built real-world projects using Python, Django, React and deep learning frameworks.",
    tags: ["Python", "Django", "React", "ML", "DSA"],
  },
  {
    degree: "Higher Secondary (XII)",
    institution: "St Josephs Higher Secondary School, Kallody, Wayanad",
    year: "2019 — 2021",
    cgpa: "87%",
    icon: "📚",
    desc: "Completed higher secondary education with a focus on Computer Science, Mathematics and Physics. Developed a strong foundation in programming and problem solving.",
    tags: ["Computer Science", "Mathematics", "Physics"],
  },
];
