import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Pill,
  Clock,
  Check,
  X,
  AlertCircle,
  Plus,
  Bell,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface Medicine {
  id: number;
  name: string;
  dosage: string;
  time: string;
  type: "tablet" | "capsule" | "syrup";
  status: "pending" | "taken" | "missed";
  refillDays: number;
}

const initialMedicines: Medicine[] = [
  {
    id: 1,
    name: "Amlodipine",
    dosage: "5mg - 1 tablet",
    time: "8:00 AM",
    type: "tablet",
    status: "taken",
    refillDays: 5,
  },
  {
    id: 2,
    name: "Metformin",
    dosage: "500mg - 1 tablet",
    time: "1:00 PM",
    type: "tablet",
    status: "pending",
    refillDays: 12,
  },
  {
    id: 3,
    name: "Omeprazole",
    dosage: "20mg - 1 capsule",
    time: "7:00 AM",
    type: "capsule",
    status: "taken",
    refillDays: 20,
  },
  {
    id: 4,
    name: "Cough Syrup",
    dosage: "10ml",
    time: "9:00 PM",
    type: "syrup",
    status: "pending",
    refillDays: 3,
  },
  {
    id: 5,
    name: "Vitamin D3",
    dosage: "60000 IU - 1 tablet",
    time: "10:00 AM",
    type: "tablet",
    status: "missed",
    refillDays: 30,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const MedicineReminder = () => {
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState<Medicine[]>(initialMedicines);

  const updateStatus = (id: number, status: "taken" | "missed") => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  };

  const taken = medicines.filter((m) => m.status === "taken").length;
  const total = medicines.length;
  const adherencePercent = Math.round((taken / total) * 100);

  return (
    <div className="px-5 pt-6 pb-4 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">Medicine Reminder</h1>
          <p className="text-sm text-muted-foreground">Today's schedule</p>
        </div>
        <Button size="icon" variant="outline">
          <Plus className="w-5 h-5" />
        </Button>
      </div>

      {/* Adherence Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-primary rounded-2xl p-5 text-primary-foreground mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm opacity-80">Today's Adherence</p>
            <p className="text-3xl font-bold">{adherencePercent}%</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
            <Pill className="w-7 h-7" />
          </div>
        </div>
        <div className="w-full bg-primary-foreground/20 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${adherencePercent}%` }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-primary-foreground rounded-full h-2"
          />
        </div>
        <p className="text-xs opacity-80 mt-2">
          {taken} of {total} medicines taken
        </p>
      </motion.div>

      {/* Refill Warning */}
      {medicines.some((m) => m.refillDays <= 5) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-warning/10 border border-warning/30 rounded-xl p-3 mb-4 flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-warning shrink-0" />
          <div>
            <p className="text-xs font-semibold text-foreground">Refill Needed</p>
            <p className="text-xs text-muted-foreground">
              {medicines
                .filter((m) => m.refillDays <= 5)
                .map((m) => m.name)
                .join(", ")}{" "}
              running low
            </p>
          </div>
        </motion.div>
      )}

      {/* Medicine List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {medicines.map((med) => (
          <motion.div
            key={med.id}
            variants={itemVariants}
            className="bg-card rounded-xl p-4 shadow-card border border-border"
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  med.status === "taken"
                    ? "bg-success/15"
                    : med.status === "missed"
                    ? "bg-destructive/15"
                    : "bg-secondary"
                }`}
              >
                <Pill
                  className={`w-5 h-5 ${
                    med.status === "taken"
                      ? "text-success"
                      : med.status === "missed"
                      ? "text-destructive"
                      : "text-primary"
                  }`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">{med.name}</p>
                  <StatusBadge
                    status={
                      med.status === "taken"
                        ? "completed"
                        : med.status === "missed"
                        ? "missed"
                        : "pending"
                    }
                    label={
                      med.status === "taken"
                        ? "Taken"
                        : med.status === "missed"
                        ? "Missed"
                        : "Pending"
                    }
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{med.dosage}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {med.time}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Bell className="w-3 h-3" /> Alarm set
                  </span>
                </div>
              </div>
            </div>

            {med.status === "pending" && (
              <div className="flex gap-2 mt-3 ml-14">
                <Button
                  size="sm"
                  variant="success"
                  className="flex-1"
                  onClick={() => updateStatus(med.id, "taken")}
                >
                  <Check className="w-4 h-4 mr-1" /> Taken
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="flex-1"
                  onClick={() => updateStatus(med.id, "missed")}
                >
                  <X className="w-4 h-4 mr-1" /> Missed
                </Button>
              </div>
            )}

            {med.refillDays <= 5 && (
              <p className="text-xs text-warning font-medium mt-2 ml-14 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Refill in {med.refillDays} days
              </p>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default MedicineReminder;
