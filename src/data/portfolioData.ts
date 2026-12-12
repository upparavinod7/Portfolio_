import { Project, Experience, SkillCategory, Education, Leadership, Certification } from '../types';

export const PERSONAL_INFO = {
  name: 'Uppara Vinod',
  title: 'AI/ML Engineer & Backend Developer',
  headline: 'Building AI-powered applications and backend systems with Python, FastAPI, Node.js and REST APIs.',
  summary: 'B.Tech Computer Science student (AI & ML) building AI-powered applications and backend systems with Python, FastAPI, Node.js and REST APIs. Hands-on experience with machine learning and deep learning models, LLM-based applications, relational and document databases, and full-stack integration.',
  email: 'upparavinod7@gmail.com',
  phone: '+91 7680841759',
  github: 'https://github.com/upparavinod7',
  linkedin: 'https://www.linkedin.com/in/uppara-vinod-2259b728b/',

  location: 'Kurnool, Andhra Pradesh, India',
  availability: 'Open to AI/ML & Full Stack Engineering Roles',

  stats: {
    cgpa: '9.41 / 10',
    degree: 'B.Tech CSE — AI & ML',
    educationPeriod: '2023 – 2027',
    institution: 'Joy University',
    leadership: 'Vice Chairperson — ACM Student Chapter',
    internships: '4 Professional Roles'
  }
};

export const RECRUITER_SNAPSHOT = [
  {
    label: 'Academic Standing',
    value: '9.45 / 10 CGPA',
    detail: 'B.Tech CSE in Artificial Intelligence & Machine Learning at Joy University (2023 – 2027)',
    category: 'Academics'
  },
  {
    label: 'Core Focus',
    value: 'AI/ML + Backend',
    detail: 'AI-powered apps, LLM applications, and scalable REST APIs with Python, FastAPI, and Node.js',
    category: 'Specialization'
  },
  {

    label: 'Industry Experience',
    value: '4 Professional Roles',
    detail: 'Azentra Global, Pan Tech E-Learning, Hyperready Technology, Unified Mentor',

    category: 'Experience'
  },
  {
    label: 'Tech Leadership',
    value: 'ACM Vice Chairperson',
    detail: 'Organized hackathons, ideathons and technical events with student teams and faculty',
    category: 'Leadership'
  }
];

export const ENGINEERING_PIPELINE = [
  { step: '01', title: 'Problem Discovery', desc: 'Identify bottlenecks, data availability, and system constraints.', icon: 'Search' },
  { step: '02', title: 'Data & Modeling', desc: 'Data preprocessing, feature engineering, and ML/CV architectures.', icon: 'Brain' },
  { step: '03', title: 'Backend & APIs', desc: 'FastAPI/Node.js microservices, auth, rate-limiting, and schemas.', icon: 'Server' },
  { step: '04', title: 'Database & Storage', desc: 'Structured schema design, MongoDB, PostgreSQL & SQL optimization.', icon: 'Database' },
  { step: '05', title: 'Frontend UI/UX', desc: 'Responsive, accessible interfaces with React, Vite & Tailwind CSS.', icon: 'Layout' },
  { step: '06', title: 'Isolated Deployment', desc: 'Containerized microservices, Docker sandboxes & resilient CI/CD.', icon: 'Cpu' }
];

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: 'smart-campus-management',
    title: 'Smart Campus Management System',
    subtitle: 'Campus Management Platform with AI Integration & Fingerprint Attendance',
    tagline: 'Comprehensive campus management platform with Node.js REST APIs, MySQL (mysql2), MongoDB, JWT authentication, fingerprint attendance, and Python/FastAPI AI services.',
    category: 'flagship',
    tags: ['Backend', 'AI / ML', 'Node.js', 'FastAPI', 'MySQL', 'mysql2', 'MongoDB', 'JWT'],
    primaryTech: ['Node.js', 'Express.js', 'MySQL', 'mysql2', 'MongoDB', 'JWT', 'Python', 'FastAPI'],
    allTech: ['Node.js', 'Express.js', 'MySQL', 'mysql2', 'MongoDB', 'JWT Authentication', 'Python', 'FastAPI', 'REST APIs', 'Biometric / Fingerprint Integration', 'Microservices'],
    problem: 'Educational institutions require unified platforms to coordinate student, faculty, department, and classroom operations while integrating biometric attendance hardware and AI-powered services.',
    solution: 'Built REST APIs with JWT authentication for student, faculty, department, classroom and attendance management on a MySQL schema (using mysql2), with MongoDB for secondary document and event data, and designed the fingerprint-based attendance integration architecture connected to a Python/FastAPI AI service.',
    architecture: {
      steps: [
        { label: 'Client / Admin Web', sub: 'REST Requests & JWT Guard', type: 'frontend' },
        { label: 'Express API Gateway', sub: 'Auth, Department & Student Routes', type: 'backend' },
        { label: 'Database Access Layer', sub: 'mysql2 Pool & MongoDB Client', type: 'data' },
        { label: 'Fingerprint Hardware', sub: 'Biometric Attendance Bridge', type: 'infra' },
        { label: 'Python / FastAPI AI', sub: 'Predictive & Academic Service', type: 'ai' },
        { label: 'Real-Time Insights', sub: 'Attendance & Academic Insights', type: 'output' }
      ],
      summary: 'Multi-service architecture orchestrating Node.js/Express REST APIs with JWT authentication, dual-database storage (MySQL via mysql2 connection pool + MongoDB), and inter-service communication with a Python/FastAPI AI engine.'
    },
    features: [
      'Built REST APIs with JWT authentication for student, faculty, department, classroom and attendance management on a MySQL schema, with MongoDB for secondary document and event data',
      'Designed the fingerprint-based attendance integration architecture and connected a Python/FastAPI AI service',
      'Engineered multi-role authentication and authorization with JWT securing student, faculty, and administrator endpoints',
      'Structured dual-database data layer using mysql2 connection pools for relational MySQL entities and MongoDB document collections',
      'Developed modular service controllers for comprehensive course, semester, and faculty scheduling workflows'
    ],
    engineeringHighlights: [
      'Designed hybrid database architecture utilizing MySQL with mysql2 connection pooling for relational integrity and MongoDB for document/event data.',
      'Implemented robust JWT authentication middlewares protecting sensitive administrative, academic, and attendance routes.',
      'Constructed asynchronous service integration connecting the Node.js backend with an isolated Python/FastAPI AI microservice.'
    ],
    githubUrl: 'https://github.com/upparavinod7/smart_campus_backend',
    demoAvailable: true,
    featuredOrder: 1,
    badge: 'Tier S Flagship',
    liveUrl:'https://main.d6ohnhk9dtmb3.amplifyapp.com/'
  },
  {
    id: 'careeros-ai',
    title: 'CareerOS AI',
    subtitle: 'Intelligent Career Operating System',
    tagline: 'Full-stack platform for AI-assisted job discovery, resume analysis, job-fit scoring, skill-gap analysis, career roadmaps and application tracking.',
    category: 'flagship',
    tags: ['Generative AI', 'Full Stack', 'Backend', 'AI / ML', 'LLM'],
    primaryTech: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'LLM'],
    allTech: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Authentication', 'LLM APIs', 'Tailwind CSS', 'REST APIs', 'Protected Routes'],
    problem: 'Job seekers struggle to identify missing qualifications from varied job listings and lack actionable, AI-driven guidance to bridge technical skill gaps.',
    solution: 'Built a full-stack platform for AI-assisted job discovery, resume analysis, job-fit scoring, skill-gap analysis, career roadmaps and application tracking with JWT-authenticated REST APIs and AI-assisted skill matching.',
    architecture: {
      steps: [
        { label: 'React Client', sub: 'Interactive Dashboard UI', type: 'frontend' },
        { label: 'Express REST APIs', sub: 'Protected Routes & Filtering', type: 'backend' },
        { label: 'JWT Auth Guard', sub: 'Token Verification & RBAC', type: 'backend' },
        { label: 'MongoDB Collections', sub: 'Profiles, Jobs & Resumes', type: 'data' },
        { label: 'LLM Intelligence', sub: 'Skill-Gap & Fit Scoring Engine', type: 'ai' },
        { label: 'Career Roadmaps', sub: 'Milestone Tracking & Visuals', type: 'output' }
      ],
      summary: 'Full-stack platform integrating React, Node.js, Express, MongoDB with secure JWT authentication, protected routes, filtering, pagination, and an LLM engine for resume parsing and skill matching.'
    },
    features: [
      'Built a full-stack platform for AI-assisted job discovery, resume analysis, job-fit scoring, skill-gap analysis, career roadmaps and application tracking',
      'Implemented REST APIs with JWT authentication, protected routes, filtering, pagination and AI-assisted skill matching',
      'Dynamic candidate fit-scoring algorithm comparing profile skills with target job requirements',
      'Automated personalized learning roadmaps with step-by-step milestones to bridge identified competency gaps',
      'Interactive application tracker with status pipelines, search filters, and profile management'
    ],
    engineeringHighlights: [
      'Implemented RESTful endpoints with robust JWT authentication, role guards, parameter validation, and pagination.',
      'Integrated LLM inference pipelines to extract structured skills from unstructured resume text with deterministic outputs.',
      'Designed high-performance MongoDB schema indexing for fast job query filtering and skill matching.'
    ],
    githubUrl: 'https://github.com/upparavinod7/CareerOS-AI-fe',
    demoAvailable: true,
    featuredOrder: 2,
    badge: 'Tier S Flagship',
    liveUrl: 'https://career-os-ai-fe.vercel.app/login'
  },
  {
    id: '3d-brain-generation',
    title: '3D Brain MRI Reconstruction & Medical AI Platform',
    subtitle: 'Medical AI & Volumetric Cortical Meshing',
    tagline: 'Reconstructed 3D MRI from DICOM volumes using trilinear interpolation and residual 3D CNN refinement, with tissue segmentation and REST APIs.',
    category: 'flagship',
    tags: ['Medical AI', 'Computer Vision', 'PyTorch', '3D CNN', 'FastAPI', 'DICOM'],
    primaryTech: ['Python', 'PyTorch', '3D CNN', 'FastAPI', 'DICOM'],
    allTech: ['Python', 'PyTorch', '3D CNN', 'FastAPI', 'DICOM Processing', 'scikit-image', 'trimesh', 'Tissue Segmentation', 'Trilinear Interpolation', 'Docker'],
    problem: 'Standard 2D clinical MRI scans require extensive manual slice inspection; reconstructing accurate anatomical 3D brain meshes without non-brain tissue artifacts demands rigorous segmentation and resolution refinement.',
    solution: 'Reconstructed 3D MRI from DICOM volumes using trilinear interpolation and residual 3D CNN refinement, with tissue segmentation, evaluated results with PSNR, SSIM, MAE and MSE, and added 3D mesh generation, visualization, export and REST APIs.',
    architecture: {
      steps: [
        { label: 'Raw DICOM Data', sub: 'Clinical Volume Ingestion', type: 'data' },
        { label: 'Trilinear Resample', sub: 'Isotropic Volume Interpolation', type: 'data' },
        { label: 'Residual 3D CNN', sub: 'Volume Refinement & Segmentation', type: 'ai' },
        { label: 'Tissue Segments', sub: 'Cortical Masking', type: 'ai' },
        { label: 'Mesh Generation', sub: 'Marching Cubes & Taubin', type: 'backend' },
        { label: 'FastAPI Service', sub: 'Visualization & Export APIs', type: 'output' }
      ],
      summary: 'FastAPI medical imaging backend performing DICOM volume loading, trilinear interpolation, residual 3D CNN volume refinement, tissue segmentation, metric benchmarking, and 3D mesh export.'
    },
    features: [
      'Reconstructed 3D MRI from DICOM volumes using trilinear interpolation and residual 3D CNN refinement, with tissue segmentation',
      'Evaluated results with PSNR, SSIM, MAE and MSE; added 3D mesh generation, visualization, export and REST APIs',
      'True skull-stripped brain segmentation producing anatomical cortical surface meshes',
      'Interactive 2D orthogonal slice viewer (axial, sagittal, coronal) alongside 3D surface rendering',
      'FastAPI endpoints for asynchronous volume processing, model inference, and 3D mesh downloads'
    ],
    engineeringHighlights: [
      'Trained and deployed a residual 3D CNN architecture for volumetric medical scan super-resolution refinement.',
      'Evaluated reconstruction quality rigorously using clinical image benchmarks: PSNR, SSIM, MAE, and MSE.',
      'Built decoupled FastAPI microservice containerized with Docker for seamless medical AI pipeline execution.'
    ],
    githubUrl: 'https://github.com/upparavinod7/3d-Brain-Generation',
    demoAvailable: false,
    featuredOrder: 3,
    badge: 'Tier S Flagship'
  },
  {
    id: 'ai-podcast',
    title: 'AI Podcast Studio',
    subtitle: 'Local-First AI Recording Studio & Scripted Co-Host',
    tagline: 'Browser-based podcast studio with a scripted AI co-host, Ollama LLM cues, Piper neural voice synthesis, and automated FFmpeg multi-track mix.',
    category: 'flagship',
    tags: ['AI / ML', 'Full Stack', 'Audio Engineering', 'LLM', 'Local AI'],
    primaryTech: ['React', 'Node.js', 'Express', 'FFmpeg', 'Ollama', 'Piper TTS'],
    allTech: ['React', 'MediaRecorder', 'IndexedDB', 'Node.js 22', 'Express', 'FFmpeg', 'Ollama (qwen2.5:3b)', 'Piper TTS', 'WebM', 'WAV / MP3'],
    problem: 'Solo podcast hosts lack realistic conversational interaction, while cloud audio processing incurs latency, data privacy concerns, and heavy subscription fees.',
    solution: 'Engineered a local-first recording studio where the browser records the host in resilient IndexedDB chunks, local Ollama generates scripted co-host questions, Piper synthesizes neural speech, and FFmpeg mixes both tracks into synchronized WAV and MP3 master files.',
    architecture: {
      steps: [
        { label: 'Host Audio Capture', sub: 'MediaRecorder / IndexedDB', type: 'frontend' },
        { label: 'Ollama LLM Engine', sub: 'qwen2.5:3b Scripted Cues', type: 'ai' },
        { label: 'Piper TTS Service', sub: 'Neural Voice Audio Cues', type: 'ai' },
        { label: 'Timestamp Sync', sub: 'Relative Cue Offsets', type: 'backend' },
        { label: 'Express Audio Uploader', sub: 'Chunk Assembly', type: 'backend' },
        { label: 'FFmpeg Multi-Track', sub: 'WAV & MP3 Master Mix', type: 'output' }
      ],
      summary: 'Local-first architecture capturing audio in browser chunks, orchestrating offline Ollama prompts and Piper neural speech, and executing FFmpeg multi-track audio synchronization.'
    },
    features: [
      'Resilient chunked host recording with IndexedDB local caching preventing data loss on network drops',
      'Scripted AI co-host question generation powered by local offline Ollama (qwen2.5:3b) model',
      'Ultra-fast neural text-to-speech voice generation using Piper HTTP microservice',
      'Live dynamic cue triggers with precise timestamp alignment relative to host timeline',
      'Automated multi-track audio mastering and format encoding exporting studio-quality WAV and MP3'
    ],
    engineeringHighlights: [
      'Architected offline-first audio workflow combining local LLM inference with neural voice synthesis for zero API cost and zero cloud latency.',
      'Designed browser chunked recording pipeline using MediaRecorder API and IndexedDB to guarantee fault tolerance.',
      'Implemented robust FFmpeg audio filtergraphs to synchronize, level, and blend dual audio streams.'
    ],
    githubUrl: 'https://github.com/upparavinod7/AI_Podcast',
    demoAvailable: false,
    featuredOrder: 4,
    badge: 'Tier S Flagship'
  },
  {
    id: 'codelook',
    title: 'CodeLook',
    subtitle: 'Polyglot Code Execution Platform (codelook.in)',
    tagline: 'AI-powered polyglot online code editor and secure execution workspace in Docker-isolated runtime containers.',
    category: 'flagship',
    tags: ['Developer Tools', 'Docker', 'FastAPI', 'Full Stack', 'Polyglot'],
    primaryTech: ['React', 'Monaco Editor', 'FastAPI', 'Docker', 'Python'],
    allTech: ['React', 'Vite', 'Monaco Editor', 'FastAPI', 'Docker', 'Python 3', 'Java 17', 'C++ (GCC 12/13)', 'Node.js 20', 'REST APIs', 'Container Sandboxing'],
    problem: 'Executing untrusted, multi-language user code on a web platform introduces severe security risks, resource starvation, and environment consistency challenges.',
    solution: 'Built an online code editor and execution workspace using Monaco Editor and FastAPI, dispatching code into unprivileged, resource-limited Docker containers with strict timeouts and memory caps.',
    architecture: {
      steps: [
        { label: 'Monaco Editor', sub: 'VS Code-like Web IDE', type: 'frontend' },
        { label: 'FastAPI Gateway', sub: 'Validation & Payload Router', type: 'backend' },
        { label: 'Language Dispatch', sub: 'Python / Java / C++ / Node', type: 'backend' },
        { label: 'Docker Sandbox', sub: '128MB RAM / 5s Timeout', type: 'infra' },
        { label: 'Output Console', sub: 'stdout / stderr / timing', type: 'output' }
      ],
      summary: 'Frontend client pushes code to FastAPI backend, which executes inside ephemeral unprivileged Docker containers with zero network access and returns captured execution streams.'
    },
    features: [
      'Full Monaco code editor with syntax highlighting, auto-indentation, line numbers, and theme switching',
      'Polyglot execution engine supporting Python 3, Java 17, C++ (GCC 12/13), and JavaScript (Node.js 20)',
      'Hardened Docker sandbox execution with 5s execution timeout, 128MB memory cap, and disabled networking',
      'Detailed output console displaying stdout, stderr, compilation errors, and execution time badges',
      'Instant starter templates and Ctrl+Enter keyboard shortcut for rapid testing'
    ],
    engineeringHighlights: [
      'Configured unprivileged Docker container lifecycles to prevent host access and eliminate persistent attack surfaces.',
      'Designed asynchronous FastAPI execution handlers with sub-second container dispatch and stream capture.',
      'Implemented clean client-side state handling to display compilation vs runtime diagnostics clearly.'
    ],
    githubUrl: 'https://github.com/upparavinod7/codelook',
    demoAvailable: false,
    featuredOrder: 5,
    badge: 'Tier S Flagship'
  },
  {
    id: 'smart-music-player',
    title: 'Smart Music Player',
    subtitle: 'Emotion-Aware Music Recommendation System',
    tagline: 'Real-time facial emotion recognition using OpenCV and deep CNNs with dynamic mood-aligned playlist playback.',
    category: 'flagship',
    tags: ['Computer Vision', 'Deep Learning', 'Java', 'Python', 'OpenCV'],
    primaryTech: ['Java', 'Python', 'OpenCV', 'TensorFlow', 'CNN'],
    allTech: ['Java', 'Python', 'OpenCV', 'TensorFlow', 'Convolutional Neural Networks', 'Java Swing / JavaFX', 'Real-Time Webcam Inference', 'Audio Player Engine'],
    problem: 'Manual playlist selection causes decision fatigue, while traditional music recommenders fail to reflect a listener’s immediate emotional state.',
    solution: 'Developed an intelligent desktop application that captures real-time video via webcam, isolates facial landmarks with OpenCV, classifies emotion through a trained CNN, and curates matching playlists.',
    architecture: {
      steps: [
        { label: 'Webcam Stream', sub: 'Real-Time Frame Capture', type: 'frontend' },
        { label: 'OpenCV Face Detection', sub: 'Haar / Landmark Extraction', type: 'ai' },
        { label: 'CNN Emotion Model', sub: 'Deep Feature Inference', type: 'ai' },
        { label: 'Emotion Prediction', sub: 'Valence & Mood State', type: 'backend' },
        { label: 'Playlist Mapping', sub: 'Genre & Track Filtering', type: 'backend' },
        { label: 'Java Desktop Player', sub: 'Synchronized Playback', type: 'output' }
      ],
      summary: 'Webcam frames are acquired and normalized with OpenCV, evaluated by a deep CNN model for emotion prediction, and dispatched to a Java desktop media player.'
    },
    features: [
      'Live facial emotion recognition through webcam with real-time face detection in OpenCV',
      'Deep Convolutional Neural Network (CNN) classifying emotional expressions with high accuracy',
      'Dynamic mood-to-music mapping automatically queueing tracks tailored to detected emotional state',
      'Hybrid Java-Python architecture coupling Python CV inference with a responsive Java desktop GUI',
      'Integrated desktop media player with complete track controls and visual state indicators'
    ],
    engineeringHighlights: [
      'Optimized OpenCV video acquisition pipeline to maintain fluid 30 FPS inference without stuttering.',
      'Trained a lightweight CNN model balancing inference latency with classification accuracy.',
      'Engineered an inter-process communication bridge connecting Python inference with the Java application.'
    ],
    githubUrl: 'https://github.com/upparavinod7/Smart-Music-Player',
    demoAvailable: false,
    featuredOrder: 6,
    badge: 'Tier S Flagship'
  }
];

export const SELECTED_PROJECTS: Project[] = [
  {
    id: 'vehicle-mobile-price-prediction',
    title: 'Vehicle & Mobile Price Prediction',
    subtitle: 'Machine Learning Regression & Classification Platform',
    tagline: 'End-to-end ML prediction web application for vehicle valuation and mobile device price-tier classification deployed via Flask.',
    category: 'selected',
    tags: ['AI / ML', 'Python', 'Flask', 'Backend'],
    primaryTech: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
    allTech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'Random Forest Regressor', 'Classification Algorithms', 'Feature Engineering', 'EDA', 'REST APIs'],
    problem: 'Manual pricing of pre-owned vehicles and commercial mobile devices is inconsistent due to multi-variable depreciation factors and hardware specs.',
    solution: 'Constructed an end-to-end machine learning system that cleans structured datasets, engineers predictive features, trains regression & classification models, and serves real-time inferences through a Flask web application.',
    architecture: {
      steps: [
        { label: 'Structured Datasets', sub: 'Vehicle & Mobile Data', type: 'data' },
        { label: 'Preprocessing & EDA', sub: 'Encoding & Outlier Removal', type: 'data' },
        { label: 'Model Training', sub: 'Random Forest & Ensembles', type: 'ai' },
        { label: 'Evaluation', sub: 'RMSE, MAE, R², Accuracy', type: 'ai' },
        { label: 'Flask Server', sub: 'REST Prediction Endpoint', type: 'backend' },
        { label: 'Prediction Output', sub: 'Real-time Web Results', type: 'output' }
      ],
      summary: 'Complete machine learning lifecycle from data standardization and feature selection to model serialization and Flask web deployment.'
    },
    features: [
      'End-to-end regression models predicting vehicle resale market prices based on mileage, year, and fuel type',
      'Multi-class supervised classification categorizing mobile devices into commercial price brackets based on hardware specs',
      'Rigorous Exploratory Data Analysis (EDA) and feature engineering isolating top predictive attributes',
      'Interactive Flask web interface and REST API returning instantaneous valuation predictions'
    ],
    engineeringHighlights: [
      'Evaluated multiple regression and classification algorithms systematically using RMSE, MAE, and R² scores.',
      'Serialized trained Scikit-learn models using Pickle/Joblib for zero-latency web inference.',
      'Developed during Unified Mentor ML Internship with production-oriented coding standards.'
    ],
    githubUrl: 'https://github.com/upparavinod7/ML-Models',
    demoAvailable: false
  },
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    subtitle: 'Full-Stack Accommodation Platform',
    tagline: 'Comprehensive vacation rental web application with CRUD listings, reviews, and secure authentication.',
    category: 'selected',
    tags: ['Full Stack', 'Backend', 'MERN'],
    primaryTech: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    allTech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS / React', 'Bootstrap / Tailwind', 'Passport / Auth', 'REST APIs'],
    problem: 'Marketplace lodging platforms require relational listing-review data modeling, image asset storage, authorization guards, and dynamic search filters.',
    solution: 'Implemented a full-featured web app with CRUD listings, client/server validation, user reviews, interactive map integration, and role-based owner authorization.',
    architecture: {
      steps: [
        { label: 'Client UI', sub: 'Responsive Listing Pages', type: 'frontend' },
        { label: 'Express App', sub: 'REST Route Controllers', type: 'backend' },
        { label: 'Auth Middleware', sub: 'Session & Permission Check', type: 'backend' },
        { label: 'MongoDB / Cloud', sub: 'Listing Data & Assets', type: 'data' },
        { label: 'Rendered View', sub: 'Reviews & Geocoding', type: 'output' }
      ],
      summary: 'Full-stack MVC architecture utilizing Express router modules, MongoDB document collections, and protected CRUD mutations.'
    },
    features: [
      'Complete CRUD operations for travel destinations with photo uploads, descriptions, and pricing',
      'Interactive user review and star-rating system linked to specific accommodation listings',
      'Authentication and authorization ensuring only listing owners can edit or delete entries',
      'Filter and search by destination title, location, and price thresholds'
    ],
    engineeringHighlights: [
      'Implemented robust server-side error handling and schema validation using Joi and Mongoose schemas.',
      'Designed modular controller architecture separating routing, business logic, and database operations.'
    ],
    githubUrl: 'https://github.com/upparavinod7/Wanderlust',
    demoAvailable: false
  },
  {
    id: 'ml-models',
    title: 'ML Models Suite',
    subtitle: 'Supervised Learning & Data Preprocessing Library',
    tagline: 'Hands-on implementations of core machine learning algorithms, data standardization, and evaluation pipelines.',
    category: 'selected',
    tags: ['AI / ML', 'Python', 'Jupyter'],
    primaryTech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    allTech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook', 'Data Standardization', 'Label Encoding'],
    problem: 'Understanding algorithmic behavior and data preprocessing nuances requires systematic experimentation across varied dataset distributions.',
    solution: 'Created a structured suite of Jupyter notebooks and Python modules implementing data cleaning, missing value handling, label encoding, and model evaluation.',
    architecture: {
      steps: [
        { label: 'Raw CSV Data', sub: 'Structured Datasets', type: 'data' },
        { label: 'Standardization', sub: 'Scaling & Encoding', type: 'data' },
        { label: 'Model Training', sub: 'Linear, Trees, Ensembles', type: 'ai' },
        { label: 'Evaluation Metrics', sub: 'Cross-Validation & Plots', type: 'output' }
      ],
      summary: 'Data preprocessing, feature engineering, and model benchmarking across standard supervised machine learning datasets.'
    },
    features: [
      'In-depth reference notebooks covering data standardization, label encoding, and missing value imputation',
      'Implementations of Linear Regression, Logistic Regression, Decision Trees, Random Forest, and SVM',
      'Comprehensive visualizations with Matplotlib and Seaborn including correlation heatmaps and residual plots',
      'Hands-on experiments validating bias-variance tradeoffs and cross-validation performance'
    ],
    engineeringHighlights: [
      'Standardized clean notebook pipelines for data preprocessing and algorithmic benchmarking.',
      'Documented systematic comparisons of model performance metrics across varying feature subsets.'
    ],
    githubUrl: 'https://github.com/upparavinod7/ML-Models',
    demoAvailable: false
  }
];

export const ML_EXPERIMENTS: Project[] = [
  {
    id: 'ai-engineer',
    title: 'AI Engineer Curriculum',
    subtitle: 'Open-Source AI Engineering Repository',
    tagline: 'Curated roadmap, hands-on implementations, and project phases covering modern AI engineering, agentic workflows, and LLMs.',
    category: 'experiment',
    tags: ['AI / ML', 'Python', 'LLMs', 'Open Source'],
    primaryTech: ['Python', 'LLMs', 'AI Agents', 'Workflows'],
    allTech: ['Python', 'LLMs', 'Prompt Engineering', 'LangChain', 'Agent Architectures', 'Git / GitHub'],
    problem: 'Navigating the rapidly shifting landscape of modern AI engineering requires structured, practical hands-on curriculum beyond theory.',
    solution: 'Constructed an open-source educational repository documenting learning roadmaps, agentic workflows, and production practices for aspiring AI engineers.',
    architecture: {
      steps: [
        { label: 'Foundations', sub: 'Python & ML Essentials', type: 'data' },
        { label: 'Deep Learning', sub: 'Neural Networks & PyTorch', type: 'ai' },
        { label: 'LLMs & Agents', sub: 'Prompting & Tool Calling', type: 'ai' },
        { label: 'Deployment', sub: 'APIs & Production Workflows', type: 'output' }
      ],
      summary: 'Curated technical reference for applied AI engineering, LLM integration, and production systems.'
    },
    features: [
      'Structured learning phases covering Python ML fundamentals through advanced agentic architectures',
      'Code templates and exercises for prompt engineering and model fine-tuning',
      'Community open-source standards with comprehensive contributor documentation'
    ],
    engineeringHighlights: ['Organized modular learning modules and structured documentation for developer community guidance.'],
    githubUrl: 'https://github.com/upparavinod7/ai_engineer',
    demoAvailable: false
  }
];

export const MORE_PROJECTS: Project[] = [
  {
    id: 'movie-finder',
    title: 'Movie Finder',
    subtitle: 'Dynamic Film Discovery & Details Web App',
    tagline: 'Interactive movie search and discovery interface consuming public cinematic REST APIs.',
    category: 'other',
    tags: ['Frontend', 'JavaScript', 'REST API'],
    primaryTech: ['React', 'JavaScript', 'REST APIs', 'CSS3'],
    allTech: ['React', 'JavaScript', 'REST APIs', 'OMDb / TMDB API', 'Debounced Search', 'CSS Modules'],
    problem: 'Users need instant search feedback without hitting API rate limits or suffering layout shifts when querying large movie databases.',
    solution: 'Created a responsive film explorer featuring debounced search input, detailed cast and rating modals, and responsive poster grids.',
    architecture: {
      steps: [
        { label: 'Search Input', sub: 'Debounced Query Hook', type: 'frontend' },
        { label: 'API Gateway', sub: 'Movie Database REST API', type: 'backend' },
        { label: 'State Reducer', sub: 'Cache & Result Sorting', type: 'frontend' },
        { label: 'Card Grid', sub: 'Poster, Cast & Ratings View', type: 'output' }
      ],
      summary: 'Debounced React client interacting with movie database REST APIs with graceful error and placeholder handling.'
    },
    features: [
      'Instant debounced movie title search with live async fetching',
      'Detailed modal showing plot summary, director, cast, release year, and IMDb ratings',
      'Bookmark and favorite movie saving with local state persistence',
      'Responsive multi-device layout for mobile and desktop screens'
    ],
    engineeringHighlights: ['Implemented custom debouncing hooks to reduce unnecessary network payload traffic while typing queries.'],
    githubUrl: 'https://github.com/upparavinod7/movie-finder',
    demoAvailable: false
  },
  {
    id: 'spotify-clone',
    title: 'Spotify Web Clone',
    subtitle: 'Interactive Music Streaming UI & Player Engine',
    tagline: 'Responsive audio streaming interface replicating modern music application playback controls.',
    category: 'other',
    tags: ['Frontend', 'JavaScript', 'Audio Engine'],
    primaryTech: ['JavaScript', 'HTML5', 'CSS3', 'Web Audio API'],
    allTech: ['JavaScript', 'HTML5 Audio API', 'CSS3', 'Responsive Design', 'Playlist Management'],
    problem: 'Replicating seamless HTML5 audio controls, track time scrubbing, volume synchronization, and dynamic playlist states requires tight DOM manipulation.',
    solution: 'Engineered a clean JavaScript music player with track playlist queues, custom seek bars, volume controls, and modern dark-mode aesthetics.',
    architecture: {
      steps: [
        { label: 'Playlist UI', sub: 'Track List & Album Art', type: 'frontend' },
        { label: 'Audio Engine', sub: 'HTML5 Audio Element API', type: 'frontend' },
        { label: 'Time Sync', sub: 'Seek bar & Duration Events', type: 'frontend' },
        { label: 'Playback', sub: 'Active Audio Streaming', type: 'output' }
      ],
      summary: 'HTML5 audio event handling paired with responsive CSS layout for continuous track playback.'
    },
    features: [
      'Interactive audio playback controls: Play, Pause, Next, Previous, Repeat, and Shuffle',
      'Real-time seek bar progress tracking with timestamp display and scrub interactivity',
      'Dynamic volume controller with mute toggle and volume persistence',
      'Responsive sidebar playlist navigation matching industry music platform ergonomics'
    ],
    engineeringHighlights: ['Managed timeupdate and ended event listeners to smoothly auto-advance queued audio tracks.'],
    githubUrl: 'https://github.com/upparavinod7/Spotify-Clone',
    demoAvailable: false
  },
  {
    id: 'harry-potter-guide',
    title: 'Harry Potter Wizarding Guide',
    subtitle: 'Character & Spell Universe Explorer',
    tagline: 'Interactive wizarding world directory with real-time house filtering, wand details, and spell search.',
    category: 'other',
    tags: ['Frontend', 'JavaScript', 'REST API'],
    primaryTech: ['JavaScript', 'HTML5', 'CSS3', 'REST API'],
    allTech: ['JavaScript', 'REST API', 'CSS Grid', 'DOM Manipulation', 'Filter System'],
    problem: 'Presenting dense multi-attribute lore data across hundreds of characters and spells in an intuitive, engaging interface.',
    solution: 'Built an interactive single-page directory connecting to the Harry Potter API with instant house sorting (Gryffindor, Slytherin, etc.), spell searches, and patronus lookups.',
    architecture: {
      steps: [
        { label: 'Character API', sub: 'Async JSON Fetching', type: 'data' },
        { label: 'Filter Pipeline', sub: 'House & Role Predicates', type: 'frontend' },
        { label: 'DOM Renderer', sub: 'Animated Card Grid', type: 'frontend' },
        { label: 'Character Modal', sub: 'Wand, Patronus & Lore', type: 'output' }
      ],
      summary: 'Asynchronous API consumption with multi-attribute filtering and dynamic DOM rendering.'
    },
    features: [
      'Multi-filter system sorting characters by Hogwarts house, ancestry, and student/staff roles',
      'Real-time search bar for instant character name and spell query matching',
      'Detailed card modals revealing wand core, wood, length, and patronus information',
      'Custom theme accents reflecting the distinct colors of all four Hogwarts houses'
    ],
    engineeringHighlights: ['Optimized DOM element rendering through modular template functions and array predicate filtering.'],
    githubUrl: 'https://github.com/upparavinod7/Harry-Potter-Guide',
    demoAvailable: false
  }
];

export const ALL_PROJECTS: Project[] = [
  ...FLAGSHIP_PROJECTS,
  ...SELECTED_PROJECTS,
  ...ML_EXPERIMENTS,
  ...MORE_PROJECTS
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'Azentra Global',
    role: 'AI & ML Intern / Backend Developer',
    period: 'Sep 2026 – Present',
    location: 'Nagercoil, India',
    type: 'AI / ML & Backend Development',
    description: 'Building Node.js and Express.js REST APIs for the Smart Campus Management System with JWT authentication and integrating a Python/FastAPI AI service.',
    highlights: [
      'Build Node.js and Express.js REST APIs for the Smart Campus Management System (student, faculty, department and academic management) with JWT authentication.',
      'Design MySQL and MongoDB schemas using mysql2, test and debug APIs, and integrate a Python/FastAPI AI service.'
    ],
    technologies: ['Node.js', 'Express.js', 'MySQL', 'mysql2', 'MongoDB', 'JWT', 'Python', 'FastAPI', 'REST APIs'],
    badge: 'Current Role'
  },
  {
    company: 'Pan Tech E-Learning',
    role: 'Machine Learning Intern',
    period: 'Jul 2026 – Sep 2026',
    location: 'Remote',
    type: 'Machine Learning',
    description: 'Applied Python data preprocessing, feature engineering, and model evaluation across machine learning algorithms.',
    highlights: [
      'Applied Python data preprocessing and feature engineering, then trained, evaluated and compared Decision Tree, Random Forest and Linear Regression models.'
    ],
    technologies: ['Python', 'Machine Learning', 'Feature Engineering', 'Decision Tree', 'Random Forest', 'Linear Regression', 'Scikit-learn', 'Pandas'],
    badge: 'Internship'
  },
  {
    company: 'Hyperready Technology',
    role: 'Junior Developer',
    period: 'Jan 2026 – Apr 2026',
    location: 'Coimbatore, India',
    type: 'Full Stack Web Development',
    description: 'Developed responsive interfaces with React, JavaScript and Tailwind CSS and built Node.js REST APIs backed by SQL databases.',
    highlights: [
      'Developed responsive interfaces with React, JavaScript and Tailwind CSS and built Node.js REST APIs backed by SQL databases.',
      'Implemented end-to-end features integrating frontend and backend and debugged application issues.'
    ],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'SQL'],
    badge: 'Experience'
  },
  {
    company: 'Unified Mentor',
    role: 'Machine Learning Intern',
    period: 'Aug 2025 – Sep 2025',
    location: 'Remote',
    type: 'Machine Learning',
    description: 'Built regression and classification ML models and deployed interactive web prediction applications.',
    highlights: [
      'Built vehicle and mobile price prediction models using regression algorithms and Random Forest, with data preprocessing and model evaluation.',
      'Developed a Flask application serving real-time predictions from the trained models.'
    ],
    technologies: ['Python', 'Machine Learning', 'Regression', 'Random Forest', 'Flask', 'Data Preprocessing', 'Scikit-learn', 'Pandas'],
    badge: 'Internship'
  }
];

export const MINIMAL_SKILLS = [
  {
    category: 'Programming',
    skills: ['Python', 'Java', 'C++', 'JavaScript', 'SQL']
  },
  {
    category: 'AI & ML',
    skills: ['Machine Learning', 'Deep Learning', 'Supervised Learning', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV']
  },
  {
    category: 'Generative AI',
    skills: ['LLM Applications', 'LLM API Integration', 'AI Assistants', 'Prompt Engineering']
  },
  {
    category: 'Backend',
    skills: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'JWT']
  },
  {
    category: 'Databases',
    skills: ['MySQL', 'mysql2', 'MongoDB', 'PostgreSQL', 'SQL Server']
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Linux']
  }
];

export const OTHER_PROJECTS_LIST = [
  {
    id: 'smart-campus-management',
    name: 'Smart Campus Management System',
    description: 'Node.js & Express REST APIs with MySQL (mysql2) & MongoDB, JWT authentication, fingerprint attendance, and Python/FastAPI AI integration.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'mysql2', 'MongoDB', 'JWT', 'Python', 'FastAPI'],
    category: 'Full Stack',
    github: 'https://github.com/upparavinod7/smart_campus_backend'
  },
  {
    id: 'careeros-ai',
    name: 'CareerOS AI',
    description: 'Full-stack platform for AI-assisted job discovery, resume analysis, job-fit scoring, skill-gap analysis, and career roadmaps.',
    tech: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'LLM'],
    category: 'AI / ML',
    github: 'https://github.com/upparavinod7/CareerOS-AI-fe'
  },
  {
    id: '3d-brain-generation',
    name: '3D Brain MRI Reconstruction & Medical AI Platform',
    description: 'Reconstructed 3D MRI from DICOM volumes using trilinear interpolation and residual 3D CNN refinement with tissue segmentation.',
    tech: ['Python', 'PyTorch', '3D CNN', 'FastAPI', 'DICOM'],
    category: 'AI / ML',
    github: 'https://github.com/upparavinod7/3d-Brain-Generation'
  },
  {
    id: 'vehicle-mobile-price-prediction',
    name: 'Vehicle & Mobile Price Prediction',
    description: 'Vehicle resale and mobile price prediction models using regression and Random Forest, deployed via Flask REST APIs.',
    tech: ['Python', 'Scikit-learn', 'Flask', 'Pandas', 'NumPy'],
    category: 'AI / ML',
    github: 'https://github.com/upparavinod7/ML-Models'
  },
  {
    id: 'ai-podcast',
    name: 'AI Podcast Studio',
    description: 'Local-first browser recording studio with scripted Ollama LLM co-host cues and neural Piper TTS voice synthesis.',
    tech: ['React', 'Node.js', 'Express', 'FFmpeg', 'Ollama', 'Piper TTS'],
    category: 'AI / ML',
    github: 'https://github.com/upparavinod7/AI_Podcast'
  },
  {
    id: 'codelook',
    name: 'CodeLook',
    description: 'Polyglot code execution platform running in secure Docker-isolated runtime containers.',
    tech: ['React', 'FastAPI', 'Docker', 'Python', 'Node.js'],
    category: 'Full Stack',
    github: 'https://github.com/upparavinod7/codelook'
  },
  {
    id: 'smart-music-player',
    name: 'Smart Music Player',
    description: 'Real-time webcam facial emotion recognition using OpenCV and deep CNNs with dynamic playlist curation.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'CNN', 'Java'],
    category: 'Computer Vision',
    github: 'https://github.com/upparavinod7/Smart-Music-Player'
  },
  {
    id: 'wanderlust',
    name: 'Wanderlust',
    description: 'Full-stack accommodation booking platform with user authentication, listings, and review management.',
    tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Bootstrap'],
    category: 'Full Stack',
    github: 'https://github.com/upparavinod7/Wanderlust'
  },
  {
    id: 'ml-models',
    name: 'ML Models & Reference Suite',
    description: 'Collection of supervised machine learning algorithms, data standardization pipelines, and reference notebooks.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter'],
    category: 'AI / ML',
    github: 'https://github.com/upparavinod7/ML-Models'
  },
  {
    id: 'movie-finder',
    name: 'Movie Finder',
    description: 'Debounced film search and exploration interface consuming public cinema REST APIs.',
    tech: ['React', 'JavaScript', 'REST APIs', 'CSS3'],
    category: 'Full Stack',
    github: 'https://github.com/upparavinod7/movie-finder'
  },
  {
    id: 'spotify-clone',
    name: 'Spotify Clone',
    description: 'Web audio streaming interface replicating playback controls, scrubbing, and playlist queues.',
    tech: ['JavaScript', 'HTML5 Audio API', 'CSS3'],
    category: 'Full Stack',
    github: 'https://github.com/upparavinod7/Spotify-Clone'
  },
  {
    id: 'harry-potter-guide',
    name: 'Harry Potter Guide',
    description: 'Interactive wizarding world directory with real-time house filtering and spell searches.',
    tech: ['JavaScript', 'REST APIs', 'CSS3'],
    category: 'Full Stack',
    github: 'https://github.com/upparavinod7/Harry-Potter-Guide'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Programming',
    iconName: 'Code',
    description: 'Core programming languages across systems, backend, frontend, and data engineering.',
    skills: [
      { name: 'Python', level: 'Advanced', context: 'Core language for ML, scripting, and backend microservices' },
      { name: 'Java', level: 'Proficient', context: 'OOP principles, data structures, and algorithmic logic' },
      { name: 'C++', level: 'Proficient', context: 'Algorithms, memory concepts, and competitive programming' },
      { name: 'JavaScript', level: 'Advanced', context: 'Full-stack web applications & modern ES6+ development' },
      { name: 'SQL', level: 'Advanced', context: 'Relational database schema modeling and complex queries' }
    ]
  },
  {
    name: 'AI & ML',
    iconName: 'Brain',
    description: 'Supervised learning, deep neural networks, computer vision, and predictive modeling.',
    skills: [
      { name: 'Machine Learning', level: 'Advanced', context: 'Decision Trees, Random Forest, Linear Regression, Clustering' },
      { name: 'Deep Learning', level: 'Proficient', context: 'CNNs, 3D CNNs, neural volume reconstruction, PyTorch' },
      { name: 'Supervised Learning', level: 'Advanced', context: 'Regression, classification, feature engineering, and model evaluation' },
      { name: 'PyTorch & TensorFlow', level: 'Proficient', context: 'Neural network training, volumetric refinement, and deep learning' },
      { name: 'Scikit-learn', level: 'Advanced', context: 'Data preprocessing, model training, benchmarking, and metrics' },
      { name: 'OpenCV', level: 'Proficient', context: 'Face detection, real-time video frames, image processing' }
    ]
  },
  {
    name: 'Generative AI',
    iconName: 'BrainCircuit',
    description: 'LLM applications, API integrations, intelligent assistants, and prompt engineering.',
    skills: [
      { name: 'LLM Applications', level: 'Advanced', context: 'End-to-end AI career systems and intelligent tools' },
      { name: 'LLM API Integration', level: 'Advanced', context: 'Structured prompt orchestration, OpenAI APIs, and local models' },
      { name: 'AI Assistants', level: 'Proficient', context: 'Interactive AI co-hosts and intelligent career guidance' },
      { name: 'Prompt Engineering', level: 'Advanced', context: 'Deterministic JSON extraction and system prompt design' }
    ]
  },
  {
    name: 'Backend',
    iconName: 'Server',
    description: 'Scalable server-side architectures, RESTful API design, microservices, and security.',
    skills: [
      { name: 'FastAPI', level: 'Advanced', context: 'High-performance Python API microservices and AI endpoints' },
      { name: 'Flask', level: 'Proficient', context: 'Real-time machine learning prediction web servers' },
      { name: 'Node.js', level: 'Advanced', context: 'Server-side runtime, async workflows, and backend services' },
      { name: 'Express.js', level: 'Advanced', context: 'RESTful API routing, middleware architecture, and controller design' },
      { name: 'REST APIs', level: 'Advanced', context: 'Clean endpoint structure, status codes, filtering, and pagination' },
      { name: 'JWT', level: 'Advanced', context: 'Token authentication, protected routes, and role-based access' }
    ]
  },
  {
    name: 'Databases',
    iconName: 'Database',
    description: 'Relational and document data modeling, schema design, and query optimization.',
    skills: [
      { name: 'MySQL & mysql2', level: 'Advanced', context: 'Relational data modeling, foreign keys, and mysql2 connection pool queries' },
      { name: 'MongoDB', level: 'Advanced', context: 'NoSQL document collections, aggregation, and event logging' },
      { name: 'PostgreSQL', level: 'Proficient', context: 'Relational schema design and optimized query execution' },
      { name: 'SQL Server', level: 'Proficient', context: 'Enterprise relational database querying and storage' }
    ]
  },
  {
    name: 'Tools',
    iconName: 'Wrench',
    description: 'Developer tooling, version control, API testing, and runtime environments.',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', context: 'Version control, repository management, and collaboration' },
      { name: 'Postman', level: 'Advanced', context: 'API endpoint testing, debugging, and automation' },
      { name: 'Linux', level: 'Proficient', context: 'Server environments, CLI workflows, and shell scripting' }
    ]
  }
];

export const EDUCATION_DATA: Education = {
  institution: 'Joy University',
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
  period: '2023 – 2027',
  cgpa: '9.41 / 10',
  highlights: [
    'Outstanding academic record with an overall CGPA of 9.45 / 10 at Joy University.',
    'Specialized in Artificial Intelligence, Machine Learning models, and Backend Systems.',
    'Hands-on expertise across Python, FastAPI, Node.js, REST APIs, and database engineering.'
  ],
  coursework: [
    'Data Structures & Algorithms (DSA)',
    'Database Management Systems (DBMS)',
    'Object-Oriented Programming (OOP)',
    'Machine Learning & Pattern Recognition',
    'Deep Learning & Computer Vision',
    'Web Technologies & Backend Architectures'
  ]
};

export const LEADERSHIP_DATA: Leadership = {
  title: 'Vice Chairperson',
  organization: 'ACM Student Chapter – Joy University',
  period: 'Apr 2025 – May 2026',
  description: 'Organized hackathons, ideathons and technical events with student teams and faculty to promote technical learning.',
  highlights: [
    'Organized hackathons, ideathons and technical events with student teams and faculty to promote technical learning.',
    'Managed participant coordination, registrations, event logistics, and on-ground execution for technical programs.',
    'Promoted technical collaboration and led student engagement across computing activities.'
  ]
};

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    date: 'Verified Certificate',
    skillsLearned: ['Cloud Architecture', 'AWS Services', 'Scalable System Design', 'High Availability'],
    description: 'Practical architectural design simulation covering cloud infrastructure selection, VPC configuration, and scalable multi-tier architectures.'
  },
  {
    title: 'Technology Job Simulation',
    issuer: 'Forage',
    date: 'Verified Certificate',
    skillsLearned: ['Software Development', 'Technical Analysis', 'Client Problem Solving', 'Code Quality'],
    description: 'Hands-on technology consulting simulation evaluating enterprise software architectures and engineering solutions.'
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'Verified Certificate',
    skillsLearned: ['Data Analytics', 'Statistical Analysis', 'Business Intelligence', 'Data Storytelling'],
    description: 'Enterprise data analytics simulation performing forensic dataset examination, trend modeling, and insight generation.'
  }
];

export const GROWTH_JOURNEY = [
  { step: '01', era: 'Programming & Databases', focus: 'Python, Java, C++, JavaScript, SQL, MySQL, MongoDB, PostgreSQL', detail: 'Built strong foundations in data structures, relational schemas, document databases, and algorithms.' },
  { step: '02', era: 'Backend & APIs', focus: 'FastAPI, Node.js, Express.js, REST APIs, JWT, mysql2', detail: 'Architected secure authentication, modular API routers, and microservice communication.' },
  { step: '03', era: 'Machine Learning', focus: 'Supervised Learning, Decision Tree, Random Forest, Scikit-learn, Pandas', detail: 'Engineered predictive models, preprocessing pipelines, and evaluated models on real-world datasets.' },
  { step: '04', era: 'Deep Learning & CV', focus: 'PyTorch, TensorFlow, 3D CNNs, OpenCV, DICOM volumes', detail: 'Built residual 3D CNN volumetric MRI refinement pipelines and computer vision applications.' },
  { step: '05', era: 'Generative AI & LLMs', focus: 'LLM Applications, LLM API Integration, AI Assistants, Prompt Engineering', detail: 'Built full-stack platforms like CareerOS AI and local-first AI studios integrating LLMs.' },
  { step: '06', era: 'AI/ML & Backend Systems', focus: 'Smart Campus Management, Medical AI, and Production Software', detail: 'Designing complete software solutions combining AI models with robust, secure backend architectures.' }
];
