// Single source of truth for Anuj Nishad's portfolio.
// Only verified information is populated below. Editable placeholders are explicitly marked.

export const personalInfo = {
  name: 'Anuj Nishad',
  firstName: 'Anuj',
  initials: 'AN',
  heroHeading: "Hi, I'm Anuj Nishad.",
  tagline: 'Building Intelligent Solutions Through Code.',
  heroDescription:
    "I'm an Information Technology undergraduate at IIIT Allahabad, passionate about software engineering, problem-solving, full-stack development, and machine learning. I enjoy transforming ideas into practical technology solutions.",
  roles: [
    'Aspiring Software Engineer',
    'Full-Stack Developer',
    'Machine Learning Enthusiast',
    'Problem Solver',
  ],
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Information Technology (IT)',
  college: 'Indian Institute of Information Technology, Allahabad (IIIT Allahabad)',
  collegeShort: 'IIIT Allahabad',
  academicYear: '3rd Year',
  country: 'India',
  email: 'iit2024239@iiita.ac.in',
  phone: '9335265862',
  githubUsername: 'IIT2024239',
  githubUrl: 'https://github.com/IIT2024239',
  // Editable: set your real LinkedIn URL once available, e.g. 'https://www.linkedin.com/in/your-handle/'
  linkedinUrl: '',
  // Actual profile photograph stored at public/profile.jpg
  profileImageUrl: '/profile.jpg',
  // Editable: drop your resume PDF into public/resume/Anuj_Nishad_Resume.pdf and set '/resume/Anuj_Nishad_Resume.pdf'
  resumeUrl: '',
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const aboutPillars = [
  {
    title: 'Software Engineering',
    description:
      'Focused on writing clean, modular, maintainable code and understanding core computer science principles from the ground up.',
    icon: 'Code2',
  },
  {
    title: 'DSA & Problem Solving',
    description:
      'Building strong analytical foundations through Data Structures, Algorithms, and structured problem decomposition.',
    icon: 'Cpu',
  },
  {
    title: 'Full-Stack Development',
    description:
      'Crafting responsive frontends with React.js alongside structured backend APIs using Node.js, Express.js, Flask, and MySQL.',
    icon: 'Layers',
  },
  {
    title: 'Machine Learning',
    description:
      'Exploring data-driven modeling, feature analysis, and adaptive evaluation pipelines with Python, NumPy, Pandas, and Scikit-learn.',
    icon: 'BrainCircuit',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Terminal',
    accent: 'from-blue-500/20 to-cyan-500/10',
    skills: [
      { name: 'C++', tag: 'Systems & DSA' },
      { name: 'Python', tag: 'ML & Backend' },
      { name: 'JavaScript', tag: 'Full-Stack Web' },
    ],
  },
  {
    id: 'cs-core',
    title: 'CS Fundamentals',
    icon: 'BookOpenCheck',
    accent: 'from-violet-500/20 to-blue-500/10',
    skills: [
      { name: 'Data Structures & Algorithms', tag: 'Core' },
      { name: 'Object-Oriented Programming', tag: 'Design' },
      { name: 'DBMS', tag: 'Data Systems' },
      { name: 'Operating Systems', tag: 'Systems' },
      { name: 'Computer Networks', tag: 'Networking' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    accent: 'from-cyan-500/20 to-blue-500/10',
    skills: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Responsive UI' },
      { name: 'React.js', tag: 'Component UI' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    accent: 'from-blue-500/20 to-violet-500/10',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST APIs' },
      { name: 'Flask', tag: 'Python APIs' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    accent: 'from-cyan-500/20 to-teal-500/10',
    skills: [{ name: 'MySQL', tag: 'Relational DB' }],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: 'BrainCircuit',
    accent: 'from-violet-500/20 to-cyan-500/10',
    skills: [
      { name: 'NumPy', tag: 'Numerical Computing' },
      { name: 'Pandas', tag: 'Data Analysis' },
      { name: 'Scikit-learn', tag: 'Classical ML' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    icon: 'Wrench',
    accent: 'from-slate-500/20 to-blue-500/10',
    skills: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'Editor' },
    ],
  },
];

export const projects = [
  {
    id: 'drift-sepsis',
    visualType: 'drift-sepsis',
    featured: true,
    category: 'Healthcare AI · Streaming ML',
    title: 'DRIFT-SEPSIS',
    fullTitle:
      'DRIFT-SEPSIS: A Drift-Aware Streaming Data-Driven Framework for Real-Time Sepsis Risk Threshold Optimization',
    description:
      'DRIFT-SEPSIS is a drift-aware streaming data-driven framework designed for real-time sepsis risk threshold optimization. The system analyzes ICU patient data, adapts to changing data distributions, and optimizes alert thresholds to improve sepsis risk detection while controlling alert frequency.',
    features: [
      'Real-time sepsis risk monitoring',
      'Streaming healthcare data analysis',
      'Concept drift awareness',
      'Adaptive risk threshold optimization',
      'Cost-sensitive alert optimization',
      'ICU patient data analysis',
    ],
    techStack: [
      'Python',
      'Machine Learning',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Flask',
      'Data Processing',
      'Concept Drift Detection',
    ],
    // Editable: replace empty strings with actual repository / live demo URLs when published
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'personal-portfolio',
    visualType: 'portfolio',
    featured: false,
    category: 'Full-Stack Web · 3D Interface',
    title: 'Personal Developer Portfolio Website',
    fullTitle: 'Personal Developer Portfolio Website',
    description:
      'A modern, responsive personal portfolio website showcasing my education, technical skills, projects, and professional profile.',
    features: [
      'Interactive Three.js & React Three Fiber hero scene',
      'Live public GitHub API integration',
      'Glassmorphic responsive UI with reduced-motion support',
      'Validated contact form with Express & Nodemailer backend',
    ],
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
    // Editable: update with the exact repository URL once pushed to GitHub
    githubUrl: '',
    demoUrl: '',
  },
];

export const educationList = [
  {
    id: 'iiita-btech',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Information Technology',
    institution: 'Indian Institute of Information Technology, Allahabad (IIIT Allahabad)',
    location: 'Prayagraj, Uttar Pradesh, India',
    status: 'Currently pursuing 3rd Year',
    rollNumber: 'IIT2024239',
    focusAreas: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering & Machine Learning',
    ],
  },
];

// Strictly editable placeholders — no fabricated accomplishments or claims.
export const achievementSections = [
  {
    id: 'technical',
    title: 'Technical Achievements',
    icon: 'Trophy',
    accent: 'text-blue-400',
    borderGlow: 'hover:border-blue-500/30',
    items: [],
    placeholderNote:
      'Add verified hackathons, technical awards, or project recognitions in src/data/portfolio.js.',
  },
  {
    id: 'coding',
    title: 'Coding Accomplishments',
    icon: 'Code2',
    accent: 'text-cyan-400',
    borderGlow: 'hover:border-cyan-500/30',
    items: [],
    placeholderNote:
      'Add verified competitive programming profiles, ratings, or contest highlights when ready.',
  },
  {
    id: 'certifications',
    title: 'Certifications',
    icon: 'Award',
    accent: 'text-violet-400',
    borderGlow: 'hover:border-violet-500/30',
    items: [],
    placeholderNote:
      'Add verified course completions or technical certifications with issuer links.',
  },
  {
    id: 'academic',
    title: 'Academic Achievements',
    icon: 'GraduationCap',
    accent: 'text-blue-300',
    borderGlow: 'hover:border-blue-400/30',
    items: [],
    placeholderNote:
      'Add verified academic honors, scholarships, or coursework distinctions from IIIT Allahabad.',
  },
  {
    id: 'opensource',
    title: 'Open-Source Contributions',
    icon: 'GitPullRequest',
    accent: 'text-cyan-300',
    borderGlow: 'hover:border-cyan-400/30',
    items: [],
    placeholderNote:
      'Add verified pull requests, issues, or open-source repositories contributed to.',
  },
];
