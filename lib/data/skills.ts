export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { category: "Cloud & Infrastructure", items: ["AWS", "Amazon EKS", "Amazon ECR", "Terraform"] },
  { category: "Containers & Orchestration", items: ["Docker", "Kubernetes", "Helm"] },
  { category: "CI/CD & Automation", items: ["Jenkins", "Nexus", "Gradle"] },
  { category: "Scripting & Source Control", items: ["Bash", "Git", "Linux"] },
];
