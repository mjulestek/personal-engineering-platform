import { LucideIcon } from "lucide-react";

interface IconButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  pressed?: boolean;
}

export function IconButton({ icon: Icon, label, onClick, pressed }: IconButtonProps) {
  return (
    <button className="eng-icon-btn" onClick={onClick} aria-label={label} aria-pressed={pressed}>
      <Icon size={17} />
    </button>
  );
}
