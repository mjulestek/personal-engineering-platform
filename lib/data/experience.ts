export interface ExperienceEntry {
  period: string;
  role: string;
  org: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: "2026 — Present",
    role: "Independent DevOps & Cloud Projects",
    org: "Self-directed",
    bullets: [
      "Designed and built two full CI/CD systems on AWS — EC2-based and EKS-based — each with decoupled infrastructure and application pipelines",
      "Implemented least-privilege IAM with scoped per-pipeline roles and STS role assumption",
      "Found and fixed four real infrastructure bugs through self-directed code review before applying to AWS",
    ],
  },
  {
    period: "Earlier",
    role: "[Prior role / industry]",
    org: "Company name",
    bullets: ["Placeholder — transferable experience relevant to DevOps"],
  },
];
