import { useState } from "react";
import { ArrowLeft, Plus, Trash2, Send, FileText, Pill, Clock, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { OPDPatient } from "./DoctorDashboard";
import { toast } from "sonner";

interface MedicineEntry {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const frequencyOptions = [
  "Once daily",
  "Twice daily",
  "Three times daily",
  "Four times daily",
  "Every 8 hours",
  "Every 12 hours",
  "Before meals",
  "After meals",
  "At bedtime",
  "As needed (SOS)",
];

const durationOptions = [
  "3 days",
  "5 days",
  "7 days",
  "10 days",
  "14 days",
  "21 days",
  "30 days",
  "60 days",
  "90 days",
  "Ongoing",
];

interface PrescriptionWriterProps {
  patient: OPDPatient;
  onBack: () => void;
}

const PrescriptionWriter = ({ patient, onBack }: PrescriptionWriterProps) => {
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [followUpDays, setFollowUpDays] = useState("");
  const [medicines, setMedicines] = useState<MedicineEntry[]>([
    { id: "1", name: "", dosage: "", frequency: "", duration: "", instructions: "" },
  ]);

  const addMedicine = () => {
    setMedicines((prev) => [
      ...prev,
      { id: Date.now().toString(), name: "", dosage: "", frequency: "", duration: "", instructions: "" },
    ]);
  };

  const removeMedicine = (id: string) => {
    if (medicines.length <= 1) return;
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const updateMedicine = (id: string, field: keyof MedicineEntry, value: string) => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handleSubmit = () => {
    if (!diagnosis.trim()) {
      toast.error("Please enter a diagnosis");
      return;
    }
    const filledMeds = medicines.filter((m) => m.name.trim());
    if (filledMeds.length === 0) {
      toast.error("Please add at least one medicine");
      return;
    }
    toast.success("Prescription sent successfully!", {
      description: `Prescription for ${patient.name} has been saved and sent.`,
    });
    onBack();
  };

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
          <h1 className="text-lg font-bold text-foreground">Write Prescription</h1>
          <p className="text-xs text-muted-foreground">Digital Rx</p>
        </div>
        <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary-foreground" />
        </div>
      </motion.div>

      {/* Patient Summary */}
      <motion.div variants={itemVariants} className="bg-card rounded-xl p-4 shadow-card border border-border">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm font-bold text-foreground">{patient.name}</p>
            <p className="text-xs text-muted-foreground">
              {patient.age}y • {patient.gender} • {patient.bloodGroup} • Token #{patient.tokenNo}
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Symptoms:</span> {patient.symptoms}
        </p>
        {patient.allergies.length > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            <AlertTriangle className="w-3.5 h-3.5 text-emergency" />
            <span className="text-xs font-semibold text-emergency">
              Allergies: {patient.allergies.join(", ")}
            </span>
          </div>
        )}
      </motion.div>

      {/* Diagnosis */}
      <motion.div variants={itemVariants}>
        <label className="text-sm font-semibold text-foreground mb-1.5 block">Diagnosis *</label>
        <Input
          placeholder="Enter diagnosis..."
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          className="bg-card border-border"
        />
      </motion.div>

      {/* Medicines */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Pill className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground">Medicines</h2>
          </div>
          <button
            onClick={addMedicine}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </div>

        <AnimatePresence>
          <div className="space-y-4">
            {medicines.map((med, idx) => (
              <motion.div
                key={med.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-card rounded-xl p-4 shadow-card border border-border space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary">Medicine #{idx + 1}</span>
                  {medicines.length > 1 && (
                    <button onClick={() => removeMedicine(med.id)} className="text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <Input
                  placeholder="Medicine name (e.g. Amlodipine)"
                  value={med.name}
                  onChange={(e) => updateMedicine(med.id, "name", e.target.value)}
                  className="bg-background border-border text-sm"
                />

                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Dosage (e.g. 10mg)"
                    value={med.dosage}
                    onChange={(e) => updateMedicine(med.id, "dosage", e.target.value)}
                    className="bg-background border-border text-sm"
                  />
                  <Select
                    value={med.frequency}
                    onValueChange={(v) => updateMedicine(med.id, "frequency", v)}
                  >
                    <SelectTrigger className="bg-background border-border text-sm">
                      <SelectValue placeholder="Frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      {frequencyOptions.map((f) => (
                        <SelectItem key={f} value={f}>
                          {f}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Select
                    value={med.duration}
                    onValueChange={(v) => updateMedicine(med.id, "duration", v)}
                  >
                    <SelectTrigger className="bg-background border-border text-sm">
                      <SelectValue placeholder="Duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {durationOptions.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Instructions"
                    value={med.instructions}
                    onChange={(e) => updateMedicine(med.id, "instructions", e.target.value)}
                    className="bg-background border-border text-sm"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </motion.div>

      {/* Notes */}
      <motion.div variants={itemVariants}>
        <label className="text-sm font-semibold text-foreground mb-1.5 block">Clinical Notes</label>
        <Textarea
          placeholder="Additional notes, advice, or instructions for patient..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="bg-card border-border min-h-[80px]"
        />
      </motion.div>

      {/* Follow-up */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-1.5">
          <Clock className="w-4 h-4 text-primary" />
          <label className="text-sm font-semibold text-foreground">Follow-up After</label>
        </div>
        <Select value={followUpDays} onValueChange={setFollowUpDays}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue placeholder="Select follow-up period" />
          </SelectTrigger>
          <SelectContent>
            {["3 days", "5 days", "1 week", "2 weeks", "1 month", "3 months", "No follow-up needed"].map(
              (f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>
      </motion.div>

      {/* Submit */}
      <motion.div variants={itemVariants} className="pt-2 pb-4">
        <Button onClick={handleSubmit} size="xl" className="w-full gap-2">
          <Send className="w-5 h-5" />
          Send Prescription
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default PrescriptionWriter;
