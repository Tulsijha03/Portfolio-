import React from "react";
import "./Portfolio.css";

const Portfolio = () => {
  return (
    <div className="page">
      <div className="shell">
        <header>
          <div className="logo-block">
            <div className="avatar-circle">T</div>
            <div>
              <div className="logo-text-main">Tulsi Jha</div>
              <div className="logo-text-sub">
                Final-year B.Tech IT · Cloud · MERN · Web
              </div>
            </div>
          </div>
          <nav>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#certifications">Certifications</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact" className="primary-link">
              Contact
            </a>
          </nav>
        </header>

        {/* HERO */}
        <section className="hero" id="top">
          <div>
            <div className="hero-kicker">Portfolio · 2026 Batch</div>
            <h1 className="hero-title">
              Hi, I’m Tulsi — building scalable, user-centric tech solutions.
            </h1>
            <p className="hero-subtitle">
              Final-year B.Tech IT student specializing in Cloud Computing,
              Full-Stack Development, and Web Technologies. Skilled in AWS and
              the MERN stack with hands-on experience through internships and
              projects. Passionate about building scalable, user-centric
              solutions for innovative tech teams.
            </p>

            <div className="hero-tags">
              <span className="chip chip-pill">
                <span className="chip-dot" />
                Cloud &amp; AWS
              </span>
              <span className="chip">MERN Stack Development</span>
              <span className="chip">API &amp; Backend Integration</span>
              <span className="chip">AI / ML &amp; Data</span>
            </div>

            <div className="hero-ctas">
              <a href="#contact" className="btn btn-primary">
                <span className="btn-icon">✉️</span>
                Get in Touch
              </a>
              <a href="tel:+918148308352" className="btn btn-ghost">
                <span className="btn-icon">📞</span>
                Call Me
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <div className="hero-card-label">Quick Snapshot</div>
              <div className="hero-stat-row">
                <div className="hero-stat-number">4</div>
                <div className="hero-stat-caption">
                  Internships across fintech, IT, AI/ML &amp; cloud
                </div>
              </div>
              <div className="hero-stat-row mt-4">
                <div className="hero-stat-number">8.54</div>
                <div className="hero-stat-caption">
                  Current GPA in B.Tech Information Technology
                </div>
              </div>
              <div className="hero-pill">
                <span className="hero-pill-dot" />
                10+ Certifications in AWS, Cisco &amp; Web Development
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education">
          <div className="section-title">
            Education &amp; Academic Excellence
          </div>
          <div className="section-grid-2">
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">
                    B.Tech Information Technology
                  </div>
                  <div className="card-subtitle">
                    Jeppiaar Engineering College, Chennai
                  </div>
                </div>
                <div className="card-badge">2022 – Present</div>
              </div>
              <div className="card-meta">GPA: 8.54</div>
              <div className="card-body mt-4">
                Strong foundation in Cloud Computing, Web Technologies, Data
                Structures &amp; Algorithms, and Software Engineering.
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">Higher Secondary</div>
                  <div className="card-subtitle">
                    Dr. Radhakrishnan Matriculation Higher Secondary School
                  </div>
                </div>
                <div className="card-badge">June 2020 – May 2022</div>
              </div>
              <div className="card-meta">XII Score: 90%</div>
              <div className="card-body mt-4">
                Completed Higher Secondary with strong academic performance in
                Computer Science and Mathematics.
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="section-title">Technical Skills Arsenal</div>

          <div className="skills-columns">
            <div>
              <div className="skill-block-title">Programming Languages</div>
              <div className="skill-list">
                C, C++, Python, JavaScript with proficiency in Data
                Structures, Algorithms, and Object-Oriented Programming.
              </div>
            </div>
            <div>
              <div className="skill-block-title">
                Frameworks &amp; Libraries
              </div>
              <div className="skill-list">
                React.js, Node.js, Express.js, Django, scikit-learn, Next.js
                for building modern applications.
              </div>
            </div>
          </div>

          <div className="skills-columns mt-8">
            <div>
              <div className="skill-block-title">Databases &amp; Tools</div>
              <div className="skill-list">
                MongoDB, MySQL, GitHub, VS Code, Jupyter Notebook, Canva for
                development and design.
              </div>
            </div>
            <div>
              <div className="skill-block-title">Web Technologies</div>
              <div className="skill-list">
                HTML5, CSS3, RESTful APIs, JSON for creating responsive and
                dynamic web experiences.
              </div>
            </div>
          </div>

          <div className="skills-columns mt-8">
            <div>
              <div className="skill-block-title">
                Testing &amp; Automation
              </div>
              <div className="skill-list">
                SDLC &amp; STLC knowledge, Selenium (Python), Postman API
                Testing for quality assurance.
              </div>
            </div>
            <div>
              <div className="skill-block-title">Soft Skills</div>
              <div className="skill-list">
                Critical thinking, problem solving, documentation, team
                collaboration, content writing, elocution, multilingual
                communication.
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications">
          <div className="section-title">Professional Certifications</div>

          <div className="section-grid-2">
            <div className="card">
              <div className="card-title">Cloud Computing &amp; AWS</div>
              <ul className="card-list mt-4">
                <li>
                  Internshala Trainings – Cloud Computing with AWS (May 2025)
                </li>
                <li>
                  AWS Certified – Cloud Practitioner Essentials (Apr 2025)
                </li>
                <li>AWS Certified – Technical Essentials (Mar 2025)</li>
                <li>AWS Certified – Amazon EBS Primer (Apr 2025)</li>
                <li>
                  Forage – Verizon Cloud Platform Job Simulation (Mar 2025)
                </li>
              </ul>
            </div>

            <div className="card">
              <div className="card-title">
                AI, Data Science &amp; Web Development
              </div>
              <ul className="card-list mt-4">
                <li>
                  Cisco Certified – Artificial Intelligence &amp; Machine
                  Learning (Feb 2025)
                </li>
                <li>Cisco Certified – Data Science (Feb 2025)</li>
                <li>Internshala Trainings – Web Development (Feb 2025)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="section-title">Experience &amp; Internships</div>

          <div className="section-grid-3">
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">
                    Software Development Engineer Intern
                  </div>
                  <div className="card-subtitle">
                    Blue Stock Fintech · Remote
                  </div>
                </div>
                <div className="card-badge">Sept 2025</div>
              </div>
              <div className="card-body">
                <ul className="card-list mt-4">
                  <li>
                    Developed and optimized responsive web applications for
                    seamless UX across devices.
                  </li>
                  <li>
                    Integrated RESTful APIs to streamline data exchange
                    between front-end and back-end.
                  </li>
                  <li>
                    Worked with React.js, Node.js, and Express.js following
                    agile and Git best practices.
                  </li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">MERN Stack Developer Intern</div>
                  <div className="card-subtitle">
                    CODTech IT Solutions · Chennai
                  </div>
                </div>
                <div className="card-badge">Dec 2024</div>
              </div>
              <div className="card-body">
                <ul className="card-list mt-4">
                  <li>
                    Built full-stack applications using MongoDB, Express.js,
                    React.js, and Node.js.
                  </li>
                  <li>
                    Designed reusable UI components and optimized rendering
                    performance.
                  </li>
                  <li>
                    Collaborated on deployment, debugging, and performance
                    tuning.
                  </li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">
                    AI &amp; ML Intern + Cloud Training
                  </div>
                  <div className="card-subtitle">
                    Edify Techno Solutions &amp; Internshala
                  </div>
                </div>
                <div className="card-badge">Oct 2025 &amp; Feb–May 2025</div>
              </div>
              <div className="card-body">
                <ul className="card-list mt-4">
                  <li>
                    Implemented ML models for predictive analytics and
                    classification.
                  </li>
                  <li>
                    Used Python, pandas, NumPy, and scikit-learn for data
                    analysis and modeling.
                  </li>
                  <li>
                    Trained on AWS Cloud, working with EC2, S3, and Lambda for
                    deployments.
                  </li>
                  <li>
                    Developed responsive web apps using React.js with cloud
                    deployment.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="section-title">Featured Projects</div>

          <div className="section-grid-3">
            <div className="card">
              <div className="card-title">
                Real-Time Traffic Routing System
              </div>
              <div className="card-body mt-4">
                Navigation simulator using Dijkstra, A* and Bellman-Ford
                algorithms with Python (NetworkX) and React + Leaflet.js for
                dynamic map visualization and shortest path routing.
              </div>
            </div>

            <div className="card">
              <div className="card-title">FurniShop Web Application</div>
              <div className="card-body mt-4">
                Furniture-themed full-stack web application built with
                React.js, CSS, and database integration, delivering complete
                front-end and back-end functionality.
              </div>
            </div>

            <div className="card">
              <div className="card-title">Spam Email Detection</div>
              <div className="card-body mt-4">
                Spam classification model using NLP and Multinomial Naive
                Bayes, achieving high accuracy in detecting and filtering spam
                emails for safer communication.
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section>
          <div className="section-title">Professional Impact</div>
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Internships completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">8.54</div>
              <div className="stat-label">Current GPA</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">
                Industry-recognized certifications
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3</div>
              <div className="stat-label">
                Major academic / personal projects
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="section-title">Let’s Build Something Amazing</div>
          <p className="contact-intro">
            Ready to contribute innovative solutions and technical expertise
            to your team. With a strong foundation in cloud computing,
            full-stack development, and machine learning, I’m eager to tackle
            challenging projects and drive meaningful impact.
          </p>

          <div className="contact-grid">
            <div>
              <div className="contact-item-label">Location</div>
              <div className="contact-item-main">Chennai, India</div>
            </div>
            <div>
              <div className="contact-item-label">Phone</div>
              <div className="contact-item-main">
                <a href="tel:+918148308352">+91 8148308352</a>
              </div>
            </div>
            <div>
              <div className="contact-item-label">Email</div>
              <div className="contact-item-main">
                <a href="mailto:tulsijha032005@gmail.com">
                  tulsijha032005@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <a href="mailto:tulsijha032005@gmail.com" className="link-pill">
              ✉️ Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/1tulsijha/"
              target="_blank"
              rel="noreferrer"
              className="link-pill"
            >
              🔗 LinkedIn Profile
            </a>
          </div>

          <div className="footer-tag">
            © 2025 · Portfolio of Tulsi Jha · Built with React, CSS, and lots
            of curiosity.
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;
