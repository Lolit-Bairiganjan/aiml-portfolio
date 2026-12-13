import { Suspense } from "react";

interface Education {
  college: string;
  degree: string;
  graduation_year: number;
  location: string;
}

interface Availability {
  open_to_work: boolean;
  status_text: string;
}

interface Skills {
  aiml: string[];
  backend: string[];
  frontend: string[];
  programming_languages: string[];
}

interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
}

interface AboutData {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  education: Education;
  availability: Availability;
  skills: Skills;
  highlight: string;
  links: SocialLinks;
}

interface Project {
  id: string;
  title: string;
  category: string;
  primary_tech: string[];
  summary: string;
  featured: boolean;
}

interface ProjectResponse {
  items: Project[];
}

async function HeroSection() {
  const aboutRes = await fetch("http://localhost:8000/about", {cache: "no-store"});

  if (!aboutRes.ok) {
    return "Error: Invalid server response!";
  }

  const aboutData: AboutData = await aboutRes.json();
  return (
    <section>
      <h1 className="font-display text-5xl text-[#fdf0d5]">{aboutData.name}</h1>
      <p>{aboutData.bio}</p>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <HeroSection/>
      </Suspense>
      <section id="home">
        <p>HELLO, WORLD!</p>
        <h1>Building things that think.</h1>
        <p>
          I'm a developer exploring the intersection of machine learning,
          software engineering, and intelligent systems.
        </p>
        <p>
          Welcome to my portfolio. Here's a little about what I do,
          what I've built, and what I'm currently exploring.
        </p>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I'm passionate about understanding how technology works under
          the hood. From algorithms and data structures to machine learning
          models and full-stack applications, I enjoy exploring the
          entire engineering process.
        </p>
        <p>
          I believe the best way to learn is to build, experiment,
          make mistakes, and understand why things work the way they do.
        </p>
        <h3>My Philosophy</h3>
        <p>
          Technology is more than writing code. It's about identifying
          problems, understanding constraints, and creating solutions
          that make a meaningful difference.
        </p>
      </section>

      <section id="skills">
        <h2>Technical Skills</h2>

        <h3>Programming Languages</h3>
        <p>Python, TypeScript, JavaScript, C++</p>

        <h3>Frontend Development</h3>
        <p>React, Next.js, Tailwind CSS</p>

        <h3>Backend Development</h3>
        <p>FastAPI, REST APIs, PostgreSQL</p>

        <h3>Machine Learning</h3>
        <p>Scikit-learn, Pandas, NumPy, Matplotlib</p>

        <h3>Tools and Platforms</h3>
        <p>Git, GitHub, Linux, Docker, VS Code</p>
      </section>

      <section id="projects">
        <h2>Selected Projects</h2>

        <article>
          <h3>Attria</h3>
          <p>Machine Learning / Full Stack Development</p>
          <p>
            A customer churn prediction platform designed to identify
            customers who are likely to discontinue their subscriptions.
            The application combines predictive modeling with an
            interactive analytics dashboard.
          </p>
          <p>Technologies: Python, Scikit-learn, FastAPI, Next.js.</p>
        </article>

        <article>
          <h3>LeetCode Analytics</h3>
          <p>Developer Tools</p>
          <p>
            A personal coding dashboard that tracks problem-solving
            progress, analyzes coding activity, and visualizes performance
            across different difficulty levels.
          </p>
          <p>Technologies: TypeScript, React, GraphQL.</p>
        </article>

        <article>
          <h3>Neural Playground</h3>
          <p>Machine Learning Experiments</p>
          <p>
            An experimental environment for understanding machine learning
            algorithms through datasets, visualizations, and interactive
            model comparisons.
          </p>
          <p>Technologies: Python, NumPy, Matplotlib.</p>
        </article>
      </section>

      <section id="journey">
        <h2>My Learning Journey</h2>

        <article>
          <h3>Programming Foundations</h3>
          <p>
            Exploring programming fundamentals, data structures,
            algorithms, and problem-solving techniques.
          </p>
        </article>

        <article>
          <h3>Full-Stack Development</h3>
          <p>
            Learning how frontend interfaces communicate with backend
            services and databases to create complete applications.
          </p>
        </article>

        <article>
          <h3>Machine Learning</h3>
          <p>
            Exploring data preprocessing, feature engineering,
            predictive modeling, and model evaluation.
          </p>
        </article>
      </section>

      <section id="interests">
        <h2>Beyond Programming</h2>
        <p>
          Outside development, I enjoy exploring computer science,
          solving challenging problems, watching anime, and discovering
          new technologies.
        </p>
        <p>
          I'm particularly interested in artificial intelligence,
          deep learning, distributed systems, and computer vision.
        </p>
      </section>

      <section id="contact">
        <h2>Let's Connect</h2>
        <p>
          Have an interesting project, a technical discussion,
          or an opportunity to collaborate?
        </p>
        <p>I'd love to hear from you.</p>
        <p>Email: hello@example.com</p>
        <p>GitHub: github.com/</p>
        <p>LinkedIn: linkedin.com/</p>
      </section>
    </main>
  );
}
