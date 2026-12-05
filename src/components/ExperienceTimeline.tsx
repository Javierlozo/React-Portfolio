import React from "react";
import Section from "./ui/Section";
import { StaticImageData } from "next/image";
import { experienceNarratives } from "../data/ai-context";

interface Experience {
  id: number;
  company: string;
  position: string;
  location: string;
  duration: string;
  description: string;
  achievements: string[];
  technologies: string[];
  companyUrl?: string;
  current?: boolean;
  logo?: StaticImageData;
  industry?: string;
}

const experiences: Experience[] = [
  {
    id: 2,
    company: "GDNA",
    position: "Security Focused Software Engineer (Contract)",
    location: "Mount Pleasant, SC",
    duration: "Mar 2024 to Present",
    description: "Security review, auth, and IAM for serverless client apps on AWS. Joined translating Figma designs into React/Next.js. Now owns architecture, API design, and database design.",
    achievements: [
      "Security review and dependency analysis on hybrid AWS and MongoDB architectures, surfacing exposure paths before deployment",
      "Cognito auth flows with session management, input validation, and security headers across production apps",
      "Least-privilege IAM across 15+ AWS resources (Lambda, S3, API Gateway, RDS): a scoped role per function, Secrets Manager for credentials, S3 bucket policies",
      "SOC 2 Type 1 readiness: collected control evidence across AWS infrastructure, reviewed configurations, contributed to security policy docs",
      "Architecture, API, and database design for client apps, demoed to clients weekly"
    ],
    technologies: ["AWS API Gateway", "Lambda", "S3", "RDS", "Cognito", "IAM", "Secrets Manager", "Amplify", "React", "TypeScript", "Next.js", "PostgreSQL", "MongoDB"],
    companyUrl: "https://gdna.io/",
    current: true,
    industry: "AWS & Cloud Solutions"
  },
  {
    id: 3,
    company: "Querri",
    position: "Software Engineer (Contract)",
    location: "Mount Pleasant, SC",
    duration: "Aug 2023 to Mar 2024",
    description: "Auth and access control for a Svelte product app, plus Querri's HubSpot marketing site.",
    achievements: [
      "FusionAuth authentication with secure session handling, role-based access control, and audit logging for a Svelte product app",
      "Hardened front-end and embedded code paths against XSS, CSRF, and IDOR during feature development",
      "Built and maintained custom HubSpot CMS modules and templates for the marketing site"
    ],
    technologies: ["Svelte", "HubSpot CMS", "HTML", "CSS", "JavaScript", "FusionAuth", "AWS"],
    companyUrl: "https://querri.com/",
    current: false,
    industry: "Data Analytics & Business Intelligence"
  },
  {
    id: 5,
    company: "Interloop",
    position: "Software Engineer I → II",
    location: "Charleston, SC",
    duration: "Jul 2021 to Jun 2023",
    description: "First engineering role after JRS Coding School bootcamp. Promoted from Software Engineer I to II. Full-stack development on Angular/NestJs with Azure cloud services.",
    achievements: [
      "Led Angular, NestJs, and MongoDB projects with authentication, authorization, and input validation designed into the APIs",
      "Built custom Chrome extensions integrated with CRM tools using RESTful APIs and OAuth 2.0",
      "Created Azure Functions with various triggers, reducing infrastructure costs for client workloads",
      "Mentored junior engineers through security-aware code reviews and pair programming"
    ],
    technologies: ["Angular", "NestJs", "MongoDB", "Azure Cosmos DB", "Azure Functions", "TypeScript", "Node.js", "REST APIs", "OAuth2.0"],
    companyUrl: "https://www.interloopdata.com/",
    current: false,
    industry: "Data Analytics & Business Intelligence"
  }
];

export default function ExperienceTimeline() {
  return (
    <Section id="experience" title="Experience" note="5+ years, startups, agencies and contract work">
      <ol className="divide-y divide-[var(--border)]">
        {experiences.map((exp) => {
          const narrative = experienceNarratives[exp.id];
          return (
            <li key={exp.id} className="py-8 first:pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-[1.0625rem] font-semibold text-content">
                  {exp.companyUrl ? (
                    <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="text-content hover:text-accent">
                      {exp.company}
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                <p className="tabular text-[0.9375rem] text-content-subtle">{exp.duration}</p>
              </div>
              <p className="mt-0.5 text-[0.9375rem] text-content-muted">
                {exp.position}, {exp.location}
              </p>
              <p className="mt-4 leading-relaxed text-content">{exp.description}</p>
              <ul className="mt-4 space-y-2">
                {exp.achievements.map((a) => (
                  <li key={a} className="relative pl-5 text-[0.9375rem] leading-relaxed text-content-muted">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-gray-400" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-content-subtle">
                {exp.technologies.join(", ")}
              </p>

              {narrative && (
                <details className="group mt-4">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[0.9375rem] text-content-subtle hover:text-content [&::-webkit-details-marker]:hidden">
                    <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden className="transition-transform group-open:rotate-90" fill="currentColor">
                      <path d="M4 2l4 4-4 4z" />
                    </svg>
                    The longer story
                  </summary>
                  <div className="mt-4 space-y-4 border-l border-divider pl-5 text-[0.9375rem] leading-relaxed">
                    <div>
                      <h4 className="font-medium text-content">The situation</h4>
                      <p className="mt-1 text-content-muted">{narrative.situation}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-content">What I did</h4>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-content-muted marker:text-gray-400">
                        {narrative.actions.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-content">Results</h4>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-content-muted marker:text-gray-400">
                        {narrative.results.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-content">What I took from it</h4>
                      <p className="mt-1 text-content-muted">{narrative.lessonsLearned}</p>
                    </div>
                  </div>
                </details>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
