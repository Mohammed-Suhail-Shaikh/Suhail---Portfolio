const projects = [
  {
    title: "Netfortify - Advance Remote Network Assessment and Digital Forensics Tool",
    description: "A comprehensive network security tool for remote assessment and digital forensics. Features advanced network scanning, vulnerability assessment, and forensic analysis capabilities.",
    imageUrl: "https://via.placeholder.com/400x250/1f2937/ffffff?text=Netfortify",
    technologies: ["Python", "Network Security", "Digital Forensics", "Cybersecurity"],
    githubUrl: "https://github.com/username/netfortify",
    liveUrl: "https://netfortify-demo.com",
    category: "cybersecurity",
    featured: true,
    order: 1,
    status: "completed",
    year: "2023"
  },
  {
    title: "MOOC Course Recommendation System",
    description: "Machine Learning-based recommendation system for value-added courses. Uses advanced algorithms to suggest personalized learning paths and course recommendations.",
    imageUrl: "https://via.placeholder.com/400x250/1f2937/ffffff?text=MOOC+Recommendation",
    technologies: ["Python", "Machine Learning", "Recommendation System", "Data Science"],
    githubUrl: "https://github.com/username/mooc-recommendation",
    liveUrl: "https://mooc-recommendation-demo.com",
    category: "ml",
    featured: true,
    order: 2,
    status: "completed",
    year: "2022"
  },
  {
    title: "AuthorsView - Web Portal for Authors and Novelists",
    description: "A comprehensive web portal for organizing and managing store data for authors and novelists. Features content management, publishing tools, and reader engagement.",
    imageUrl: "https://via.placeholder.com/400x250/1f2937/ffffff?text=AuthorsView",
    technologies: ["React", "Node.js", "MongoDB", "Web Development"],
    githubUrl: "https://github.com/username/authorsview",
    liveUrl: "https://authorsview-demo.com",
    category: "web",
    featured: true,
    order: 3,
    status: "completed",
    year: "2022"
  },
  {
    title: "Class Interim - Classroom Management App",
    description: "Mobile application for classroom management with features for attendance tracking, assignment management, and student communication.",
    imageUrl: "https://via.placeholder.com/400x250/1f2937/ffffff?text=Class+Interim",
    technologies: ["Android", "Java", "Mobile Development", "Education"],
    githubUrl: "https://github.com/username/class-interim",
    liveUrl: "https://class-interim-demo.com",
    category: "mobile",
    featured: true,
    order: 4,
    status: "completed",
    year: "2021"
  }
];

const skills = [
  {
    name: "Python",
    category: "Programming Languages",
    proficiency: 5,
    icon: "🐍",
    description: "Advanced Python programming with focus on ML/AI and web development",
    order: 1,
    active: true
  },
  {
    name: "Java",
    category: "Programming Languages",
    proficiency: 4,
    icon: "☕",
    description: "Object-oriented programming and Android development",
    order: 2,
    active: true
  },
  {
    name: "JavaScript",
    category: "Programming Languages",
    proficiency: 4,
    icon: "📜",
    description: "Modern JavaScript ES6+ and frontend development",
    order: 3,
    active: true
  },
  {
    name: "React.js",
    category: "Web Technologies",
    proficiency: 4,
    icon: "⚛️",
    description: "Frontend development with React hooks and modern patterns",
    order: 4,
    active: true
  },
  {
    name: "Node.js",
    category: "Web Technologies",
    proficiency: 4,
    icon: "🟢",
    description: "Backend development with Express.js and REST APIs",
    order: 5,
    active: true
  },
  {
    name: "HTML/CSS",
    category: "Web Technologies",
    proficiency: 5,
    icon: "🌐",
    description: "Semantic HTML and modern CSS with responsive design",
    order: 6,
    active: true
  },
  {
    name: "Machine Learning",
    category: "AI & ML",
    proficiency: 4,
    icon: "🤖",
    description: "ML algorithms, data preprocessing, and model development",
    order: 7,
    active: true
  },
  {
    name: "TensorFlow",
    category: "AI & ML",
    proficiency: 3,
    icon: "🧠",
    description: "Deep learning frameworks and neural network development",
    order: 8,
    active: true
  },
  {
    name: "Scikit-learn",
    category: "AI & ML",
    proficiency: 4,
    icon: "📊",
    description: "Machine learning algorithms and data analysis",
    order: 9,
    active: true
  },
  {
    name: "MongoDB",
    category: "Databases & Cloud",
    proficiency: 4,
    icon: "🍃",
    description: "NoSQL database design and management",
    order: 10,
    active: true
  },
  {
    name: "MySQL",
    category: "Databases & Cloud",
    proficiency: 3,
    icon: "🐬",
    description: "Relational database design and SQL queries",
    order: 11,
    active: true
  },
  {
    name: "AWS",
    category: "Databases & Cloud",
    proficiency: 3,
    icon: "☁️",
    description: "Cloud infrastructure and services",
    order: 12,
    active: true
  },
  {
    name: "Network Security",
    category: "Cybersecurity",
    proficiency: 4,
    icon: "🛡️",
    description: "Network security protocols and tools",
    order: 13,
    active: true
  },
  {
    name: "Digital Forensics",
    category: "Cybersecurity",
    proficiency: 3,
    icon: "🔍",
    description: "Digital evidence collection and analysis",
    order: 14,
    active: true
  },
  {
    name: "Git",
    category: "Development Tools",
    proficiency: 4,
    icon: "📝",
    description: "Version control and collaborative development",
    order: 15,
    active: true
  },
  {
    name: "Linux",
    category: "Development Tools",
    proficiency: 4,
    icon: "🐧",
    description: "Linux administration and command line tools",
    order: 16,
    active: true
  },
  {
    name: "Docker",
    category: "Development Tools",
    proficiency: 3,
    icon: "🐳",
    description: "Containerization and deployment",
    order: 17,
    active: true
  }
];

const contacts = [
  {
    name: "Sample Contact",
    email: "sample@example.com",
    subject: "Portfolio Inquiry",
    message: "This is a sample contact message for testing purposes.",
    status: "read",
    ipAddress: "127.0.0.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  }
];

module.exports = {
  projects,
  skills,
  contacts
};
