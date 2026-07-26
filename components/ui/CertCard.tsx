import { GraduationCap, ShieldCheck, Award } from "lucide-react";
import { Card } from "./Card";
import { Pill } from "./Pill";
import type { Certification } from "@/lib/data/certifications";

const CERT_ICONS = { grad: GraduationCap, shield: ShieldCheck, award: Award };

export function CertCard({ cert }: { cert: Certification }) {
  const Icon = CERT_ICONS[cert.icon] ?? Award;
  return (
    <Card className="eng-cert-card">
      <div className="eng-cert-icon">
        <Icon size={19} />
      </div>
      <div>
        <h3>{cert.title}</h3>
        <p>{cert.subtitle}</p>
        <Pill tone={cert.status}>{cert.statusLabel}</Pill>
      </div>
    </Card>
  );
}
