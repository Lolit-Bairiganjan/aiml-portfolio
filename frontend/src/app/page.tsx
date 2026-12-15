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
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-10 lg:gap-16">
        <div className="flex-1 min-w-0 space-y-6">
          <div>
            <h1>
              {aboutData.name}
            </h1>
            <div className="flex gap-1 items-end">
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
          <div className="glass rounded-3xl max-w-xl p-5 sm:p-6 space-y-5">
            <p><b>Role: </b>{aboutData.role}</p>
            <p><b>College: </b>{aboutData.education.college}</p>
            <p><b>Course: </b>{aboutData.education.degree}</p>
            <p><b>Graduation Year: </b>{aboutData.education.graduation_year}</p>
            <p><b>Availability: </b>{aboutData.availability.status_text}</p>
          </div>
        </div>
        <div className="max-w-xl lg:flex-1 min-w-0">
          <p>{aboutData.bio}</p>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="relative mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <Suspense fallback={<div>Loading...</div>}>
          <HeroSection/>
      </Suspense>
    </main>
  );
}
