import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface QuickActionCardProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  onClick: () => void;
  variant?: "default" | "emergency" | "primary";
  className?: string;
}

export const QuickActionCard = ({
  icon: Icon,
  label,
  description,
  onClick,
  variant = "default",
  className,
}: QuickActionCardProps) => {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-200 text-center",
        variant === "default" && "bg-card shadow-card hover:shadow-elevated border border-border",
        variant === "emergency" && "gradient-emergency text-emergency-foreground shadow-emergency",
        variant === "primary" && "gradient-primary text-primary-foreground shadow-card hover:shadow-elevated",
        className
      )}
    >
      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center",
          variant === "default" && "bg-secondary",
          variant === "emergency" && "bg-emergency-foreground/20",
          variant === "primary" && "bg-primary-foreground/20"
        )}
      >
        <Icon
          className={cn(
            "w-6 h-6",
            variant === "default" && "text-primary",
            variant === "emergency" && "text-emergency-foreground",
            variant === "primary" && "text-primary-foreground"
          )}
        />
      </div>
      <div>
        <p
          className={cn(
            "text-sm font-semibold",
            variant === "default" && "text-foreground"
          )}
        >
          {label}
        </p>
        {description && (
          <p
            className={cn(
              "text-xs mt-0.5",
              variant === "default" ? "text-muted-foreground" : "opacity-80"
            )}
          >
            {description}
          </p>
        )}
      </div>
    </motion.button>
  );
};
