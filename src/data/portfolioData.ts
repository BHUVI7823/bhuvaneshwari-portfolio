export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'cyan' | 'purple' | 'indigo' | 'slate';
  skills: string[];
}

export interface AchievementItem {
  id: string;
  numericTarget: number;
  decimals?: number;
  suffix?: string;
  displayTotal?: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  orgShort: string;
  period: string;
  focusArea: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Machine Learning & Data Science' | 'Python & AI Applications';
  summary: string;
  extendedOverview: string;
  functionalities: string[];
  workflowSteps: { step: string; detail: string }[];
  techStack: string[];
  githubUrl: string;
  visualType: 'hydroguard' | 'moodmusic';
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  score?: string;
  badgeType: 'fabric' | 'powerbi' | 'infosys' | 'nptel';
  isFeatured: boolean;
  focusSummary: string;
}

export const PROFILE = {
  name: 'BHUVANESHWARI N.',
  displayName: 'Bhuvaneshwari N.',
  eyebrow: "HELLO, I'M",
  headline: 'Turning Data Into Decisions.',
  subtitle: 'Data Analyst | Power BI Developer | Microsoft Fabric Analytics Engineer',
  subline:
    'I transform complex datasets into meaningful business insights through data analytics, visualization, and intelligent solutions.',
  availability: 'Open to Entry-Level Opportunities',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'bhuvinagarajan78@gmail.com',
  phone: '+91 7904662187',
  phoneHref: 'tel:+917904662187',
  linkedinUrl: 'https://linkedin.com/in/bhuvaneshwari-n23140907/',
  githubUrl: 'https://github.com/BHUVI7823',
  resumeUrl: '/assets/Bhuvaneshwari-Resume.pdf',
  resumeFilename: 'Bhuvaneshwari-Resume.pdf',
  photoUrl: '/assets/bhuvaneshwari-photo.jpg',
  targetRoles: [
    'Data Analyst',
    'Junior Data Analyst',
    'Power BI Developer',
    'BI Analyst',
    'Microsoft Fabric Analytics Engineer',
    'Data & Analytics Associate',
    'Junior Business Intelligence Developer',
  ],
  aboutParagraphs: [
    'I am a final-year B.Tech Artificial Intelligence and Data Science student at Hindusthan Institute of Technology, Coimbatore, Tamil Nadu (2023–2027), maintaining a CGPA of 9.22/10. My academic foundation combines data engineering, statistical analysis, business intelligence, and machine learning.',
    'As an aspiring Data Analytics professional with expertise in Python, SQL, Power BI, Microsoft Fabric, Excel, and Machine Learning, I enjoy transforming raw data into meaningful insights through data cleaning, exploratory data analysis, dashboard development, and predictive modeling.',
    'Through hands-on internships at Infosys Springboard and AICTE – IBM SkillsBuild, technical projects, and two Microsoft Associate certifications—Microsoft Certified: Fabric Analytics Engineer Associate (896/1000) and Power BI Data Analyst Associate (880/1000)—I am ready to contribute to data-driven organizations by developing insightful dashboards, optimizing analytical workflows, and delivering meaningful business solutions.',
  ],
  strengths: [
    'Data Analysis and Exploratory Data Analysis',
    'Business Intelligence and Dashboard Development',
    'Microsoft Fabric Analytics Engineering',
    'Python Programming and SQL',
    'Machine Learning and Predictive Analytics',
    'Data Cleaning and Transformation',
    'Business Reporting and Visualization',
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cgpa',
    numericTarget: 9.22,
    decimals: 2,
    displayTotal: '/10',
    label: 'Academic CGPA',
    detail: 'B.Tech AI & Data Science',
  },
  {
    id: 'ms-certs',
    numericTarget: 2,
    decimals: 0,
    label: 'Microsoft Associate Certifications',
    detail: 'Fabric (896) & Power BI (880)',
  },
  {
    id: 'records',
    numericTarget: 5000,
    decimals: 0,
    suffix: '+',
    label: 'Climate Records Analyzed',
    detail: 'Interactive Power BI Dashboard',
  },
  {
    id: 'kpis',
    numericTarget: 10,
    decimals: 0,
    suffix: '+',
    label: 'KPIs Visualized',
    detail: 'Decision-Ready Business Reporting',
  },
  {
    id: 'internships',
    numericTarget: 2,
    decimals: 0,
    label: 'Technical Internships',
    detail: 'Infosys Springboard & IBM SkillsBuild',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'analytics-bi',
    code: 'A',
    title: 'Data Analytics & Business Intelligence',
    subtitle: 'Interactive dashboards, semantic modeling, and executive KPI reporting',
    accent: 'blue',
    skills: [
      'Power BI',
      'DAX',
      'Power Query',
      'Tableau',
      'Microsoft Excel',
      'Data Analysis',
      'Exploratory Data Analysis',
      'KPI Reporting',
      'Data Visualization',
    ],
  },
  {
    id: 'programming-data',
    code: 'B',
    title: 'Programming & Data Processing',
    subtitle: 'Data querying, cleaning, transformation, and validation pipelines',
    accent: 'cyan',
    skills: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Data Cleaning',
      'Data Transformation',
      'Data Validation',
      'Data Preprocessing',
    ],
  },
  {
    id: 'machine-learning',
    code: 'C',
    title: 'Machine Learning',
    subtitle: 'Predictive modeling, classification, regression, and model evaluation',
    accent: 'purple',
    skills: [
      'Scikit-learn',
      'Random Forest',
      'Classification',
      'Regression',
      'Supervised Learning',
      'Unsupervised Learning',
    ],
  },
  {
    id: 'microsoft-fabric',
    code: 'D',
    title: 'Microsoft Fabric',
    subtitle: 'End-to-end Lakehouse, Real-Time Intelligence, Direct Lake & governance',
    accent: 'indigo',
    skills: [
      'OneLake',
      'Lakehouse',
      'Data Warehouse',
      'Data Factory',
      'Data Pipelines',
      'Dataflows Gen2',
      'Notebooks',
      'Apache Spark',
      'KQL',
      'Real-Time Intelligence',
      'Eventstreams',
      'Eventhouses',
      'Semantic Models',
      'Direct Lake',
      'Deployment Pipelines',
      'Git Integration',
      'Data Governance and Security',
    ],
  },
  {
    id: 'tools',
    code: 'E',
    title: 'Tools',
    subtitle: 'Development environments, version control, and business documentation',
    accent: 'slate',
    skills: [
      'GitHub',
      'VS Code',
      'Jupyter Notebook',
      'Microsoft Word',
      'Microsoft PowerPoint',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys-springboard',
    role: 'Data Visualization Intern',
    organization: 'Infosys Springboard',
    orgShort: 'IS',
    period: 'October 2025 – December 2025',
    focusArea: 'Power BI • Climate Analytics • KPI Reporting',
    responsibilities: [
      'Developed an interactive Power BI dashboard using 5,000+ climate records.',
      'Visualized more than 10 KPIs for data-driven analysis.',
      'Performed data cleaning, transformation, and validation.',
      'Created visualizations to communicate trends, patterns, and actionable insights.',
    ],
    tags: ['Power BI', 'Data Cleaning', 'Data Validation', 'KPI Visualization', 'Trend Analysis'],
  },
  {
    id: 'aicte-ibm',
    role: 'AI & Machine Learning Intern',
    organization: 'AICTE – IBM SkillsBuild',
    orgShort: 'IBM',
    period: 'January 2026 – February 2026',
    focusArea: 'Python • Machine Learning • Data Preprocessing',
    responsibilities: [
      'Prepared datasets through data cleaning, preprocessing, and transformation.',
      'Worked with supervised and unsupervised machine learning concepts.',
      'Assisted in developing and evaluating machine learning models using Python.',
    ],
    tags: ['Python', 'Data Preprocessing', 'Supervised Learning', 'Unsupervised Learning', 'Model Evaluation'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hydroguard-ai',
    slug: 'hydroguard-ai',
    title: 'HydroGuard AI – Water Quality Analysis & Usage Prediction',
    shortTitle: 'HydroGuard AI',
    category: 'Machine Learning & Data Science',
    summary:
      'A Python-based machine learning application designed to classify water-use suitability across different categories.',
    extendedOverview:
      'HydroGuard AI applies structured data preprocessing, exploratory data analysis, and Random Forest classification to assess water quality parameters and predict suitability across drinking, domestic, irrigation, industrial, and no-use categories.',
    functionalities: [
      'Water quality data preprocessing',
      'Exploratory Data Analysis',
      'Feature preparation',
      'Random Forest classification',
      'Water-use category prediction',
    ],
    workflowSteps: [
      {
        step: '01. Data Cleaning & Preprocessing',
        detail: 'Handled raw water quality parameters and standardized feature inputs for reliable downstream analysis.',
      },
      {
        step: '02. Exploratory Data Analysis (EDA)',
        detail: 'Examined feature distributions, parameter relationships, and class patterns across water-use categories.',
      },
      {
        step: '03. Feature Preparation',
        detail: 'Prepared structured analytical features suitable for multi-category water suitability classification.',
      },
      {
        step: '04. Random Forest Modeling & Prediction',
        detail: 'Trained a Scikit-learn Random Forest classifier to predict water suitability across drinking, domestic, irrigation, industrial, and no-use categories.',
      },
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'Machine Learning'],
    githubUrl: 'https://github.com/BHUVI7823/HydroGuard-AI',
    visualType: 'hydroguard',
  },
  {
    id: 'ai-mood-music-remix',
    slug: 'ai-mood-music-remix',
    title: 'AI Mood-Based Music Remix & Generator',
    shortTitle: 'AI Mood Music Remix',
    category: 'Python & AI Applications',
    summary:
      'A Python application that maps mood inputs to personalized music outputs using data processing and machine learning concepts.',
    extendedOverview:
      'Built with Python, this application translates user mood inputs into tailored musical outputs by combining structured data processing workflows with machine learning concepts.',
    functionalities: [
      'User mood input processing and mapping',
      'Structured data processing pipeline in Python',
      'Machine learning-driven mood-to-music output generation',
      'Personalized music remix generation workflow',
    ],
    workflowSteps: [
      {
        step: '01. Mood Input Interpretation',
        detail: 'Captures and structures user mood parameters as input signals for the processing workflow.',
      },
      {
        step: '02. Data Processing Pipeline',
        detail: 'Transforms mood descriptors and musical attributes using Python data processing routines.',
      },
      {
        step: '03. ML-Guided Music Generation',
        detail: 'Applies machine learning concepts to map mood states into personalized music outputs and remixes.',
      },
    ],
    techStack: ['Python', 'Data Processing', 'Machine Learning'],
    githubUrl: 'https://github.com/BHUVI7823/ai-mood-music-remix',
    visualType: 'moodmusic',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-fabric',
    title: 'Microsoft Certified: Fabric Analytics Engineer Associate',
    organization: 'Microsoft',
    date: 'October 2026',
    score: '896/1000',
    badgeType: 'fabric',
    isFeatured: true,
    focusSummary:
      'Validates expertise in designing, implementing, and managing enterprise analytics solutions on Microsoft Fabric—covering OneLake, Lakehouse, Data Warehouse, Dataflows Gen2, Spark, KQL, Direct Lake Semantic Models, and governance.',
  },
  {
    id: 'ms-powerbi',
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    organization: 'Microsoft',
    date: 'May 2026',
    score: '880/1000',
    badgeType: 'powerbi',
    isFeatured: true,
    focusSummary:
      'Demonstrates proficiency in preparing, modeling, visualizing, and analyzing data using Microsoft Power BI, Power Query, DAX calculations, and enterprise KPI dashboards.',
  },
  {
    id: 'techa-powerbi',
    title: 'TechA Data Analytics using Power BI Foundation',
    organization: 'Infosys Springboard',
    date: 'June 2025',
    badgeType: 'infosys',
    isFeatured: false,
    focusSummary:
      'Covers foundational business intelligence concepts, data preparation, interactive visual design, and Power BI reporting workflows.',
  },
  {
    id: 'nptel-python',
    title: 'Python for Data Science',
    organization: 'NPTEL',
    date: 'March 2025',
    badgeType: 'nptel',
    isFeatured: false,
    focusSummary:
      'Focuses on Python programming fundamentals for data analysis, numerical computing, tabular manipulation, and exploratory analytics.',
  },
];

export const EDUCATION = {
  degree: 'B.Tech – Artificial Intelligence and Data Science',
  institution: 'Hindusthan Institute of Technology',
  location: 'Coimbatore, Tamil Nadu',
  period: '2023–2027',
  cgpa: '9.22/10',
  highlights: [
    'Focused coursework and applied practice in Artificial Intelligence, Data Science, Database Systems, and Machine Learning.',
    'Applied academic concepts through two technical internships (Infosys Springboard & AICTE – IBM SkillsBuild) and end-to-end Python ML projects.',
    'Complemented university studies with Microsoft Associate certifications in Fabric Analytics Engineering (896/1000) and Power BI Data Analysis (880/1000).',
  ],
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
