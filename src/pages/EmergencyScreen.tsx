import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Siren,
  MapPin,
  Phone,
  Clock,
  Truck,
  Heart,
  AlertTriangle,
  Navigation,
  CheckCircle2,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const nearbyAmbulances = [
  { id: 1, vehicle: "AMB-1234", distance: "1.2 km", eta: "4 min", type: "ICU" },
  { id: 2, vehicle: "AMB-5678", distance: "2.5 km", eta: "8 min", type: "Basic" },
  { id: 3, vehicle: "AMB-9012", distance: "3.1 km", eta: "10 min", type: "Advanced" },
];

type BookingState = "idle" | "confirming" | "booked" | "tracking";

const EmergencyScreen = () => {
  const [bookingState, setBookingState] = useState<BookingState>("idle");
  const [selectedAmbulance, setSelectedAmbulance] = useState<typeof nearbyAmbulances[0] | null>(null);

  const handleEmergencyPress = () => {
    setBookingState("confirming");
  };

  const handleConfirmBooking = (ambulance: typeof nearbyAmbulances[0]) => {
    setSelectedAmbulance(ambulance);
    setBookingState("booked");
    setTimeout(() => setBookingState("tracking"), 2000);
  };

  const handleCancel = () => {
    setBookingState("idle");
    setSelectedAmbulance(null);
  };

  return (
    <div className="px-5 pt-6 pb-4 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Siren className="w-6 h-6 text-emergency" />
            Emergency
          </h1>
          <p className="text-sm text-muted-foreground">One tap to save a life</p>
        </div>
        <StatusBadge status="active" label="Services Active" />
      </div>

      <AnimatePresence mode="wait">
        {bookingState === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Emergency Button */}
            <div className="flex flex-col items-center py-8">
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={handleEmergencyPress}
                className="relative w-44 h-44 rounded-full gradient-emergency shadow-emergency flex flex-col items-center justify-center animate-pulse-emergency"
              >
                <Siren className="w-14 h-14 text-emergency-foreground mb-2" />
                <span className="text-emergency-foreground font-bold text-lg">SOS</span>
                <span className="text-emergency-foreground/80 text-xs">Tap for Help</span>
              </motion.button>
              <p className="text-sm text-muted-foreground mt-4 text-center max-w-[240px]">
                Press the emergency button to request an ambulance to your location
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card rounded-xl p-4 shadow-card border border-border">
                <MapPin className="w-5 h-5 text-primary mb-2" />
                <p className="text-xs text-muted-foreground">Your Location</p>
                <p className="text-sm font-semibold text-foreground">Auto-detected</p>
              </div>
              <div className="bg-card rounded-xl p-4 shadow-card border border-border">
                <Truck className="w-5 h-5 text-primary mb-2" />
                <p className="text-xs text-muted-foreground">Nearby Ambulances</p>
                <p className="text-sm font-semibold text-foreground">{nearbyAmbulances.length} Available</p>
              </div>
            </div>

            {/* Emergency Contacts */}
            <div>
              <h2 className="text-base font-bold text-foreground mb-3">Emergency Contacts</h2>
              <div className="space-y-2">
                {[
                  { name: "Emergency Helpline", number: "112" },
                  { name: "Ambulance Service", number: "108" },
                ].map((contact) => (
                  <div
                    key={contact.number}
                    className="bg-card rounded-xl p-4 shadow-card border border-border flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emergency/10 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-emergency" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{contact.name}</p>
                        <p className="text-xs text-muted-foreground">{contact.number}</p>
                      </div>
                    </div>
                    <Button variant="outline-primary" size="sm">
                      Call
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {bookingState === "confirming" && (
          <motion.div
            key="confirming"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="bg-emergency/10 rounded-2xl p-4 border border-emergency/30">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-emergency" />
                <p className="text-sm font-bold text-emergency">Confirm Emergency</p>
              </div>
              <p className="text-xs text-muted-foreground">
                Your health data will be shared with the ambulance and hospital.
              </p>
            </div>

            <h2 className="text-base font-bold text-foreground">Select Ambulance</h2>
            <div className="space-y-3">
              {nearbyAmbulances.map((amb) => (
                <motion.button
                  key={amb.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleConfirmBooking(amb)}
                  className="w-full bg-card rounded-xl p-4 shadow-card border border-border flex items-center gap-4 text-left"
                >
                  <div className="w-12 h-12 rounded-xl bg-emergency/10 flex items-center justify-center shrink-0">
                    <Truck className="w-6 h-6 text-emergency" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{amb.vehicle}</p>
                    <p className="text-xs text-muted-foreground">{amb.type} Life Support</p>
                    <div className="flex gap-3 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {amb.distance}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> ETA {amb.eta}
                      </span>
                    </div>
                  </div>
                  <StatusBadge status="active" label="Available" />
                </motion.button>
              ))}
            </div>

            <Button variant="ghost" className="w-full" onClick={handleCancel}>
              <X className="w-4 h-4 mr-1" /> Cancel
            </Button>
          </motion.div>
        )}

        {(bookingState === "booked" || bookingState === "tracking") && selectedAmbulance && (
          <motion.div
            key="tracking"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Status Banner */}
            <div className="gradient-emergency rounded-2xl p-5 text-emergency-foreground">
              <div className="flex items-center gap-2 mb-3">
                {bookingState === "booked" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <Navigation className="w-6 h-6" />
                )}
                <p className="font-bold text-lg">
                  {bookingState === "booked" ? "Ambulance Booked!" : "Ambulance En Route"}
                </p>
              </div>
              <p className="text-sm opacity-90">
                {selectedAmbulance.vehicle} • {selectedAmbulance.type} Life Support
              </p>
              <div className="flex gap-4 mt-3">
                <div className="bg-emergency-foreground/20 rounded-lg px-3 py-2">
                  <p className="text-xs opacity-80">ETA</p>
                  <p className="font-bold">{selectedAmbulance.eta}</p>
                </div>
                <div className="bg-emergency-foreground/20 rounded-lg px-3 py-2">
                  <p className="text-xs opacity-80">Distance</p>
                  <p className="font-bold">{selectedAmbulance.distance}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card">
              <div className="h-48 bg-secondary flex items-center justify-center relative">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Live Tracking Map</p>
                  <p className="text-xs text-muted-foreground">Real-time location updates</p>
                </div>
                {/* Animated route dots */}
                <motion.div
                  animate={{ x: [0, 80], opacity: [1, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute left-1/3 top-1/2 w-2 h-2 rounded-full bg-emergency"
                />
              </div>
            </div>

            {/* Data Shared */}
            <div>
              <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4 text-emergency" />
                Health Data Shared
              </h2>
              <div className="bg-card rounded-xl p-4 shadow-card border border-border space-y-2">
                {[
                  { label: "Name", value: "Rahul Sharma" },
                  { label: "Age", value: "32 years" },
                  { label: "Blood Group", value: "O+" },
                  { label: "Allergies", value: "Penicillin" },
                  { label: "Conditions", value: "Mild Asthma" },
                  { label: "Emergency Contact", value: "+91 98765 43210" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium text-foreground">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Driver Status */}
            <div>
              <h2 className="text-base font-bold text-foreground mb-3">Driver Status</h2>
              <div className="space-y-2">
                {[
                  { step: "Request Accepted", done: true },
                  { step: "On the Way", done: bookingState === "tracking" },
                  { step: "Patient Picked Up", done: false },
                  { step: "Reached Hospital", done: false },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        s.done
                          ? "bg-success text-success-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {s.done ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <span className="text-xs font-bold">{i + 1}</span>
                      )}
                    </div>
                    <p
                      className={`text-sm ${
                        s.done ? "font-semibold text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {s.step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="destructive" className="w-full" onClick={handleCancel}>
              Cancel Emergency
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmergencyScreen;
