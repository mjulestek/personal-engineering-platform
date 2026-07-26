import { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return <span className="eng-badge">{children}</span>;
}
