export const downloadResumeText = () => {
  const resumeText = `================================================================================
UPPARA VINOD
+91 7680841759 | upparavinod7@gmail.com | LinkedIn | GitHub | LeetCode | Portfolio
================================================================================

PROFESSIONAL SUMMARY
--------------------------------------------------------------------------------
B.Tech Computer Science student (AI & ML) building AI-powered applications and backend systems with Python, FastAPI, Node.js and REST APIs. Hands-on experience with machine learning and deep learning models, LLM-based applications, relational and document databases, and full-stack integration.

TECHNICAL SKILLS
--------------------------------------------------------------------------------
Programming:   Python, Java, C++, JavaScript, SQL
AI & ML:       Machine Learning, Deep Learning, Supervised Learning, PyTorch, TensorFlow, Scikit-learn, OpenCV
Generative AI: LLM Applications, LLM API Integration, AI Assistants, Prompt Engineering
Backend:       FastAPI, Flask, Node.js, Express.js, REST APIs, JWT
Databases:     MySQL, MongoDB, PostgreSQL, SQL Server
Tools:         Git, GitHub, Postman, Linux

PROFESSIONAL EXPERIENCE
--------------------------------------------------------------------------------
Azentra Global | AI & ML Intern / Backend Developer
Nagercoil, India | Sep 2026 – Present
• Build Node.js and Express.js REST APIs for the Smart Campus Management System (student, faculty, department and academic management) with JWT authentication.
• Design MySQL and MongoDB schemas using mysql2, test and debug APIs, and integrate a Python/FastAPI AI service.

Pan Tech E-Learning | Machine Learning Intern
Remote | Jul 2026 – Sep 2026
• Applied Python data preprocessing and feature engineering, then trained, evaluated and compared Decision Tree, Random Forest and Linear Regression models.

Hyperready Technology | Junior Developer
Coimbatore, India | Jan 2026 – Apr 2026
• Developed responsive interfaces with React, JavaScript and Tailwind CSS and built Node.js REST APIs backed by SQL databases.
• Implemented end-to-end features integrating frontend and backend and debugged application issues.

Unified Mentor | Machine Learning Intern
Remote | Aug 2025 – Sep 2025
• Built vehicle and mobile price prediction models using regression algorithms and Random Forest, with data preprocessing and model evaluation.
• Developed a Flask application serving real-time predictions from the trained models.

PROJECTS
--------------------------------------------------------------------------------
Smart Campus Management System
Technologies: Node.js, Express.js, MySQL, mysql2, MongoDB, JWT, Python, FastAPI
• Built REST APIs with JWT authentication for student, faculty, department, classroom and attendance management on a MySQL schema, with MongoDB for secondary document and event data.
• Designed the fingerprint-based attendance integration architecture and connected a Python/FastAPI AI service.

CareerOS AI – Intelligent Career Operating System
Technologies: React, JavaScript, Node.js, Express.js, MongoDB, LLM
• Built a full-stack platform for AI-assisted job discovery, resume analysis, job-fit scoring, skill-gap analysis, career roadmaps and application tracking.
• Implemented REST APIs with JWT authentication, protected routes, filtering, pagination and AI-assisted skill matching.

3D Brain MRI Reconstruction & Medical AI Platform
Technologies: Python, PyTorch, 3D CNN, FastAPI, DICOM
• Reconstructed 3D MRI from DICOM volumes using trilinear interpolation and residual 3D CNN refinement, with tissue segmentation.
• Evaluated results with PSNR, SSIM, MAE and MSE; added 3D mesh generation, visualization, export and REST APIs.

EDUCATION
--------------------------------------------------------------------------------
Joy University | B.Tech, Computer Science Engineering (AI & ML) | CGPA: 9.45/10 | 2023 – 2027

LEADERSHIP
--------------------------------------------------------------------------------
Vice Chairperson, ACM Student Chapter – Joy University | Apr 2025 – May 2026
• Organized hackathons, ideathons and technical events with student teams and faculty to promote technical learning.
================================================================================`;

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Uppara_Vinod_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const downloadResumePdf = () => {
  const basePath = import.meta.env.BASE_URL || '/';
  const resumeUrl = `${basePath.endsWith('/') ? basePath : basePath + '/'}Uppara_Vinod_Resume.pdf`;

  fetch(resumeUrl)
    .then((res) => {
      if (!res.ok) throw new Error('Network error fetching resume PDF');
      return res.blob();
    })
    .then((blob) => {
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Uppara_Vinod_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 100);
    })
    .catch(() => {
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = 'Uppara_Vinod_Resume.pdf';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
};

export const downloadResume = downloadResumePdf;

