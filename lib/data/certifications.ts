export interface Certification {
  icon: "grad" | "shield" | "award";
  title: string;
  subtitle: string;
  status: "good" | "warn" | "bad";
  statusLabel: string;
}

export const CERTIFICATIONS: Certification[] = [
  { icon: "grad", title: "AWS re/Start Graduate", subtitle: "Cloud career-readiness program", status: "good", statusLabel: "completed" },
  { icon: "shield", title: "AWS Certified Cloud Practitioner", subtitle: "Foundational, issued by AWS", status: "good", statusLabel: "certified" },
  { icon: "award", title: "AWS Certified Solutions Architect", subtitle: "Associate", status: "warn", statusLabel: "planned" },
];
