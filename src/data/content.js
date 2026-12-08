// ============================================================
// EDIT THIS FILE to customise your portfolio.
// Empty strings ('') render as clearly marked placeholders.
// ============================================================

export const profile = {
  name: 'Sarah Variganji',
  role: 'AI/ML Enthusiast & Python Developer',
  tagline: 'I build practical machine learning applications, from computer vision to NLP-style tools, and I am looking for internship and placement opportunities.',
  email: 'sarahvariganji06@gmail.com', // TODO: replace with your email
  linkedin: 'https://www.linkedin.com/in/sarah-variganji/',
  github: 'https://github.com/sarahvariganji',
  // File lives in /public/resume. Replace it, keep the name (or update it here).
  resumePath: 'resume/Sarah_Variganji_Resume.pdf',
}

export const about = [
  'I am an AI and Machine Learning enthusiast who enjoys turning ideas into working software. Python is my main language, and I like using it to explore data, train models, and ship small applications that people can actually try.',
  'My projects span computer vision, resume analysis, civic issue management, and web tooling. I am looking for internship and placement opportunities where I can keep learning and contribute to real-world AI products.',
]

export const skillGroups = [
  { title: 'Languages & Web', icon: 'Code2', items: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'] },
  { title: 'AI & Data', icon: 'BrainCircuit', items: ['Machine Learning', 'Deep Learning', 'Data Science'] },
  { title: 'Libraries', icon: 'Library', items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'] },
  { title: 'Frameworks & Vision', icon: 'ScanEye', items: ['TensorFlow', 'OpenCV', 'Streamlit'] },
  { title: 'Tools & Databases', icon: 'Wrench', items: ['Git', 'GitHub', 'MySQL'] },
]

// Leave github/demo as '' when no link exists yet; the card shows a disabled placeholder button.
export const projects = [
  {
    name: 'AI Resume Analyzer',
    description: 'Compares a resume with a job description and provides a compatibility score, skill gaps, and improvement suggestions.',
    tech: ['Python', 'Streamlit'],
    github: 'https://github.com/sarahvariganji/AI-Resume-Analyzer',
    demo: 'https://ai-resume-analyzer-z2xofjnbrdcw5ees4wju.streamlit.app/',
    demoLabel: 'Live Demo',
  },
  {
    name: 'Traffic Sign Recognition and Alert System',
    description: 'A computer vision project that identifies traffic signs using a CNN model and provides sign information and audio alerts.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'Streamlit'],
    github: 'https://github.com/sarahvariganji/traffic-sign-recognition', // TODO: add GitHub link
    demo: 'https://traffic-sign-recognition-yenekvd7uz2zfgknkmehs8.streamlit.app/',
    demoLabel: 'Live Demo',
  },
  {
    name: 'CivicConnect AI',
    description: 'An AI-powered civic complaint management system that helps identify, prioritize, and visualize civic issues.',
    tech: ['React.js', 'Python', 'Flask', 'PostgreSQL', 'TensorFlow','MobileNetV2', 'OpenCV', 'Leaflet.js','JWT','Railway'], // TODO: add the technologies you used
    github: 'https://github.com/sarahvariganji/CivicConnect-AI', // TODO: add GitHub link
    demo: 'civic-connect-ai-nine.vercel.app', // backend deployment
    demoLabel: 'Live Demo',
  },
  {
    name: 'PaperWright',
    description: 'A smart paper generator built using Python and Flask.',
    tech: ['Python', 'Flask'],
    github: 'https://github.com/sarahvariganji/smart-paper-generator',
    demo: 'https://smart-paper-generator-1.onrender.com', // TODO: add live demo link
    demoLabel: 'Live Demo',
  },
]

// Placeholder entries: replace with real details, or delete the items you do not need.
export const achievements = [
  {
    title: 'Certifications',
    icon: 'BadgeCheck',
    items: [
      {name : 'Microsoft Foundry Fundamentals',
      detail: 'Microsoft | Jul 2026'
    },
    {
      name: 'Gemini Certification for Students (K12)',
      detail: 'Google for Education | Jul 2026 – Jul 2029'
    },
    {
      name: 'SQL (Basic)',
      detail: 'HackerRank | Jun 2026'
    },
    {
      name: 'Tata – GenAI Powered Data Analytics Job Simulation',
      detail: 'Forage | Jun 2026'
    }
  ]

  },
  {
    title: 'Hackathons',
    icon: 'Trophy',
    items: [
      {
      name: 'Samsung Solve for Tomorrow 2026',
      detail: 'Participant | Samsung | 2026'
    },
    {
      name: 'HackIndia – Pixels to Products: Cloudinary AI Hackathon',
      detail: 'Participant | HackIndia | September 2026'
    },
    {
      name: 'SEVA 2026 Youth Innovation Challenge',
      detail: 'Team NexSeva | Local Community Level Innovation'
    }
    ],
  },
  {
    title: 'Technical achievements',
    icon: 'Sparkles',
    items: [
      {
name: 'Capgemini Brand Quest 2026',
detail: 'Qualified for Level 2'
},
    ],
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]
