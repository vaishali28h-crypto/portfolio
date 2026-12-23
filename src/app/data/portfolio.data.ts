import { Certificate, Milestone, Project, Skill, SkillColumn } from './models';

export const PROJECTS: Project[] = [
  {
    id: 'prep',
    title: 'PrepPredict',
    description:
      'Helps students find suitable colleges and career domains, using historical cutoff and rank data. The ensemble models reached 90% accuracy.',
    tools: 'Python, Random Forest, AdaBoost, Extra Trees, Streamlit',
    colour: '#bfe5cf',
  },
  {
    id: 'swiggy',
    title: 'Swiggy sales dashboard',
    description: 'An interactive Power BI dashboard for exploring Swiggy sales.',
    tools: 'Power BI',
    colour: '#ffd0b5',
  },
  {
    id: 'trends',
    title: 'Google Trends analysis',
    description:
      'Pulls search data and compares how the popularity of keywords rises and falls over time.',
    tools: 'Python, Pytrends, Pandas, Matplotlib, Seaborn',
    colour: '#c6dbf9',
  },
  {
    id: 'voxi',
    title: 'Voxi+ voice shopping',
    description:
      'Shop without touching the screen. Voice commands in several languages handle product search, the cart and the order.',
    tools: 'Python, FastAPI, spaCy, Web Speech API, JavaScript',
    colour: '#f8c9da',
  },
  {
    id: 'forecast',
    title: 'Enhanced Demand Forecasting System for Agricultural Supply Chain',
    description:
      'Developing an enhanced demand forecasting system for the agricultural supply chain to predict demand more effectively by analyzing historical data, seasonal patterns and relevant market factors.\n\nThe system aims to support better agricultural supply planning, reduce demand-supply mismatches and improve decision-making through data-driven forecasting.',
    tools: '',
    colour: '#d8cdf6',
  },
  {
    id: 'doorbell',
    title: 'Smart Doorbell System',
    description:
      'Developed an IoT-based smart doorbell system using ESP32 and sensors to detect visitors and trigger alerts. Integrated real-time notifications to improve home security and visitor monitoring.',
    tools: 'ESP32, IR Sensor, Hall Sensor, Touch/Button, Buzzer, Arduino IDE, ThingSpeak',
    colour: '#fbe6ae',
  },
];

export const SKILL_COLUMNS: SkillColumn[] = [
  { id: 'prep', label: 'PrepPredict', colour: '#8fd0ad' },
  { id: 'swiggy', label: 'Swiggy sales', colour: '#ffb38a' },
  { id: 'trends', label: 'Google Trends', colour: '#9dbff3' },
  { id: 'voxi', label: 'Voxi+', colour: '#f2a3bf' },
  { id: 'databases', label: 'Databases course', colour: '#b9a8e8' },
  { id: 'ml', label: 'Machine learning course', colour: '#b9a8e8' },
  { id: 'oracle', label: 'Oracle data science', colour: '#b9a8e8' },
];

export const SKILLS: Skill[] = [
  { name: 'Python', usedIn: ['prep', 'trends', 'voxi'] },
  { name: 'SQL and databases', usedIn: ['databases'] },
  { name: 'Power BI', usedIn: ['swiggy'] },
  { name: 'Machine learning', usedIn: ['prep', 'ml', 'oracle'] },
  { name: 'Data visualisation', usedIn: ['swiggy', 'trends'] },
  { name: 'Language processing', usedIn: ['voxi'] },
];

export const OTHER_SKILLS = 'Microsoft Excel, C, C++, MySQL and GitHub';

export const MILESTONES: Milestone[] = [
  {
    when: '2021',
    title: 'Class X',
    detail: 'St Mary’s Convent School, Raichur. 83%.',
    colour: '#c6dbf9',
  },
  {
    when: '2023',
    title: 'Class XII',
    detail: 'Poornima PU College, Raichur. 86%.',
    colour: '#bfe5cf',
  },
  {
    when: '2023 to 2027',
    title: 'B.Tech Computer Science, Data Analytics',
    detail: 'Alliance University, Bengaluru. CGPA 8.5.',
    colour: '#ffd0b5',
  },
  {
    when: 'Dec 2025 to Jan 2026',
    title: 'AI for Sustainability virtual internship',
    detail:
      '1M1B with IBM. Training in machine learning, large language models, IBM Granite, retrieval-augmented generation and agentic AI.',
    colour: '#f8c9da',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    title: 'IBM Virtual Internship Certificate',
    detail:
      '1M1B AI + Sustainability Virtual Internship, IBM SkillsBuild. Completed 11 December 2025.',
    image: 'images/certificate-ibm.webp',
    width: 1654,
    height: 1022,
    alt: 'IBM SkillsBuild completion certificate for the 1M1B AI + Sustainability Virtual Internship, presented to Vaishali Gangadhar',
  },
  {
    title: 'OCI 2025 Certified Data Science Professional',
    detail: 'Oracle, October 2025. Valid until October 2027.',
    image: 'images/certificate-oracle.webp',
    width: 1100,
    height: 850,
    alt: 'Oracle certificate for OCI 2025 Certified Data Science Professional',
  },
  {
    title: 'Azure AI Fundamentals',
    detail: 'Microsoft, June 2025',
    image: 'images/certificate-azure.webp',
    width: 1100,
    height: 850,
    alt: 'Microsoft certificate for Azure AI Fundamentals',
  },
  {
    title: 'Introduction to Machine Learning',
    detail: 'NPTEL, IIT Kharagpur, July to September 2025. Elite.',
    image: 'images/certificate-nptel-ml.webp',
    width: 1100,
    height: 789,
    alt: 'NPTEL Elite certificate for Introduction to Machine Learning',
  },
];

export const ALSO_COMPLETED =
  'Introduction to Database Systems, NPTEL, IIT Madras, January to April 2025.';
