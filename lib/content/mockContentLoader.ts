import type { ContentLoader } from "./contentLoader";
import type {
  ProjectMeta,
  DocPage,
  EngineeringDecision,
  DiagramAsset,
  ScreenshotAsset,
} from "@/lib/types/content";
import { mockDelay } from "@/lib/mockDelay";

interface ProjectRecord {
  meta: ProjectMeta;
  docs: DocPage[];
  decisions: EngineeringDecision[];
  diagrams: DiagramAsset[];
  screenshots: ScreenshotAsset[];
}

// Backing data lives ONLY here — no page component ever imports this
// directly. Everything flows through the ContentLoader interface above.
const PROJECT_RECORDS: Record<string, ProjectRecord> = {
  "eks-cicd": {
    meta: {
      id: "eks-cicd",
      title: "Kubernetes CI/CD Pipeline on Amazon EKS",
      status: "warn",
      statusLabel: "cost-optimized (offline)",
      summary:
        "Decoupled infrastructure and application pipelines, each with its own scoped IAM identity — Terraform provisions VPC, EKS and ECR; Jenkins builds, scans, and deploys.",
      tags: ["Terraform", "Amazon EKS", "Amazon ECR", "Jenkins", "IAM / STS"],
      repoUrl: "https://github.com/your-username/eks-ecr-cicd-pipeline",
      lastUpdated: "2026-07-18",
    },
    docs: [
      { slug: "readme", title: "README", kind: "readme", excerpt: "Two-pipeline EKS/ECR CI/CD system — infrastructure and application pipelines run under separate, scoped IAM identities." },
      { slug: "teardown-runbook", title: "Runbook: Safe cluster teardown", kind: "runbook", excerpt: "Steps to destroy and recreate the EKS cluster between demos without disrupting Jenkins." },
    ],
    decisions: [
      { id: "adr-001", title: "Split infrastructure and application pipelines", status: "accepted", context: "A single pipeline that both provisions EKS and deploys the app has too much blast radius per run.", decision: "Two pipelines, two IAM identities — infra broad, app narrow." },
      { id: "adr-002", title: "No Elastic IP on the Jenkins server", status: "accepted", context: "Jenkins runs on demand to control cost; a static IP isn't worth the always-on charge.", decision: "Accept a dynamic IP and a manual webhook-URL update per session." },
    ],
    diagrams: [
      { id: "dg-1", title: "EKS Multi-AZ Architecture", kind: "architecture", sourcePath: "/content/projects/eks-cicd/diagrams/architecture.svg" },
      { id: "dg-2", title: "IAM Trust & Role Boundaries", kind: "architecture", sourcePath: "/content/projects/eks-cicd/diagrams/iam-roles.svg" },
    ],
    screenshots: [
      { id: "sc-1", caption: "Jenkins pipeline — all stages passing", sourcePath: "/content/projects/eks-cicd/screenshots/pipeline-run.png" },
    ],
  },
  "ec2-cicd": {
    meta: {
      id: "ec2-cicd",
      title: "Jenkins + Terraform CI/CD on AWS EC2",
      status: "good",
      statusLabel: "live pipeline",
      summary:
        "A two-pipeline system separating Jenkins' own infrastructure from the application it deploys — Terraform-provisioned, fully scripted, rollback-capable.",
      tags: ["Terraform", "Jenkins", "Docker", "Maven", "AWS EC2"],
      repoUrl: "https://github.com/your-username/jenkins-terraform-ec2-cicd",
      lastUpdated: "2026-06-30",
    },
    docs: [
      { slug: "readme", title: "README", kind: "readme", excerpt: "Two independent Terraform projects: Jenkins' own infrastructure, and the application it deploys." },
      { slug: "rollback-runbook", title: "Runbook: Rolling back a bad deploy", kind: "runbook", excerpt: "Redeploy the previous immutable image tag — no ambiguity about what's running." },
    ],
    decisions: [
      { id: "adr-001", title: "Two Terraform projects, not one", status: "accepted", context: "Jenkins' lifecycle and the app's lifecycle shouldn't share state or a VPC.", decision: "Fully separate Terraform projects, separate state." },
      { id: "adr-002", title: "Immutable image tags over latest", status: "accepted", context: "Rollback needs to be unambiguous about which commit is running.", decision: "Tag every build with version + short git SHA." },
    ],
    diagrams: [
      { id: "dg-1", title: "EC2 VPC Network Layout", kind: "infrastructure", sourcePath: "/content/projects/ec2-cicd/diagrams/network.svg" },
    ],
    screenshots: [],
  },
};

export class MockGitHubContentLoader implements ContentLoader {
  async getAllProjectsMeta(): Promise<ProjectMeta[]> {
    return mockDelay(Object.values(PROJECT_RECORDS).map((p) => p.meta));
  }
  async getProjectMeta(id: string): Promise<ProjectMeta | null> {
    return mockDelay(PROJECT_RECORDS[id]?.meta ?? null);
  }
  async getProjectDocs(id: string): Promise<DocPage[]> {
    return mockDelay(PROJECT_RECORDS[id]?.docs ?? []);
  }
  async getProjectDecisions(id: string): Promise<EngineeringDecision[]> {
    return mockDelay(PROJECT_RECORDS[id]?.decisions ?? []);
  }
  async getProjectDiagrams(id: string): Promise<DiagramAsset[]> {
    return mockDelay(PROJECT_RECORDS[id]?.diagrams ?? []);
  }
  async getProjectScreenshots(id: string): Promise<ScreenshotAsset[]> {
    return mockDelay(PROJECT_RECORDS[id]?.screenshots ?? []);
  }
}
