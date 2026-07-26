export interface TimelineItem {
  when: string;
  title: string;
  desc: string;
  faint?: boolean;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  { when: "2026", title: "Independent DevOps & Cloud Projects", desc: "Building and documenting production-style CI/CD pipelines on AWS." },
  { when: "2026", title: "DevOps Engineering Bootcamp", desc: "In progress — approximately 80% complete." },
  { when: "2026", title: "AWS Certified Cloud Practitioner", desc: "Certification exam passed as part of the AWS re/Start program." },
  { when: "2026", title: "AWS re/Start Graduate", desc: "Full-time cloud career-readiness program." },
  { when: "Earlier", title: "Before cloud", desc: "— background before this transition goes here —", faint: true },
];
