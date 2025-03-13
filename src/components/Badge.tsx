import { FC, ReactNode } from "react";

export type BadgeColor = "default" | "red" | "green" | "yellow";

const COLORS: Record<BadgeColor, string> = {
  default: "bg-blue-100 text-blue-800",
  red: "bg-red-100 text-red-800",
  green: "bg-green-100 text-green-800",
  yellow: "bg-yellow-100 text-yellow-800",
};

interface BadgeProps {
  color?: BadgeColor;
  children?: ReactNode;
}

const Badge: FC<BadgeProps> = ({ color = "default", children }) => {
  return (
    <span
      className={`text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm ${
        COLORS[color] ?? COLORS.default
      }`}
    >
      {children}
    </span>
  );
};

export default Badge;
