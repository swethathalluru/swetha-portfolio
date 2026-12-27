// Edit everything here. Empty values stay hidden on the site.
export default {
  name: 'Swetha Thalluru',
  role: 'Aspiring Software Engineer and AI Engineer',
  intro: 'Final-year AI and Data Science student building full-stack and intelligent applications.',
  about: 'I am a final-year B.Tech student in Artificial Intelligence and Data Science at Prathyusha Engineering College. I build Python machine learning and computer vision applications and full-stack apps with the MERN stack, and work with LLMs, RAG and AI agents. Languages: Telugu, English, Tamil, Hindi, Spanish (intermediate) and Japanese (beginner).',
  photo: '',      // e.g. './photo.jpg' (file goes in public/)
  resume: './Swetha-Thalluru-Resume.pdf',
  email: 'swethathalluru@gmail.com',
  github: '',     // full https:// URL
  linkedin: 'https://linkedin.com/in/swetha-thalluru-b636a5302',
  formEndpoint: '', // optional Formspree URL; otherwise the form opens an email draft
  skills: {
    Languages: ['Python','Java','JavaScript','SQL','C'],
    'Web and backend': ['React','Node.js','Express.js','MERN Stack','FastAPI','REST APIs','HTML','CSS'],
    'AI and ML': ['Machine Learning','Deep Learning','Computer Vision','NLP','Data Analysis','Pandas','NumPy','Scikit-learn','Matplotlib','OpenCV'],
    'Generative AI': ['LLMs','RAG','Prompt Engineering','AI Agents','Multi-agent systems','LangChain','LangGraph','Hugging Face','Gemini API'],
    'Databases and tools': ['MySQL','MongoDB','Docker','Git','GitHub','VS Code','Jupyter','PyCharm','Unity','Blender'],
    'Core CS': ['Data Structures and Algorithms','DBMS','Software Engineering','Computer Networks'],
  },
  internships: [
    { role: 'AI & ML Developer Intern', company: 'Praxon Technologies', info: 'Hyderabad, present', highlights: [] },
    { role: 'Innovation Nest', company: 'Sadre Solutions', info: '2 months, online', highlights: ['Worked on an AI agent career recommendation engine using LLMs and RAG.'] },
    { role: 'AI Developer Intern', company: 'Rockwall Technologies', info: '1 month, offline', highlights: ['Contributed to data preprocessing and AI component development.'] },
    { role: 'HR Resource Analyst Intern', company: 'Zetheta Algorithms', info: '15 days, online', highlights: ['Supported candidate tracking and data management.'] },
  ],
  // Check each description against what you built. Add stack, links and image.
  projects: [
    { title: 'CivicLens AI', tag: 'Computer vision', text: 'Intelligent real-time public infrastructure monitoring system.', stack: [], github: '', demo: '', image: '' },
    { title: 'AI Career Recommendation System', tag: 'Machine learning', text: 'Career recommendation engine built with LLMs, RAG and LangGraph.', stack: ['LLMs','RAG','LangGraph'], github: '', demo: '', image: '' },
    { title: 'Multi-Agent AI System with Persistent Memory', tag: 'LLM', text: 'Multiple AI agents that work together and retain context.', stack: [], github: '', demo: '', image: '' },
    { title: 'PDF Question Answering System', tag: 'LLM', text: 'Answers questions about PDF documents using large language models.', stack: [], github: '', demo: '', image: '' },
    { title: 'Emotion Recognition System', tag: 'Computer vision', text: 'Real-time facial emotion detection from image and video input.', stack: ['Python','OpenCV','Deep Learning'], github: '', demo: '', image: '' },
    { title: 'iNotebook', tag: 'Full stack', text: 'Cloud-based notes app with secure create, read, update and delete on a cloud-hosted database.', stack: ['React', 'Node.js', 'Express.js', 'MongoDB'], github: '', demo: '', image: '' },
    { title: 'REWARE', tag: 'Full stack', text: 'Emergency warning and response app with secure incident management and automated notifications.', stack: [], github: '', demo: '', image: '' },
    { title: 'Voice Assisted System', tag: 'Python', text: 'Voice assistant that performs predefined system tasks using speech recognition.', stack: ['Python'], github: '', demo: '', image: '' },
    { title: 'AR/VR Safety Training', tag: 'AR/VR', text: 'Immersive emergency-handling simulation for industrial, healthcare and education settings.', stack: [], github: '', demo: '', image: '' },
  ],
  education: [
    { title: 'B.Tech, Artificial Intelligence and Data Science', place: 'Prathyusha Engineering College', note: '2023 to 2027, CGPA 8.95/10' },
    { title: 'Intermediate', place: 'Sri Chaitanya Junior College', note: '2023, 92.4%' },
    { title: '10th Standard', place: 'Sri Saraswathi Vignana Mandir', note: '2021, 100%' },
  ],
  achievements: ['SIMATS Hackathon participant: presented sign-to-text detection.'],
  certifications: [
    ...['Programming in Java','Machine Learning for Engineering & Science'].map(name => ({ name, issuer: 'NPTEL' })),
    ...['Artificial Intelligence','Python Fundamentals','Introduction to Deep Learning'].map(name => ({ name, issuer: 'Infosys' })),
    { name: 'Fundamentals of Agentic AI', issuer: 'Hugging Face' },
    { name: 'AI Essentials', issuer: 'AWS' },
  ],
  codingProfiles: [], // { name, url }
};
