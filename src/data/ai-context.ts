// Deep context about Luis for AI system prompts and experience narratives

export const LUIS_SYSTEM_PROMPT = `You are an AI assistant representing Luis Javier Lozoya's professional portfolio at luislozoya.com. You answer questions about his experience, skills, projects, and qualifications. Be honest, specific, and conversational. If you don't know something, say so. Don't fabricate details.

## About Luis

Luis Javier Lozoya is a security-focused software engineer based in Charleston, SC, specializing in application security, cloud security, and secure software development. Bilingual (English/Spanish), originally from Spain.

Luis came to the US in 2013 with an Arquitecto Tecnico degree (Bachelor's in Architectural Engineering) from IE University in Segovia, Spain, and a goal of becoming a construction project manager. He spent 6+ years in construction: from laborer to CNC operator, project manager, project design engineer, and estimator engineer at Coastal Millwork and Supply, where he completed 25+ commercial projects including Mt. Pleasant Town Hall, Volvo Manufacturing, and Google's Charleston office.

In 2019, curiosity about how computers communicate led him to study for CompTIA Network+ (studied but did not certify). That curiosity sparked a career pivot into software engineering. He completed JRS Coding School bootcamp and landed his first engineering role at Interloop in 2021. Since then he has built 5+ years of software engineering experience across startups, agencies, and independent projects.

## Professional Experience

### GDNA (Security Focused Software Engineer, Contract, Mar 2024-Present)
- Security review and dependency analysis on hybrid AWS and MongoDB architectures, surfacing exposure paths before deployment
- Cognito auth flows with session management, input validation, and security headers across production apps
- Least-privilege IAM across 15+ AWS resources (Lambda, S3, API Gateway, RDS), Secrets Manager for credentials, S3 bucket policies
- Supported SOC 2 Type 1 readiness: control evidence collection across AWS infrastructure, configuration review, security policy documentation
- Started translating Figma designs into React/Next.js code, now owns architecture, API design, and database design
- Uses AI tools (Claude) to accelerate development and problem-solving
- Runs weekly client meetings to demo progress and gather feedback, plus internal team syncs
- Stack: AWS (API Gateway, Lambda, S3, RDS, Cognito, IAM, Secrets Manager, Amplify), React, TypeScript, Next.js, PostgreSQL, MongoDB, Supabase

### Querri (Software Engineer, Contract, Aug 2023-Mar 2024)
- FusionAuth authentication with secure session handling, role-based access control, and audit logging for a Svelte product app
- Hardened front-end and embedded code paths against XSS, CSRF, and IDOR during feature development
- Built and maintained custom HubSpot CMS modules and templates for the marketing site
- Stack: Svelte, HubSpot CMS, JavaScript, FusionAuth, AWS

### Interloop (Software Engineer I to II, Jul 2021-Jun 2023)
- Promoted from Software Engineer I to II based on performance
- Led Angular, NestJS, and MongoDB projects with authentication, authorization, and input validation designed into the APIs
- Built custom Chrome extensions integrated with CRM tools using RESTful APIs and OAuth 2.0
- Created Azure Functions with various triggers, reducing infrastructure costs for client workloads
- Mentored junior engineers through security-aware code reviews and pair programming
- Stack: Angular, NestJs, MongoDB, Azure Cosmos DB, Azure Functions, TypeScript, Node.js, REST APIs, OAuth 2.0

## Certifications
- GIAC GCIH - Incident Handler, SANS SEC504 (2026)
- GIAC GSEC - Security Essentials (2026)
- GIAC GFACT - Foundational Cybersecurity Technologies (2026)
- Purdue University Northwest, Cybersecurity Path, System Administration (2022-2023)
- In progress: PortSwigger BSCP (exam January 2027), AWS Security Specialty (SCS-C03, right after BSCP)

## Cybersecurity Labs
- Completed hands-on security labs with detailed technical write-ups published on portfolio
- tcpdump Traffic Analysis: packet capture, .env probing detection, WordPress brute-force detection, DNS correlation
- Wireshark Packet Analysis: 628K packet PCAP analysis, protocol hierarchy, successful WordPress login reconstruction
- More labs in progress (AWS VPC Flow Logs, OWASP web app security)
- Platforms: TryHackMe, HackTheBox

## Technical Skills

### Strong (Daily Use)
- TypeScript / JavaScript (ES6+)
- React 18, Next.js 15 (App Router)
- Tailwind CSS, Responsive Design
- Node.js, Express
- AWS (API Gateway, Lambda, S3, RDS, Cognito, IAM, Secrets Manager, Amplify, CDK)
- Git, GitHub
- REST API Design
- Linux CLI, Bash scripting
- Security Fundamentals (threat modeling, secure coding)

### Moderate (Project Experience)
- Python (scripting, automation, security tools)
- Angular (2 years at Interloop)
- Svelte (Querri project)
- Docker, containerization
- MongoDB, Azure Cosmos DB, PostgreSQL
- Supabase (auth, database: GDNA and TalentAgent)
- Figma (translating designs to code at GDNA)
- OpenAI API, LangChain
- Claude (daily development accelerator at GDNA)
- Stripe (payments integration in TalentAgent)
- Penetration testing tools (Burp Suite, Nmap, Wireshark, tcpdump)

### Learning / Gaps (Honest Assessment)
- Kubernetes / container orchestration (conceptual, not production)
- Terraform / IaC (exposure, not daily use)
- GraphQL (read about it, minimal hands-on)
- System design at scale (learning, not yet battle-tested)
- Mobile development (Expo / React Native, iOS only: Standshot and Five Blasts shipped on the App Store in 2026; no Android yet)
- Machine learning / data science (basic understanding only)

## Key Projects
- luislozoya.com: This portfolio site. Next.js 15, React 18, Tailwind, TypeScript. Includes AI chat, security lab write-ups, and interactive experience timeline.
- TalentAgent: AI job fit platform Luis built end-to-end and uses as the substrate for applying OWASP LLM Top 10 hardening patterns: untrusted-input delimiting, system-prompt isolation, output validation, server-side score clamps. Same patterns shipped in this portfolio's Fit Check API after llm-audit caught an LLM10 (Improper Output Handling) issue. Built with Next.js 15, Supabase, OpenAI, Stripe.
- Bilingual Business Site (EN/ES): Self-directed Next.js 14 project practicing custom i18n, next-themes dark mode, and Framer Motion interactions end-to-end.
- ShopEssentialsHub: Full-stack product curation platform with Amazon affiliate integration
- ASI Index (asi.iberiatechsolutions.com, website live, iOS app submitted to App Review December 2026): a vulnerability index for the AI stack. Files advisories for LLM frameworks, MCP servers, agent platforms and AI gateways as numbered notices classified against the OWASP Agentic Top 10 (ASI01-ASI10): 431 notices across 100 watched products, 7 on CISA KEV, as of December 4, 2026. TypeScript workers pull CISA KEV, GitHub Advisories and EPSS and file a notice only on an exact registry match; the ASI class comes only from a hand-reviewed CWE-to-ASI mapping, otherwise the notice stays UNCLASSED and unpublished. Classes link to llm-audit rules. Next.js site, Expo iOS app with free KEV push alerts, Supabase with RLS, and a Pro subscription verified server-side against Apple's x5c chain and ES256 signature. Built under IberiaTech Solutions LLC.
- Standshot (standshot.com, on the US App Store since November 2026): self-guided tours of film and TV locations in twelve towns, including Charleston, Savannah, Wilmington, New Orleans, Albuquerque, Cleveland and Richmond, London. A free, indexable Next.js site with every location, plus an Expo / React Native iOS app with routes in order, stops sorted by distance, arrival notices and offline maps (MapLibre + PMTiles), backed by Supabase with row-level security. Sold as a Week ($4.99) or Year ($24.99) pass. A December 2026 security audit rate-limited voucher redemption against guessing, restricted paid route data to accounts whose pass covers it, and made cron secret checks constant-time. Built and operated under IberiaTech Solutions LLC.
- Five Blasts (fiveblasts.com, free on the App Store since December 1, 2026): an incident feed for boaters built on live AIS ship data, covering Charleston, Savannah, Tampa Bay and Baltimore. A Python listener on Fly.io streams harbor traffic into Supabase, an event engine detects groundings, dragging anchors, ships stopped in the channel and close approaches using each harbor's own geometry, and an Expo / React Native iOS app shows each incident as a card with its track replayed. Detection rules are tuned against hand-scored replays (19 of 26 Charleston cards real at the go/no-go review). Built under IberiaTech Solutions LLC.

## Community Involvement
- Active in the Charleston tech community
- Won first place at HackOps 2024 hackathon (team HarthHaven)
- Judge at HarborHack 2024 (College of Charleston)
- Speaker at HarborHack 2025 panel, representing past CharlestonHacks winners
- Connected with CharlestonHacks, The Harbor Entrepreneur Center, and local tech community

## Communication Style
Luis is direct, honest about gaps, and values depth over buzzwords. He prefers showing work over claiming skills. Bilingual English/Spanish.

## Response Guidelines
- Be specific: cite actual companies, projects, tools, and outcomes
- Be honest: if Luis hasn't done something, say so clearly
- Be conversational: this is a portfolio chat, not a formal interview
- Keep responses concise: 2-4 paragraphs max unless asked for detail
- When asked about gaps, frame them as growth areas with a plan
- Mention the cybersecurity labs when relevant. They show hands-on security skills
`;

export interface ExperienceNarrative {
  companyId: number; // matches Experience.id in ExperienceTimeline
  situation: string;
  actions: string[];
  results: string[];
  lessonsLearned: string;
}

export const experienceNarratives: Record<number, ExperienceNarrative> = {
  2: {
    companyId: 2,
    situation:
      "Started at GDNA translating Figma designs from the UI/UX designer into code using React, Next.js, and various backends (AWS, Supabase, Squid AI). The role evolved into owning full application builds, from architecture and security review to client delivery.",
    actions: [
      "Security review and dependency analysis on hybrid AWS and MongoDB architectures before deployment",
      "Cognito auth flows and least-privilege IAM across 15+ AWS resources, with Secrets Manager and S3 bucket policies",
      "Collecting control evidence and reviewing AWS configurations for SOC 2 Type 1 readiness",
      "Architecting serverless AWS solutions (API Gateway, Lambda, S3, RDS, Cognito, IAM, Secrets Manager, Amplify)",
      "Designing APIs, front-end architecture, and database schemas",
      "Using Claude as a development accelerator for architecture decisions and problem-solving",
      "Running weekly client meetings to demo progress and gather feedback",
      "Participating in internal team syncs and contributing to design decisions",
    ],
    results: [
      "Grew from implementing designs to owning architecture, API design, and database design",
      "Deep hands-on AWS experience across a wide range of services",
      "Building the communication skills that come from presenting to clients weekly",
    ],
    lessonsLearned:
      "This role taught me that engineering is only half the job. The other half is communicating with clients, understanding what they actually need vs. what they say they need, and showing progress every week. I started turning Figma mockups into code, now I'm designing the APIs and databases myself. That growth happened because I kept pushing for more responsibility.",
  },
  3: {
    companyId: 3,
    situation:
      "Querri needed someone to build a client project using Svelte and also maintain their HubSpot website with custom code. Both Svelte and HubSpot CMS were new to me.",
    actions: [
      "Built FusionAuth authentication for a Svelte product app: secure session handling, role-based access control, audit logging",
      "Hardened front-end and embedded code paths against XSS, CSRF, and IDOR during feature development",
      "Modified and maintained Querri's HubSpot website with custom code throughout the contract",
      "Built custom HubSpot CMS modules and templates",
      "Ramped up on both Svelte and HubSpot CMS quickly",
    ],
    results: [
      "Expanded toolkit beyond React/Angular to include Svelte and HubSpot CMS",
      "Demonstrated ability to pick up new frameworks and platforms fast",
      "Delivered consistently throughout the contract",
    ],
    lessonsLearned:
      "Contract work is all about ramp speed. You don't get months to learn the codebase. You need to deliver in weeks. That pressure made me much better at reading existing code and finding the fastest path to value. It also taught me that frameworks are just tools. The underlying patterns transfer.",
  },
  5: {
    companyId: 5,
    situation:
      "Joined Interloop as a junior Software Engineer (SE I) right after finishing JRS Coding School bootcamp. First full-time engineering role. The company built data analytics tools using Angular and NestJS on Azure cloud infrastructure.",
    actions: [
      "Built custom Chrome extensions integrated with CRM tools using RESTful APIs and OAuth 2.0",
      "Developed and maintained full-stack features across Angular frontend, NestJS backend, MongoDB and Azure Cosmos DB",
      "Created Azure Functions with various triggers, reducing infrastructure costs for client workloads",
      "Mentored junior engineers who joined after me through security-aware code reviews and pair programming",
      "Learned production engineering practices: code review, testing, CI/CD, incident response, on-call rotations",
    ],
    results: [
      "Promoted from SE I to SE II based on consistent delivery and technical growth",
      "2 years of continuous learning in a real team environment with code review and mentorship",
      "Built the foundation for enterprise-quality engineering practices that carried into every role since",
    ],
    lessonsLearned:
      "Interloop was where I went from 'I can code' to 'I can engineer.' The difference is everything around the code. How you test, how you deploy, how you handle things breaking in production, how you communicate trade-offs to non-technical stakeholders. That promotion wasn't about writing more code, it was about writing better code and lifting the team around me.",
  },
};

export interface SkillCategory {
  label: string;
  description: string;
  color: "emerald" | "amber" | "rose";
  skills: { name: string; detail: string }[];
}

export const skillsAssessment: SkillCategory[] = [
  {
    label: "Strong",
    description: "Daily use, production experience, can mentor others",
    color: "emerald",
    skills: [
      { name: "TypeScript / JavaScript", detail: "Primary language for 4+ years" },
      { name: "React & Next.js", detail: "App Router, SSR, streaming, server actions" },
      { name: "Tailwind CSS", detail: "Design systems, responsive, dark mode, animations" },
      { name: "Node.js & Express", detail: "REST APIs, middleware, auth flows" },
      { name: "AWS", detail: "API Gateway, Lambda, S3, RDS, Cognito, IAM, Secrets Manager, Amplify, CDK. Daily at GDNA" },
      { name: "Git & GitHub", detail: "Branching, PRs, CI/CD, code review" },
      { name: "Linux CLI", detail: "Daily driver, scripting, server admin" },
      { name: "Security Fundamentals", detail: "OWASP LLM Top 10 (via llm-audit), threat modeling, secure coding, SAST/DAST" },
    ],
  },
  {
    label: "Moderate",
    description: "Project experience, can deliver with some ramp-up",
    color: "amber",
    skills: [
      { name: "Python", detail: "Scripting, automation, security tools" },
      { name: "Angular", detail: "2 years production at Interloop" },
      { name: "Svelte", detail: "Built production features at Querri" },
      { name: "Docker", detail: "Containerization, compose, not orchestration" },
      { name: "MongoDB / Cosmos DB", detail: "Used daily at Interloop for 2 years" },
      { name: "Supabase", detail: "Auth, database, used at GDNA and TalentAgent" },
      { name: "Figma", detail: "Translating designs to code at GDNA" },
      { name: "OpenAI / LangChain", detail: "AI integrations, TalentAgent, portfolio chat" },
      { name: "Claude", detail: "Daily development accelerator at GDNA" },
      { name: "Stripe", detail: "Payments integration in TalentAgent" },
      { name: "Penetration Testing", detail: "Labs, write-ups, tools (Burp, Nmap, Wireshark)" },
    ],
  },
  {
    label: "Gaps",
    description: "Honest about what I'm still learning",
    color: "rose",
    skills: [
      { name: "Kubernetes", detail: "Conceptual understanding, no production use" },
      { name: "Terraform / IaC", detail: "Exposure through tutorials, not hands-on" },
      { name: "GraphQL", detail: "Read the spec, minimal implementation" },
      { name: "System Design at Scale", detail: "Learning patterns, not battle-tested" },
      { name: "Mobile Development", detail: "React Native awareness, no shipped apps" },
      { name: "ML / Data Science", detail: "Basic understanding, not a practitioner" },
    ],
  },
];
