import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Siren,
  Pill,
  FileText,
  Upload,
  Heart,
  Droplets,
  Activity,
  Bell,
  User,
} from "lucide-react";
import { QuickActionCard } from "@/components/QuickActionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { motion } from "framer-motion";

const mockPatient = {
  name: "Rahul Sharma",
  age: 32,
  bloodGroup: "O+",
  gender: "Male",
};

const upcomingAppointments = [
  {
    id: 1,
    doctor: "Dr. Priya Patel",
    specialty: "Cardiologist",
    date: "Today, 3:30 PM",
    status: "active" as const,
  },
  {
    id: 2,
    doctor: "Dr. Arjun Mehta",
    specialty: "General Medicine",
    date: "Tomorrow, 10:00 AM",
    status: "pending" as const,
  },
];

const healthMetrics = [
  { icon: Heart, label: "Heart Rate", value: "72 bpm", color: "text-emergency" },
  { icon: Droplets, label: "Blood Sugar", value: "110 mg/dL", color: "text-info" },
  { icon: Activity, label: "Blood Pressure", value: "120/80", color: "text-success" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const PatientDashboard = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="px-5 pt-6 pb-4 space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Good Morning 👋</p>
          <h1 className="text-2xl font-bold text-foreground">{mockPatient.name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emergency text-emergency-foreground text-[9px] font-bold flex items-center justify-center">
              3
            </span>
          </button>
          <button className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
            <User className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>
      </motion.div>

      {/* Patient Card */}
      <motion.div
        variants={itemVariants}
        className="gradient-primary rounded-2xl p-5 text-primary-foreground"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm opacity-80">Patient ID: PT-2024-0832</p>
            <p className="text-lg font-bold mt-1">{mockPatient.name}</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 flex items-center justify-center text-xl font-bold">
            {mockPatient.bloodGroup}
          </div>
        </div>
        <div className="flex gap-6 text-sm">
          <div>
            <p className="opacity-70">Age</p>
            <p className="font-semibold">{mockPatient.age} yrs</p>
          </div>
          <div>
            <p className="opacity-70">Gender</p>
            <p className="font-semibold">{mockPatient.gender}</p>
          </div>
          <div>
            <p className="opacity-70">Blood Group</p>
            <p className="font-semibold">{mockPatient.bloodGroup}</p>
          </div>
        </div>
      </motion.div>

      {/* Health Metrics */}
      <motion.div variants={itemVariants}>
        <h2 className="text-base font-bold text-foreground mb-3">Health Vitals</h2>
        <div className="grid grid-cols-3 gap-3">
          {healthMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-card rounded-xl p-3 shadow-card border border-border text-center"
            >
              <metric.icon className={`w-5 h-5 mx-auto mb-1.5 ${metric.color}`} />
              <p className="text-lg font-bold text-foreground">{metric.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{metric.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-base font-bold text-foreground mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-3">
          <QuickActionCard
            icon={CalendarDays}
            label="Book OPD"
            onClick={() => navigate("/opd")}
          />
          <QuickActionCard
            icon={Siren}
            label="Emergency"
            variant="emergency"
            onClick={() => navigate("/emergency")}
          />
          <QuickActionCard
            icon={Pill}
            label="Medicine"
            onClick={() => navigate("/medicine")}
          />
          <QuickActionCard
            icon={FileText}
            label="Records"
            onClick={() => navigate("/records")}
          />
          <QuickActionCard
            icon={Upload}
            label="Upload"
            onClick={() => navigate("/records")}
          />
          <QuickActionCard
            icon={Activity}
            label="Vitals"
            variant="primary"
            onClick={() => navigate("/records")}
          />
        </div>
      </motion.div>

      {/* Upcoming Appointments */}
      <motion.div variants={itemVariants}>
        <h2 className="text-base font-bold text-foreground mb-3">Upcoming Appointments</h2>
        <div className="space-y-3">
          {upcomingAppointments.map((apt) => (
            <div
              key={apt.id}
              className="bg-card rounded-xl p-4 shadow-card border border-border flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                <CalendarDays className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">
                  {apt.doctor}
                </p>
                <p className="text-xs text-muted-foreground">{apt.specialty}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{apt.date}</p>
              </div>
              <StatusBadge
                status={apt.status}
                label={apt.status === "active" ? "Today" : "Upcoming"}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PatientDashboard;
