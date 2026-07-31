/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserRole, Doctor, PatientProfile, VaultDocument, Appointment, PracticeLocation, CurrencyCode, LanguageCode } from "./types";
import {
  INITIAL_PATIENT,
  INITIAL_DOCTORS,
  INITIAL_VAULT_DOCUMENTS,
  INITIAL_APPOINTMENTS,
} from "./data/mockData";

import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { PatientDashboard } from "./components/PatientDashboard";
import { DoctorDashboard } from "./components/DoctorDashboard";
import { LeaderboardView } from "./components/LeaderboardView";
import { PrescriptionDecoderView } from "./components/PrescriptionDecoderView";
import { SmartTriageView } from "./components/SmartTriageView";
import { HealthVaultView } from "./components/HealthVaultView";
import { InteractiveMap } from "./components/InteractiveMap";
import { SentinelAIView } from "./components/SentinelAIView";
import { PracticeLocationsManager } from "./components/PracticeLocationsManager";
import { DoctorVerificationModal } from "./components/DoctorVerificationModal";
import { SOSDispatchModal } from "./components/SOSDispatchModal";
import { AppointmentBookingModal } from "./components/AppointmentBookingModal";
import { AuthModal } from "./components/AuthModal";

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>("patient");
  const [activeTab, setActiveTab] = useState<string>("home");

  // Authentication State
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: UserRole } | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Global Internationalization State
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyCode>("USD");
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>("en");

  // App State Data
  const [patient, setPatient] = useState<PatientProfile>(INITIAL_PATIENT);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [vaultDocuments, setVaultDocuments] = useState<VaultDocument[]>(INITIAL_VAULT_DOCUMENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);

  // Accessibility & Active Doctor Context
  const [isSeniorFont, setIsSeniorFont] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  // Modals
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [doctorForBooking, setDoctorForBooking] = useState<Doctor | null>(null);

  // Active Doctor persona for Doctor view (e.g. Dr. Ananya Roy)
  const [activeDoctor, setActiveDoctor] = useState<Doctor>(doctors[0]);

  // Role Switcher Handler
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === "doctor") {
      setActiveTab("doctor-dashboard");
    } else {
      setActiveTab("home");
    }
  };

  // Upvote / Like Doctor Handler
  const handleUpvoteDoctor = (doctorId: string) => {
    setDoctors((prev) =>
      prev.map((doc) => {
        if (doc.id === doctorId) {
          return {
            ...doc,
            likesCount: doc.likesCount + 1,
            monthlyPoints: doc.monthlyPoints + 10,
          };
        }
        return doc;
      })
    );
  };

  // Add Practice Location Handler for Doctor
  const handleUpdateDoctorLocations = (locations: PracticeLocation[]) => {
    const updated = { ...activeDoctor, locations };
    setActiveDoctor(updated);
    setDoctors((prev) => prev.map((d) => (d.id === activeDoctor.id ? updated : d)));
  };

  // Doctor Verification Complete Handler
  const handleDoctorVerificationComplete = (updatedDoctor: Doctor) => {
    setActiveDoctor(updatedDoctor);
    setDoctors((prev) => prev.map((d) => (d.id === updatedDoctor.id ? updatedDoctor : d)));
  };

  // Save to Health Vault Handler
  const handleAddVaultDocument = (doc: VaultDocument) => {
    setVaultDocuments((prev) => [doc, ...prev]);
  };

  const handleDeleteVaultDocument = (id: string) => {
    setVaultDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  // Booking Appointment Handler
  const handleConfirmAppointment = (newApp: Appointment) => {
    setAppointments((prev) => [newApp, ...prev]);
  };

  // Auth Success Handler
  const handleLoginSuccess = (userData: { email: string; name: string; role: UserRole }) => {
    setCurrentUser(userData);
    setCurrentRole(userData.role);
    if (userData.role === "patient") {
      setPatient((prev) => ({ ...prev, name: userData.name }));
      setActiveTab("home");
    } else {
      setActiveDoctor((prev) => ({ ...prev, name: userData.name }));
      setActiveTab("doctor-dashboard");
    }
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col ${isSeniorFont ? "text-lg leading-relaxed" : ""}`}>
      {/* Top Navigation Bar */}
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onTriggerSOS={() => setShowSOSModal(true)}
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        onOpenAuth={() => setShowAuthModal(true)}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
      />

      <div className="flex flex-1 relative">
        {/* Responsive Collapsible Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          currentRole={currentRole}
          onRoleChange={handleRoleChange}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onTriggerSOS={() => setShowSOSModal(true)}
          isSeniorFont={isSeniorFont}
          onToggleSeniorFont={() => setIsSeniorFont(!isSeniorFont)}
          currentCurrency={currentCurrency}
          onCurrencyChange={setCurrentCurrency}
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          currentUser={currentUser}
          onOpenAuth={() => setShowAuthModal(true)}
          onLogout={() => setCurrentUser(null)}
        />

        {/* Main Container */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* PATIENT ROLE VIEWS */}
        {currentRole === "patient" && (
          <>
            {activeTab === "sentinel" && <SentinelAIView />}

            {activeTab === "home" && (
              <PatientDashboard
                patient={patient}
                appointments={appointments}
                doctors={doctors}
                onNavigateTab={setActiveTab}
                onTriggerSOS={() => setShowSOSModal(true)}
                onBookDoctor={(doc) => setDoctorForBooking(doc)}
                isSeniorFont={isSeniorFont}
                currentCurrency={currentCurrency}
              />
            )}

            {activeTab === "triage" && (
              <SmartTriageView
                onTriggerSOS={() => setShowSOSModal(true)}
                doctors={doctors}
                onBookDoctor={(doc) => setDoctorForBooking(doc)}
                isSeniorFont={isSeniorFont}
              />
            )}

            {activeTab === "prescription" && (
              <PrescriptionDecoderView onSaveToVault={handleAddVaultDocument} />
            )}

            {activeTab === "leaderboard" && (
              <LeaderboardView
                doctors={doctors}
                onUpvoteDoctor={handleUpvoteDoctor}
                onBookDoctor={(doc) => setDoctorForBooking(doc)}
                currentCurrency={currentCurrency}
              />
            )}

            {activeTab === "map" && (
              <InteractiveMap
                doctors={doctors}
                onBookDoctor={(doc) => setDoctorForBooking(doc)}
              />
            )}

            {activeTab === "vault" && (
              <HealthVaultView
                documents={vaultDocuments}
                onAddDocument={handleAddVaultDocument}
                onDeleteDocument={handleDeleteVaultDocument}
              />
            )}
          </>
        )}

        {/* DOCTOR ROLE VIEWS */}
        {currentRole === "doctor" && (
          <>
            {activeTab === "sentinel" && <SentinelAIView />}

            {activeTab === "doctor-dashboard" && (
              <DoctorDashboard
                doctor={activeDoctor}
                appointments={appointments.filter((a) => a.doctorId === activeDoctor.id || true)}
                onNavigateTab={setActiveTab}
                onOpenVerificationModal={() => setShowVerificationModal(true)}
                currentCurrency={currentCurrency}
              />
            )}

            {activeTab === "verification" && (
              <DoctorVerificationModal
                doctor={activeDoctor}
                onVerificationComplete={handleDoctorVerificationComplete}
              />
            )}

            {activeTab === "locations" && (
              <PracticeLocationsManager
                doctor={activeDoctor}
                onUpdateLocations={handleUpdateDoctorLocations}
              />
            )}

            {activeTab === "leaderboard" && (
              <LeaderboardView
                doctors={doctors}
                onUpvoteDoctor={handleUpvoteDoctor}
                onBookDoctor={(doc) => setDoctorForBooking(doc)}
                currentCurrency={currentCurrency}
              />
            )}
          </>
        )}
      </main>
      </div>

      {/* Emergency SOS Modal Overlay */}
      {showSOSModal && <SOSDispatchModal onClose={() => setShowSOSModal(false)} />}

      {/* Doctor Verification Modal Overlay */}
      {showVerificationModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="max-w-2xl w-full">
            <DoctorVerificationModal
              doctor={activeDoctor}
              onVerificationComplete={(doc) => {
                handleDoctorVerificationComplete(doc);
                setShowVerificationModal(false);
              }}
              onClose={() => setShowVerificationModal(false)}
            />
          </div>
        </div>
      )}

      {/* Appointment Booking Modal Overlay */}
      {doctorForBooking && (
        <AppointmentBookingModal
          doctor={doctorForBooking}
          patient={patient}
          onConfirmBooking={handleConfirmAppointment}
          onClose={() => setDoctorForBooking(null)}
          currentCurrency={currentCurrency}
        />
      )}
      {/* Authentication Modal Overlay */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
        initialRole={currentRole}
      />
    </div>
  );
}

