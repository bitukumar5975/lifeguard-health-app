import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "active" | "completed" | "missed" | "pending" | "emergency";
  label: string;
  className?: string;
}

export const StatusBadge = ({ status, label, className }: StatusBadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
        status === "active" && "bg-success/15 text-success",
        status === "completed" && "bg-primary/15 text-primary",
        status === "missed" && "bg-destructive/15 text-destructive",
        status === "pending" && "bg-warning/15 text-warning",
        status === "emergency" && "bg-emergency/15 text-emergency",
        className
      )}
    >
      {label}
    </span>
  );
};
