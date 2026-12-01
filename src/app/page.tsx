import Image from "next/image";

const projects = [
  {
    title: "Customer Segmentation & Recommendation System",
    category: "AI & MACHINE LEARNING",
    description: "An interactive machine learning project analyzing behavior-based customer groups from transaction data.",
    details: "Cleaned and explored customer transaction data, used the Elbow Method to select six clusters, applied PCA for visualization, and built a Streamlit app to explore the segments.",
    tags: ["Python", "Pandas", "K-Means", "PCA", "Scikit-learn", "Streamlit"],
    demo: "#contact",
    demoLabel: "Ask me about the app",
  },
  {
    title: "Jewellery Store Website with AI Chatbot",
    category: "E-COMMERCE",
    description: "A responsive jewellery storefront with an AI assistant for product, pricing, and shipping questions.",
    details: "Built the shopping experience with React and Tailwind CSS, then integrated an LLM-powered chatbot using prompt templates for common customer queries.",
    tags: ["React.js", "Tailwind CSS", "LLM APIs", "Prompt Design"],
    demo: "https://giftora-shop-silver.vercel.app/",
    demoLabel: "Live demo",
  },
  {
    title: "Personal Portfolio Website",
    category: "PORTFOLIO DESIGN",
    description: "A responsive portfolio bringing projects, skills, and professional experience together.",
    details: "Built with reusable React components and Tailwind CSS, then deployed on Vercel.",
    tags: ["React.js", "Tailwind CSS", "Vercel"],
    demo: "https://numaansportfolio.vercel.app/",
    demoLabel: "Live demo",
  },
];

const skills = [
  { group: "Full Stack Development", items: ["JavaScript", "Java (Basics)", "React.js", "Next.js", "Node.js", "Express.js", "REST APIs", "API Integration", "Responsive Design", "HTML5", "CSS3", "Tailwind CSS"] },
  { group: "AI & Machine Learning", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "LLM APIs", "Prompt Design", "Data Cleaning", "Feature Engineering", "Model Evaluation", "EDA", "Regression", "Classification", "K-Means", "PCA", "Recommendation Systems"] },
  { group: "Cloud & DevOps", items: ["Linux", "Git", "GitHub", "Docker", "AWS Fundamentals", "Networking", "Bash", "Application Deployment", "Vercel"] },
  { group: "Data & Tools", items: ["SQL", "MySQL", "MongoDB", "Data Visualization", "Jupyter Notebook", "Google Colab", "Streamlit", "VS Code"] },
];

const focusAreas = [
  { number: "01", title: "Full Stack Development", text: "Thoughtful interfaces and useful web experiences, from responsive frontend to API integrations.", tags: ["React", "Next.js", "REST APIs"] },
  { number: "02", title: "AI & Machine Learning", text: "Practical, data driven experiments that turn patterns into tools people can explore.", tags: ["Python", "Scikit-learn", "Pandas"] },
  { number: "03", title: "Cloud & DevOps", text: "Tools and workflows for packaging, deploying, and maintaining web applications.", tags: ["Linux", "Git", "Vercel"] },
];

const certificates = [
  ["Deep Learning with Keras and TensorFlow", "IBM", "Apr 2026"],
  ["The Nuts and Bolts of Machine Learning", "Google", "Apr 2026"],
  ["Introduction to Deep Learning & Neural Networks with Keras", "IBM", "Mar 2026"],
  ["Developing Front-End Apps with React", "IBM", "Nov 2025"],
  ["React Basics", "Meta", "Oct 2025"],
  ["Python Programming Essentials", "Rice University", "May 2025"],
  ["Foundations of User Experience Design", "Google", "Mar 2025"],
  ["CCNA Foundations", "Packt", "May 2025"],
  ["Introduction to Cyber Attacks", "New York University", "May 2025"],
];

function SocialLink({ href, label, icon }: { href: string; label: string; icon: "github" | "linkedin" | "email" }) {
  return <a className="social-icon" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} aria-label={label}>
    {icon === "email" ? (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
    ) : (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon === "github" ? "M12 .297a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.33-1.78-1.33-1.78-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.9 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .297" : "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 .001-4.125 2.062 2.062 0 0 1-.001 4.125Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0"} /></svg>
    )}
  </a>;
}

export default function Page() {
  return (
    <div className="portfolio-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top"><span>Numaan Opai</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#focus">Focus</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-contact" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main">
        <section className="hero content-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="opportunity"><span /> MCA graduate · Open to entry-level opportunities</p>
            <h1 id="hero-title">Numaan Opai</h1>
            <p className="hero-role">Full Stack · AI/ML · Cloud &amp; DevOps</p>
            <p className="hero-intro">Building across code, intelligence, and infrastructure. I’m an MCA graduate who enjoys turning practical ideas into clear, useful digital experiences. Based in Nagpur, India.</p>
            <div className="hero-actions"><a className="pill-button primary" href="#work">View projects <span aria-hidden="true">↘</span></a><a className="pill-button" href="/Numaan_Opai_Resume.pdf" download="Numaan_Opai_Resume.pdf"><span aria-hidden="true">↓</span> Download resume</a></div>
            <div className="social-row">
              <SocialLink href="https://github.com/numaaannn" label="GitHub" icon="github" />
              <SocialLink href="https://linkedin.com/in/numaan-yunus-opai" label="LinkedIn" icon="linkedin" />
              <SocialLink href="mailto:numaan.y.opai@gmail.com" label="Email" icon="email" />
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-card"><Image src="/numaan-opai-portrait-retouched.png" alt="Portrait of Numaan Opai" width={1268} height={1268} priority /></div>
            <div className="education-float"><span className="float-icon">✦</span><span><strong>MCA (AI &amp; ML), 2026</strong><small>Ramdeobaba University · Nagpur</small></span></div>
          </div>
        </section>

        <section className="section focus-section" id="focus" aria-labelledby="focus-title"><div className="content-wrap"><div className="section-head"><div><p className="section-kicker">AREAS OF FOCUS</p><h2 id="focus-title">Software, AI &amp; cloud.</h2></div><p className="section-note">A balanced foundation across product development, intelligent systems, and the infrastructure behind them.</p></div><div className="focus-grid">{focusAreas.map((area) => <article className="focus-card" key={area.title}><span className="focus-number">{area.number}</span><h3>{area.title}</h3><p>{area.text}</p><div className="focus-tags">{area.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div></div></section>

        <section className="section content-wrap" id="work" aria-labelledby="work-title">
          <div className="section-head"><div><p className="section-kicker">WHAT I’VE BEEN BUILDING</p><h2 id="work-title">Featured projects</h2></div><span className="work-count"><strong>03</strong><span>Projects</span></span></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-topline"><span className="project-index">0{index + 1}</span><span>{project.category}</span></div>
                <div className="project-body"><h3>{project.title}</h3><p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <details className="project-details"><summary aria-label={`Project details for ${project.title}`}>Project details <span aria-hidden="true">＋</span></summary><p>{project.details}</p></details>
                  <div className="project-actions"><a aria-label={`${project.demoLabel}: ${project.title}`} href={project.demo} target={project.demo.startsWith("http") ? "_blank" : undefined} rel={project.demo.startsWith("http") ? "noreferrer" : undefined}>{project.demoLabel} ↗</a><a aria-label={`Open GitHub profile for ${project.title}`} href="https://github.com/numaaannn" target="_blank" rel="noreferrer">GitHub profile ↗</a></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title"><div className="content-wrap"><div className="section-head"><div><p className="section-kicker">TOOLS I USE</p><h2 id="skills-title">Skills</h2></div></div><div className="skill-grid">{skills.map((group) => <article className="skill-card" key={group.group}><h3>{group.group}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>


        <section className="section education-section" id="education" aria-labelledby="education-title"><div className="content-wrap"><div className="section-head"><div><p className="section-kicker">ACADEMIC BACKGROUND</p><h2 id="education-title">Education</h2></div></div><div className="education-grid"><article className="education-card"><span className="education-year">2026 · CGPA 7.66</span><h3>Master of Computer Applications</h3><p>Artificial Intelligence &amp; Machine Learning</p><small>Ramdeobaba University · Nagpur</small></article><article className="education-card"><span className="education-year">2023 · CGPA 7.87</span><h3>Bachelor of Commerce</h3><p>Computer Application</p><small>Tirpude College · Nagpur</small></article></div></div></section>

        <section className="section content-wrap" id="certifications" aria-labelledby="certifications-title"><div className="section-head"><div><p className="section-kicker">CERTIFICATIONS</p><h2 id="certifications-title">Certificates</h2></div></div><div className="certificate-list">{certificates.map(([title, issuer, date], index) => <article className="certificate-row" key={title}><span className="certificate-index">{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><span className="certificate-issuer">{issuer}</span><time>{date}</time></article>)}</div></section>


        <section className="contact-section" id="contact" aria-labelledby="contact-kicker"><div className="content-wrap contact-inner"><p className="section-kicker" id="contact-kicker">LET’S CONNECT</p><p>I’d be glad to talk about how I can contribute.</p><div className="contact-links"><a className="contact-email" href="mailto:numaan.y.opai@gmail.com">numaan.y.opai@gmail.com ↗</a><a href="tel:+918390963603">+91 83909 63603</a><a href="https://linkedin.com/in/numaan-yunus-opai" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/numaaannn" target="_blank" rel="noreferrer">GitHub ↗</a></div></div></section>
      </main>
      <footer className="site-footer content-wrap"><a className="brand" href="#top"><span>Numaan Opai</span></a><span>Nagpur, India · © 2026</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
