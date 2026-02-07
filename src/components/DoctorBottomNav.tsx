import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Siren, Users, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { path: "/doctor", icon: LayoutDashboard, label: "OPD" },
  { path: "/doctor/schedule", icon: CalendarDays, label: "Schedule" },
  { path: "/emergency", icon: Siren, label: "SOS", isEmergency: true },
  { path: "/doctor/patients", icon: Users, label: "Patients" },
  { path: "/doctor/settings", icon: Settings, label: "Settings" },
];

export const DoctorBottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card/95 backdrop-blur-lg border-t border-border safe-area-bottom z-50">
      <div className="flex items-center justify-around px-2 py-1.5">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.isEmergency) {
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="relative -mt-5 flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full gradient-emergency shadow-emergency flex items-center justify-center animate-pulse-emergency">
                  <Icon className="w-6 h-6 text-emergency-foreground" />
                </div>
                <span className="text-[10px] font-bold text-emergency mt-0.5">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="relative flex flex-col items-center py-1.5 px-3 min-w-[56px]"
            >
              {isActive && (
                <motion.div
                  layoutId="doctorNavIndicator"
                  className="absolute -top-1.5 w-8 h-1 rounded-full gradient-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  "w-5 h-5 transition-colors duration-200",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span
                className={cn(
                  "text-[10px] mt-0.5 font-medium transition-colors duration-200",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
