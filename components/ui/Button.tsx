import { ButtonHTMLAttributes } from "react";
import { LucideIcon } from "lucide-react";
import { cx } from "@/lib/cx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  icon?: LucideIcon;
}

export function Button({ children, variant = "primary", icon: Icon, className = "", ...props }: ButtonProps) {
  return (
    <button className={cx("eng-btn", `eng-btn-${variant}`, className)} {...props}>
      {children}
      {Icon && <Icon size={15} />}
    </button>
  );
}
