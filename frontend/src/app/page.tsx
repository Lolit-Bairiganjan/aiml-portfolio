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
      <div className="flex flex-col items-center lg:flex-row lg:justify-between lg:items-center gap-10 lg:gap-16">
        <div className="flex-1 min-w-0 space-y-6">
          <h1 className="font-display font-bold tracking-tight text-ink text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-[1.15] text-center lg:text-start">
            {aboutData.name}
          </h1>
          <div className="glass rounded-3xl max-w-lg p-5 sm:p-6 space-y-5">
            <div>
              <div className="flex flex-row justify-between items-center flex-wrap gap-3">
                <div className="flex flex-row gap-1 border border-rim rounded-full px-3 py-1 bg-canvas/70 font-mono text-xs items-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0 fill-ink drop-shadow-[0_0_6px_rgba(253,240,213,0.8)]"
                    aria-hidden="true"
                  >
                    <path d="M12 0 Q13.5 10.5 24 12 Q13.5 13.5 12 24 Q10.5 13.5 0 12 Q10.5 10.5 12 0 Z" />
                  </svg>
                  <p>
                    {aboutData.availability.open_to_work ? aboutData.availability.status_text : "Not available to work"}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <a
                    href={aboutData.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center transition-colors duration-300 ease-in hover:text-accent"
                  >
                    <i className="fi fi-brands-linkedin text-lg leading-none" />
                  </a>

                  <a
                    href={aboutData.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center transition-colors duration-300 ease-in hover:text-accent"
                  >
                    <i className="fi fi-brands-github text-lg leading-none" />
                  </a>
                </div>
              </div>
            </div>
            <div className="border-b border-rim"/>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 font-sans text-xs">
              <div>
                <dt>ROLE</dt>
                <dd className="text-sm font-mono text-ink">{aboutData.role}</dd>
              </div>
              <div>
                <dt>COLLEGE</dt>
                <dd className="text-sm font-mono text-ink">{aboutData.education.college}</dd>
              </div>
              <div>
                <dt>COURSE</dt>
                <dd className="text-sm font-mono text-ink">{aboutData.education.degree}</dd>
              </div>
              <div>
                <dt>GRADUATION</dt>
                <dd className="text-sm font-mono text-ink">{aboutData.education.graduation_year}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="max-w-xl lg:flex-1 min-w-0">
          <p className="text-accent font-mono font-bold text-[clamp(1.25rem,0.75rem+1.25vw,3rem)]">About</p>
          <p>{aboutData.bio}</p>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <Suspense fallback={<div>Loading...</div>}>
          <HeroSection/>
      </Suspense>
    </main>
  );
}
