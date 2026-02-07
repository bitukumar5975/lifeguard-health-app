import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Phone,
  Shield,
  Stethoscope,
  Siren,
  Pill,
  ArrowRight,
  User,
  Truck,
  Building2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Screen = "splash" | "role" | "phone" | "otp";

const roles = [
  { id: "patient", label: "Patient", icon: User, description: "Book OPD, manage health" },
  { id: "doctor", label: "Doctor", icon: Stethoscope, description: "Manage patients & prescriptions" },
  { id: "ambulance", label: "Ambulance Driver", icon: Truck, description: "Handle emergency requests" },
  { id: "admin", label: "Admin", icon: Building2, description: "System administration" },
];

const features = [
  { icon: Stethoscope, label: "Smart OPD" },
  { icon: Siren, label: "Emergency SOS" },
  { icon: Pill, label: "Medicine Care" },
  { icon: Heart, label: "Health Records" },
];

const LoginScreen = () => {
  const navigate = useNavigate();
  const [screen, setScreen] = useState<Screen>("splash");
  const [selectedRole, setSelectedRole] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleVerifyOtp = () => {
    if (selectedRole === "doctor") {
      navigate("/doctor");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AnimatePresence mode="wait">
        {screen === "splash" && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center px-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center mb-6 shadow-elevated"
            >
              <Heart className="w-12 h-12 text-primary-foreground" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-bold text-foreground text-center mb-2"
            >
              Smart OPD
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground text-center mb-8"
            >
              Lifetime Health & Emergency Care
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-4 gap-4 mb-10"
            >
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-1.5">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-[10px] text-muted-foreground text-center font-medium">
                    {f.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <Button size="xl" className="w-full max-w-xs" onClick={() => setScreen("role")}>
              Get Started <ArrowRight className="w-5 h-5 ml-1" />
            </Button>
          </motion.div>
        )}

        {screen === "role" && (
          <motion.div
            key="role"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="flex-1 px-6 pt-16"
          >
            <h1 className="text-2xl font-bold text-foreground mb-2">Who are you?</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Select your role to continue
            </p>

            <div className="space-y-3">
              {roles.map((role) => (
                <motion.button
                  key={role.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setSelectedRole(role.id);
                    setScreen("phone");
                  }}
                  className={`w-full bg-card rounded-xl p-4 shadow-card border flex items-center gap-4 text-left transition-all ${
                    selectedRole === role.id
                      ? "border-primary ring-2 ring-ring/30"
                      : "border-border"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <role.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{role.label}</p>
                    <p className="text-xs text-muted-foreground">{role.description}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {screen === "phone" && (
          <motion.div
            key="phone"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="flex-1 px-6 pt-16"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Your Phone Number</h1>
            <p className="text-sm text-muted-foreground mb-8">
              We'll send you a verification code
            </p>

            <div className="mb-6">
              <div className="flex items-center bg-card border border-border rounded-xl overflow-hidden">
                <span className="px-4 text-sm font-medium text-foreground border-r border-border">
                  +91
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="Enter phone number"
                  className="flex-1 px-4 py-3.5 text-sm bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={phone.length !== 10}
              onClick={() => setScreen("otp")}
            >
              Send OTP <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </motion.div>
        )}

        {screen === "otp" && (
          <motion.div
            key="otp"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="flex-1 px-6 pt-16"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Verify OTP</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Enter the 6-digit code sent to +91 {phone}
            </p>

            <div className="flex gap-2 justify-center mb-8">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={otp[i] || ""}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    const newOtp = otp.split("");
                    newOtp[i] = val;
                    setOtp(newOtp.join(""));
                    if (val && e.target.nextElementSibling) {
                      (e.target.nextElementSibling as HTMLInputElement).focus();
                    }
                  }}
                  className="w-12 h-14 rounded-xl border border-border bg-card text-center text-lg font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              ))}
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={otp.length !== 6}
              onClick={handleVerifyOtp}
            >
              Verify & Continue
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-4">
              Didn't receive code?{" "}
              <button className="text-primary font-semibold">Resend</button>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoginScreen;
