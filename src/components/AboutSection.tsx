import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 border-b border-zinc-800/60">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Section Heading */}
          <div className="md:col-span-4">
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100"
            >
              About Me
            </h2>
            <p className="text-sm text-zinc-500 mt-2 font-mono">
              Engineering profile &amp; technical focus
            </p>
          </div>

          {/* Narrative Content */}
          <div className="md:col-span-8 space-y-5 text-zinc-400 text-base leading-relaxed font-normal">
            <p>
              I am a Computer Science undergraduate specializing in <strong className="text-zinc-200 font-medium">Artificial Intelligence &amp; Machine Learning</strong> at Joy University (CGPA 9.45/10). My focus is on building AI-powered applications and robust backend systems with Python, FastAPI, Node.js, and REST APIs.
            </p>

            <p>
              On the backend and system side, I engineer secure RESTful APIs with <strong className="text-zinc-200 font-medium">FastAPI, Node.js, Express.js, and JWT authentication</strong>, designing relational and document schemas across <strong className="text-zinc-200 font-medium">MySQL, MongoDB, PostgreSQL, SQL Server</strong>.
            </p>

            <p>
              On the AI/ML side, I have hands-on experience developing machine learning and deep learning models, LLM-based systems, and computer vision pipelines using <strong className="text-zinc-200 font-medium">PyTorch, TensorFlow, Scikit-learn, and OpenCV</strong>. My key projects include enterprise campus management platforms (Smart Campus Management System), full-stack career intelligence platforms (CareerOS AI), and volumetric medical imaging systems (3D Brain MRI Reconstruction).
            </p>

            <p>
              I prioritize clean architectures, maintainable codebases, and production-oriented software that solves real-world challenges.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
