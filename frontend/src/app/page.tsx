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
      <div className="flex justify-around justify-items-center">
        <div className="w-fit m-4 z-10">
          <div className="flex gap-2 m-16 font-display text-5xl text-ink">
            <h1>
              {aboutData.name}
            </h1>
            <div className="flex gap-1 content-end items-end">
              <a 
              href={aboutData.links.linkedin}
              target="_blank"
              rel="noopener noreferer"
              aria-label="LinkedIn"
              className="transition-colors duration-300 ease-in hover:text-accent">
                <i className="fi fi-brands-linkedin text-xl leading-none" />
              </a>

              <a 
              href={aboutData.links.github}
              target="_blank"
              rel="noopener noreferer"
              aria-label="Github"
              className="transition-colors duration-300 ease-in hover:text-accent">
                <i className="fi fi-brands-github text-xl leading-none"></i>
              </a>
            </div>
          </div>
          <div className="glass w-fit p-4 m-6 rounded-3xl">
            <p><b>Role: </b>{aboutData.role}</p>
            <p><b>College: </b>{aboutData.education.college}</p>
            <p><b>Course: </b>{aboutData.education.degree}</p>
            <p><b>Graduation Year: </b>{aboutData.education.graduation_year}</p>
            <p><b>Availability: </b>{aboutData.availability.status_text}</p>
          </div>
        </div>
        <div className="w-3xl self-center">
          <p>{aboutData.bio}</p>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
          <HeroSection/>
      </Suspense>
    </main>
  );
}
