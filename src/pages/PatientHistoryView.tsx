import { ArrowLeft, Heart, Droplets, Activity, FileText, AlertTriangle, Pill, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import type { OPDPatient } from "./DoctorDashboard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockHistory = {
  visits: [
    { date: "2025-12-15", diagnosis: "Hypertensive episode", doctor: "Dr. Priya Patel", notes: "BP was 160/100. Adjusted medication dosage." },
    { date: "2025-09-08", diagnosis: "Routine checkup", doctor: "Dr. Priya Patel", notes: "All vitals normal. Continue current medication." },
    { date: "2025-06-20", diagnosis: "Chest pain evaluation", doctor: "Dr. Arjun Mehta", notes: "ECG normal. Stress test recommended." },
    { date: "2025-01-12", diagnosis: "Flu & fever", doctor: "Dr. Neha Singh", notes: "Prescribed antibiotics for 5 days. Rest advised." },
  ],
  prescriptions: [
    { date: "2025-12-15", medicines: ["Amlodipine 10mg", "Atorvastatin 20mg"], doctor: "Dr. Priya Patel" },
    { date: "2025-09-08", medicines: ["Amlodipine 5mg", "Aspirin 75mg"], doctor: "Dr. Priya Patel" },
    { date: "2025-01-12", medicines: ["Amoxicillin 500mg", "Paracetamol 650mg"], doctor: "Dr. Neha Singh" },
  ],
  bpData: [
    { month: "Jul", systolic: 135, diastolic: 88 },
    { month: "Aug", systolic: 130, diastolic: 85 },
    { month: "Sep", systolic: 125, diastolic: 82 },
    { month: "Oct", systolic: 128, diastolic: 84 },
    { month: "Nov", systolic: 140, diastolic: 92 },
    { month: "Dec", systolic: 160, diastolic: 100 },
  ],
  sugarData: [
    { month: "Jul", fasting: 105, pp: 140 },
    { month: "Aug", fasting: 100, pp: 135 },
    { month: "Sep", fasting: 98, pp: 130 },
    { month: "Oct", fasting: 102, pp: 138 },
    { month: "Nov", fasting: 110, pp: 150 },
    { month: "Dec", fasting: 108, pp: 145 },
  ],
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

interface PatientHistoryViewProps {
  patient: OPDPatient;
  onBack: () => void;
  onWritePrescription: () => void;
}

const PatientHistoryView = ({ patient, onBack, onWritePrescription }: PatientHistoryViewProps) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="px-5 pt-6 pb-4 space-y-5"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-foreground">Patient History</h1>
          <p className="text-xs text-muted-foreground">{patient.id}</p>
        </div>
        <button
          onClick={onWritePrescription}
          className="px-4 py-2 rounded-xl gradient-primary text-primary-foreground text-xs font-semibold shadow-card"
        >
          Prescribe
        </button>
      </motion.div>

      {/* Patient Summary Card */}
      <motion.div variants={itemVariants} className="gradient-primary rounded-2xl p-5 text-primary-foreground">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-lg font-bold">{patient.name}</p>
            <p className="text-sm opacity-80">
              {patient.age}y • {patient.gender} • {patient.bloodGroup}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-primary-foreground/20 flex items-center justify-center text-base font-bold">
            {patient.bloodGroup}
          </div>
        </div>
        <div className="flex gap-4 text-sm">
          <div>
            <p className="opacity-70">Phone</p>
            <p className="font-medium">{patient.phone}</p>
          </div>
        </div>
      </motion.div>

      {/* Alerts Row */}
      {(patient.allergies.length > 0 || patient.chronicDiseases.length > 0) && (
        <motion.div variants={itemVariants} className="flex gap-2 flex-wrap">
          {patient.allergies.map((a) => (
            <span key={a} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emergency/10 text-emergency text-xs font-semibold">
              <AlertTriangle className="w-3 h-3" /> {a}
            </span>
          ))}
          {patient.chronicDiseases.map((d) => (
            <span key={d} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-warning/10 text-warning text-xs font-semibold">
              <Heart className="w-3 h-3" /> {d}
            </span>
          ))}
        </motion.div>
      )}

      {/* BP Chart */}
      <motion.div variants={itemVariants} className="bg-card rounded-xl p-4 shadow-card border border-border">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-emergency" />
          <h3 className="text-sm font-bold text-foreground">Blood Pressure Trend</h3>
        </div>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockHistory.bpData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} domain={[60, 180]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="systolic" stroke="hsl(var(--emergency))" strokeWidth={2} dot={{ r: 3 }} name="Systolic" />
              <Line type="monotone" dataKey="diastolic" stroke="hsl(var(--info))" strokeWidth={2} dot={{ r: 3 }} name="Diastolic" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Sugar Chart */}
      <motion.div variants={itemVariants} className="bg-card rounded-xl p-4 shadow-card border border-border">
        <div className="flex items-center gap-2 mb-3">
          <Droplets className="w-4 h-4 text-info" />
          <h3 className="text-sm font-bold text-foreground">Blood Sugar Trend</h3>
        </div>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockHistory.sugarData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="fasting" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} name="Fasting" />
              <Line type="monotone" dataKey="pp" stroke="hsl(var(--warning))" strokeWidth={2} dot={{ r: 3 }} name="Post-meal" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Visit Timeline */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Visit History</h3>
        </div>
        <div className="space-y-3">
          {mockHistory.visits.map((visit, idx) => (
            <div key={idx} className="relative pl-6 before:absolute before:left-[7px] before:top-6 before:bottom-0 before:w-0.5 before:bg-border last:before:hidden">
              <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-card" />
              <div className="bg-card rounded-xl p-3.5 shadow-card border border-border">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-semibold text-primary">{visit.date}</p>
                  <p className="text-[10px] text-muted-foreground">{visit.doctor}</p>
                </div>
                <p className="text-sm font-semibold text-foreground">{visit.diagnosis}</p>
                <p className="text-xs text-muted-foreground mt-1">{visit.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Past Prescriptions */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-3">
          <Pill className="w-4 h-4 text-success" />
          <h3 className="text-sm font-bold text-foreground">Past Prescriptions</h3>
        </div>
        <div className="space-y-3">
          {mockHistory.prescriptions.map((rx, idx) => (
            <div key={idx} className="bg-card rounded-xl p-3.5 shadow-card border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-primary">{rx.date}</p>
                <p className="text-[10px] text-muted-foreground">{rx.doctor}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {rx.medicines.map((med) => (
                  <span key={med} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                    <FileText className="w-3 h-3" /> {med}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PatientHistoryView;
