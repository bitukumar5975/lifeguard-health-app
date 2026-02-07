import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Building2,
  Stethoscope,
  CalendarDays,
  Clock,
  ClipboardList,
  ChevronRight,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const hospitals = [
  { id: 1, name: "City General Hospital", distance: "2.3 km", rating: 4.5 },
  { id: 2, name: "Apollo Health Center", distance: "3.8 km", rating: 4.8 },
  { id: 3, name: "Max Super Specialty", distance: "5.1 km", rating: 4.7 },
];

const doctors = [
  { id: 1, name: "Dr. Priya Patel", specialty: "Cardiologist", fee: "₹500", slots: 3 },
  { id: 2, name: "Dr. Arjun Mehta", specialty: "General Medicine", fee: "₹300", slots: 5 },
  { id: 3, name: "Dr. Sneha Gupta", specialty: "Orthopedic", fee: "₹600", slots: 2 },
  { id: 4, name: "Dr. Vikram Singh", specialty: "Neurologist", fee: "₹700", slots: 1 },
];

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "2:00 PM", "2:30 PM", "3:00 PM",
  "3:30 PM", "4:00 PM",
];

type Step = "hospital" | "doctor" | "slot" | "confirm" | "done";

const OPDBooking = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("hospital");
  const [selectedHospital, setSelectedHospital] = useState<typeof hospitals[0] | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [symptoms, setSymptoms] = useState("");

  const handleBook = () => {
    setStep("done");
  };

  const stepTitles: Record<Step, string> = {
    hospital: "Select Hospital",
    doctor: "Select Doctor",
    slot: "Choose Slot",
    confirm: "Confirm Booking",
    done: "Booked!",
  };

  return (
    <div className="px-5 pt-6 pb-4 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => {
            if (step === "hospital") navigate("/");
            else if (step === "doctor") setStep("hospital");
            else if (step === "slot") setStep("doctor");
            else if (step === "confirm") setStep("slot");
            else navigate("/");
          }}
          className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-foreground">OPD Booking</h1>
          <p className="text-sm text-muted-foreground">{stepTitles[step]}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-1 mb-6">
        {["hospital", "doctor", "slot", "confirm"].map((s, i) => (
          <div
            key={s}
            className={`h-1 flex-1 rounded-full transition-colors ${
              ["hospital", "doctor", "slot", "confirm"].indexOf(step) >= i
                ? "gradient-primary"
                : "bg-muted"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === "hospital" && (
          <motion.div
            key="hospital"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-3"
          >
            {hospitals.map((h) => (
              <button
                key={h.id}
                onClick={() => {
                  setSelectedHospital(h);
                  setStep("doctor");
                }}
                className="w-full bg-card rounded-xl p-4 shadow-card border border-border flex items-center gap-4 text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{h.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {h.distance} • ⭐ {h.rating}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </motion.div>
        )}

        {step === "doctor" && (
          <motion.div
            key="doctor"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-3"
          >
            <p className="text-xs text-muted-foreground mb-2">
              at {selectedHospital?.name}
            </p>
            {doctors.map((d) => (
              <button
                key={d.id}
                onClick={() => {
                  setSelectedDoctor(d);
                  setStep("slot");
                }}
                className="w-full bg-card rounded-xl p-4 shadow-card border border-border flex items-center gap-4 text-left"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                  <Stethoscope className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.specialty}</p>
                  <p className="text-xs text-primary font-medium mt-0.5">{d.fee}</p>
                </div>
                <div className="text-right">
                  <StatusBadge
                    status={d.slots > 2 ? "active" : "pending"}
                    label={`${d.slots} slots`}
                  />
                </div>
              </button>
            ))}
          </motion.div>
        )}

        {step === "slot" && (
          <motion.div
            key="slot"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-5"
          >
            {/* Date Selection */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-primary" /> Select Date
              </h3>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {["Today", "Tomorrow", "Wed 12", "Thu 13", "Fri 14"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDate(d)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                      selectedDate === d
                        ? "gradient-primary text-primary-foreground"
                        : "bg-card border border-border text-foreground"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> Select Time
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      selectedSlot === slot
                        ? "gradient-primary text-primary-foreground"
                        : "bg-card border border-border text-foreground"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Symptoms */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-primary" /> Symptoms (Optional)
              </h3>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe your symptoms..."
                className="w-full bg-card border border-border rounded-xl p-3 text-sm text-foreground placeholder:text-muted-foreground resize-none h-24 focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={!selectedSlot}
              onClick={() => setStep("confirm")}
            >
              Continue
            </Button>
          </motion.div>
        )}

        {step === "confirm" && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <div className="bg-card rounded-2xl p-5 shadow-card border border-border space-y-4">
              <h3 className="font-bold text-foreground">Booking Summary</h3>
              {[
                { label: "Hospital", value: selectedHospital?.name || "" },
                { label: "Doctor", value: selectedDoctor?.name || "" },
                { label: "Specialty", value: selectedDoctor?.specialty || "" },
                { label: "Date", value: selectedDate },
                { label: "Time", value: selectedSlot },
                { label: "Fee", value: selectedDoctor?.fee || "" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
              {symptoms && (
                <div>
                  <p className="text-sm text-muted-foreground">Symptoms</p>
                  <p className="text-sm text-foreground mt-1">{symptoms}</p>
                </div>
              )}
            </div>

            <Button size="lg" className="w-full" onClick={handleBook}>
              Confirm Booking
            </Button>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center mb-4"
            >
              <CheckCircle2 className="w-10 h-10 text-success" />
            </motion.div>
            <h2 className="text-xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
            <p className="text-sm text-muted-foreground mb-1">
              {selectedDoctor?.name} • {selectedDoctor?.specialty}
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              {selectedDate} at {selectedSlot}
            </p>
            <Button onClick={() => navigate("/")} className="w-full max-w-[200px]">
              Back to Home
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OPDBooking;
