import { useState } from "react";
import {
  Users,
  ClipboardList,
  Bell,
  TrendingUp,
  Clock,
  CheckCircle2,
  UserCheck,
  Stethoscope,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { motion } from "framer-motion";

export interface OPDPatient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  tokenNo: number;
  symptoms: string;
  status: "waiting" | "in-progress" | "completed";
  scheduledTime: string;
  allergies: string[];
  chronicDiseases: string[];
  phone: string;
}

export const mockOPDPatients: OPDPatient[] = [
  {
    id: "PT-001",
    name: "Rahul Sharma",
    age: 32,
    gender: "Male",
    bloodGroup: "O+",
    tokenNo: 1,
    symptoms: "Chest pain, shortness of breath",
    status: "in-progress",
    scheduledTime: "9:00 AM",
    allergies: ["Penicillin"],
    chronicDiseases: ["Hypertension"],
    phone: "+91 98765 43210",
  },
  {
    id: "PT-002",
    name: "Anita Desai",
    age: 45,
    gender: "Female",
    bloodGroup: "A+",
    tokenNo: 2,
    symptoms: "Persistent headache, dizziness",
    status: "waiting",
    scheduledTime: "9:30 AM",
    allergies: [],
    chronicDiseases: ["Diabetes Type 2"],
    phone: "+91 87654 32109",
  },
  {
    id: "PT-003",
    name: "Vikram Patel",
    age: 28,
    gender: "Male",
    bloodGroup: "B+",
    tokenNo: 3,
    symptoms: "Fever, body aches, cold",
    status: "waiting",
    scheduledTime: "10:00 AM",
    allergies: ["Sulfa drugs"],
    chronicDiseases: [],
    phone: "+91 76543 21098",
  },
  {
    id: "PT-004",
    name: "Meera Joshi",
    age: 55,
    gender: "Female",
    bloodGroup: "AB-",
    tokenNo: 4,
    symptoms: "Joint pain, swelling in knees",
    status: "waiting",
    scheduledTime: "10:30 AM",
    allergies: ["Aspirin"],
    chronicDiseases: ["Arthritis", "Hypertension"],
    phone: "+91 65432 10987",
  },
  {
    id: "PT-005",
    name: "Suresh Kumar",
    age: 40,
    gender: "Male",
    bloodGroup: "O-",
    tokenNo: 5,
    symptoms: "Skin rash, itching",
    status: "completed",
    scheduledTime: "8:30 AM",
    allergies: [],
    chronicDiseases: [],
    phone: "+91 54321 09876",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

interface DoctorDashboardProps {
  onViewPatient: (patient: OPDPatient) => void;
  onWritePrescription: (patient: OPDPatient) => void;
}

const DoctorDashboard = ({ onViewPatient, onWritePrescription }: DoctorDashboardProps) => {
  const [filter, setFilter] = useState<"all" | "waiting" | "in-progress" | "completed">("all");

  const stats = {
    total: mockOPDPatients.length,
    waiting: mockOPDPatients.filter((p) => p.status === "waiting").length,
    inProgress: mockOPDPatients.filter((p) => p.status === "in-progress").length,
    completed: mockOPDPatients.filter((p) => p.status === "completed").length,
  };

  const filteredPatients =
    filter === "all"
      ? mockOPDPatients
      : mockOPDPatients.filter((p) => p.status === filter);

  const statusMap: Record<string, "active" | "pending" | "completed"> = {
    waiting: "pending",
    "in-progress": "active",
    completed: "completed",
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="px-5 pt-6 pb-4 space-y-5"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Doctor Panel</p>
          <h1 className="text-2xl font-bold text-foreground">Dr. Priya Patel</h1>
          <p className="text-xs text-muted-foreground">Cardiologist • City Hospital</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emergency text-emergency-foreground text-[9px] font-bold flex items-center justify-center">
              2
            </span>
          </button>
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-primary-foreground" />
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-4 gap-2.5">
        {[
          { label: "Total", value: stats.total, icon: Users, color: "text-primary" },
          { label: "Waiting", value: stats.waiting, icon: Clock, color: "text-warning" },
          { label: "Active", value: stats.inProgress, icon: TrendingUp, color: "text-info" },
          { label: "Done", value: stats.completed, icon: CheckCircle2, color: "text-success" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-card rounded-xl p-3 shadow-card border border-border text-center"
          >
            <s.icon className={`w-4 h-4 mx-auto mb-1 ${s.color}`} />
            <p className="text-xl font-bold text-foreground">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Filter Tabs */}
      <motion.div variants={itemVariants} className="flex gap-2">
        {(["all", "waiting", "in-progress", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              filter === f
                ? "gradient-primary text-primary-foreground shadow-card"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {f === "all" ? "All" : f === "in-progress" ? "Active" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* OPD Patient List */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-3">
          <ClipboardList className="w-5 h-5 text-primary" />
          <h2 className="text-base font-bold text-foreground">Today's OPD Queue</h2>
        </div>
        <div className="space-y-3">
          {filteredPatients.map((patient) => (
            <motion.div
              key={patient.id}
              whileTap={{ scale: 0.98 }}
              className="bg-card rounded-xl p-4 shadow-card border border-border"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-primary">#{patient.tokenNo}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {patient.age}y • {patient.gender} • {patient.bloodGroup}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  status={statusMap[patient.status]}
                  label={patient.status === "in-progress" ? "Active" : patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                />
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                <span className="font-medium text-foreground">Symptoms:</span> {patient.symptoms}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {patient.scheduledTime}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => onViewPatient(patient)}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-xs font-semibold"
                  >
                    History
                  </button>
                  <button
                    onClick={() => onWritePrescription(patient)}
                    className="px-3 py-1.5 rounded-lg gradient-primary text-primary-foreground text-xs font-semibold shadow-card"
                  >
                    Prescribe
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DoctorDashboard;
