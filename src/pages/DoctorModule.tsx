import { useState } from "react";
import DoctorDashboard, { type OPDPatient } from "./DoctorDashboard";
import PatientHistoryView from "./PatientHistoryView";
import PrescriptionWriter from "./PrescriptionWriter";

type DoctorView = "dashboard" | "history" | "prescription";

const DoctorModule = () => {
  const [view, setView] = useState<DoctorView>("dashboard");
  const [selectedPatient, setSelectedPatient] = useState<OPDPatient | null>(null);

  const handleViewPatient = (patient: OPDPatient) => {
    setSelectedPatient(patient);
    setView("history");
  };

  const handleWritePrescription = (patient: OPDPatient) => {
    setSelectedPatient(patient);
    setView("prescription");
  };

  const handleBack = () => {
    setView("dashboard");
    setSelectedPatient(null);
  };

  if (view === "history" && selectedPatient) {
    return (
      <PatientHistoryView
        patient={selectedPatient}
        onBack={handleBack}
        onWritePrescription={() => setView("prescription")}
      />
    );
  }

  if (view === "prescription" && selectedPatient) {
    return <PrescriptionWriter patient={selectedPatient} onBack={handleBack} />;
  }

  return (
    <DoctorDashboard
      onViewPatient={handleViewPatient}
      onWritePrescription={handleWritePrescription}
    />
  );
};

export default DoctorModule;
