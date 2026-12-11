export const labPrinciples = [
  {
    number: "01",
    title: "Build with Purpose",
    description: "We explore technologies that solve real engineering and business problems.",
    signal: "PROBLEM → EXPERIMENT",
  },
  {
    number: "02",
    title: "Show the Work",
    description: "Every experiment should demonstrate its approach, implementation and practical value.",
    signal: "IDEA → IMPLEMENTATION",
  },
  {
    number: "03",
    title: "Share What We Learn",
    description: "Documenting experiments and engineering insights helps us build better products.",
    signal: "LEARN → BUILD BETTER",
  },
] as const;

export const labResearch = [
  {
    number: "01",
    category: "AI SYSTEMS",
    title: "AI-Powered Systems",
    description: "Explore intelligent applications, AI agents, automation and practical LLM integrations.",
    href: "/#service-ai-data-engineering",
    visual: "ai",
  },
  {
    number: "02",
    category: "PRODUCT ENGINEERING",
    title: "Engineering Experiments",
    description: "Explore software architecture, API development, database systems and scalable application engineering.",
    href: "/#service-product-engineering",
    visual: "engineering",
  },
  {
    number: "03",
    category: "CLOUD & INFRASTRUCTURE",
    title: "Cloud & Infrastructure",
    description: "Explore CI/CD pipelines, Docker, Kubernetes, cloud deployments and infrastructure automation.",
    href: "/#service-cloud-devops",
    visual: "cloud",
  },
] as const;

/** Replace each placeholder with a verified profile before publishing real team details. */
export const labTeam = [
  { id: "founder", name: "Add team member name", role: "Founder & CEO", bio: "Add a verified short professional bio here.", skills: ["Add skill", "Add skill", "Add skill"], github: false },
  { id: "technical-lead", name: "Add team member name", role: "Technical Lead", bio: "Add a verified short professional bio here.", skills: ["Add skill", "Add skill", "Add skill"], github: true },
  { id: "ai-engineer", name: "Add team member name", role: "AI Engineer", bio: "Add a verified short professional bio here.", skills: ["Add skill", "Add skill", "Add skill"], github: true },
  { id: "full-stack", name: "Add team member name", role: "Full Stack Engineer", bio: "Add a verified short professional bio here.", skills: ["Add skill", "Add skill", "Add skill"], github: true },
] as const;
