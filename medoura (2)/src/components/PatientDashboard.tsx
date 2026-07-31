import React from "react";
import { PatientProfile, Doctor, Appointment, CurrencyCode } from "../types";
import { formatFee } from "../utils/formatters";
import { Activity, FileText, Award, MapPin, FolderHeart, AlertTriangle, Calendar, Clock, Sparkles, ChevronRight, PhoneCall, ShieldCheck, HeartPulse, Stethoscope, ArrowRight, Globe, Zap } from "lucide-react";

interface PatientDashboardProps {
  patient: PatientProfile;
  appointments: Appointment[];
  doctors: Doctor[];
  onNavigateTab: (tab: string) => void;
  onTriggerSOS: () => void;
  onBookDoctor: (doctor: Doctor) => void;
  isSeniorFont: boolean;
  currentCurrency?: CurrencyCode;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  patient,
  appointments,
  doctors,
  onNavigateTab,
  onTriggerSOS,
  onBookDoctor,
  isSeniorFont,
  currentCurrency = "USD",
}) => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 3D Glass Hero Banner */}
      <div className="relative rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white border border-slate-800">
        {/* Decorative Glowing 3D Orbs */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-0 left-1/3 -mb-10 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 text-xs font-bold px-3.5 py-1.5 rounded-full border border-cyan-400/30 backdrop-blur-md">
              <HeartPulse className="w-4 h-4 text-cyan-400 animate-pulse" />
              AI Medical Operations Command Center
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-display">
              Welcome back, <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-blue-300 bg-clip-text text-transparent">{patient.name}</span>
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Primary Location: <span className="font-bold text-white">{patient.locality}, {patient.city}</span> • Emergency Guardian: <span className="font-bold text-white">{patient.emergencyContactName} ({patient.emergencyContactPhone})</span>
            </p>

            {/* Quick Stats Pill */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold text-slate-300">
              <span className="bg-slate-800/80 px-3 py-1 rounded-xl border border-slate-700">
                Blood Group: <strong className="text-red-400">{patient.bloodGroup}</strong>
              </span>
              <span className="bg-slate-800/80 px-3 py-1 rounded-xl border border-slate-700">
                Known Allergies: <strong className="text-amber-300">{patient.knownAllergies.join(", ") || "None"}</strong>
              </span>
            </div>
          </div>

          {/* Big Red 3D SOS Button */}
          <button
            onClick={onTriggerSOS}
            className="relative group bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-600 active:scale-95 text-white font-black px-7 py-5 rounded-2xl shadow-2xl shadow-red-600/50 flex items-center gap-4 text-base shrink-0 transition-all border border-red-400/40 glow-red"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform">
              <AlertTriangle className="w-7 h-7 animate-bounce text-amber-300" />
            </div>
            <div className="text-left">
              <div className="text-xs text-red-200 font-extrabold uppercase tracking-wider">CRITICAL RED ALERT</div>
              <div className="text-lg font-black tracking-wide">1-TAP EMERGENCY SOS</div>
            </div>
          </button>
        </div>
      </div>

      {/* 3D Action Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-600" />
            Core AI Healthcare Suite
          </h2>
          <span className="text-xs text-slate-500 font-semibold">Hover to interact</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Card 0: Project SentinelAI Outbreak Radar */}
          <div
            onClick={() => onNavigateTab("sentinel")}
            className="glass-card rounded-3xl p-6 border-2 border-cyan-500/40 shadow-xl card-3d-hover cursor-pointer group flex flex-col justify-between relative overflow-hidden bg-slate-900 text-white"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/10 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform"></div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform">
                  <Globe className="w-6 h-6 text-slate-950 animate-pulse" />
                </div>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 uppercase tracking-wider">
                  Mission Control
                </span>
              </div>

              <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors font-display">
                Project SentinelAI
              </h3>

              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-medium">
                AI Disease Outbreak Early Warning Engine. Scrapes multilingual news NLP, pharmacy sales, and climate vector data to predict outbreaks 8+ days before hospital confirmation.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-xs font-black text-cyan-400">
              <span className="flex items-center gap-1.5">Open Outbreak Radar Map</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Card 1: Prescription Decoder */}
          <div
            onClick={() => onNavigateTab("prescription")}
            className="glass-card rounded-3xl p-6 border border-slate-200/80 shadow-md card-3d-hover cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform"></div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 text-white flex items-center justify-center font-bold mb-4 shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
                <FileText className="w-7 h-7" />
              </div>

              <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                AI Prescription Decoder
              </h3>

              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                Scan messy doctor slips. AI converts illegible handwriting into clear digital dosage schedules & side-effect alerts.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
              <span className="flex items-center gap-1">Scan Consultation Slip</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Card 2: AI Triage & Voice Mode */}
          <div
            onClick={() => onNavigateTab("triage")}
            className="glass-card rounded-3xl p-6 border border-slate-200/80 shadow-md card-3d-hover cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform"></div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center font-bold mb-4 shadow-lg shadow-teal-500/25 group-hover:scale-110 transition-transform">
                <Activity className="w-7 h-7" />
              </div>

              <h3 className="text-lg font-black text-slate-900 group-hover:text-teal-600 transition-colors">
                AI Symptom Triage & Voice Mode
              </h3>

              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                Speak out loud or type symptoms. Instantly assesses emergency level and links top specialists.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-600">
              <span className="flex items-center gap-1">Check Symptoms with Voice</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Card 3: Top Rated Leaderboard */}
          <div
            onClick={() => onNavigateTab("leaderboard")}
            className="glass-card rounded-3xl p-6 border border-slate-200/80 shadow-md card-3d-hover cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform"></div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center font-bold mb-4 shadow-lg shadow-amber-500/25 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7" />
              </div>

              <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                Global Top Doctors Ranks
              </h3>

              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                Monthly verified leaderboard ranking top physicians based on patient satisfaction, upvotes, and response speed.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-600">
              <span className="flex items-center gap-1">Browse Top Doctors</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Card 4: Digital Health Vault */}
          <div
            onClick={() => onNavigateTab("vault")}
            className="glass-card rounded-3xl p-6 border border-slate-200/80 shadow-md card-3d-hover cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform"></div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold mb-4 shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform">
                <FolderHeart className="w-7 h-7" />
              </div>

              <h3 className="text-lg font-black text-slate-900 group-hover:text-purple-600 transition-colors">
                Encrypted Health Vault
              </h3>

              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                256-bit encrypted record vault categorizing lab reports, X-rays, and prescription history.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-600">
              <span className="flex items-center gap-1">Open Vault Records</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Card 5: Interactive Map */}
          <div
            onClick={() => onNavigateTab("map")}
            className="glass-card rounded-3xl p-6 border border-slate-200/80 shadow-md card-3d-hover cursor-pointer group flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform"></div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold mb-4 shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform">
                <MapPin className="w-7 h-7" />
              </div>

              <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                Hospital & OPD Vector Map
              </h3>

              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                Locate nearby verified clinics and emergency ICUs on an interactive vector map with live availability.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span className="flex items-center gap-1">Open Interactive Map</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* Top Local Doctor Spotlight Card */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Top Verified Doctor
                </span>
                <span className="text-amber-400 font-bold text-xs">★ {doctors[0]?.rating}</span>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <img
                  src={doctors[0]?.avatar}
                  alt={doctors[0]?.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-400/50"
                />
                <div>
                  <h4 className="font-bold text-white text-base flex items-center gap-1">
                    {doctors[0]?.name}
                    {doctors[0]?.blueTickVerified && <span className="text-cyan-400 text-xs font-black">✓</span>}
                  </h4>
                  <p className="text-xs text-slate-300">{doctors[0]?.title}</p>
                  <p className="text-[11px] text-cyan-300 font-semibold mt-0.5">
                    Consult Fee: {formatFee(doctors[0]?.locations[0]?.consultationFee || 700, currentCurrency)}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onBookDoctor(doctors[0])}
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black py-2.5 rounded-xl text-xs w-full shadow-lg shadow-cyan-500/30 transition-all"
            >
              1-Tap Book OPD Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Confirmed Appointments Section */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Scheduled OPD & Teleconsult Visits
          </h2>

          <span className="bg-blue-50 text-blue-700 text-xs font-extrabold px-3 py-1 rounded-full border border-blue-200">
            {appointments.length} Active Tokens
          </span>
        </div>

        {appointments.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 font-medium">
            No upcoming appointments. Select any doctor above to reserve an OPD token.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appointments.map((app) => (
              <div
                key={app.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-blue-300 transition-all shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-xs">
                      Token #{app.tokenNumber}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      {app.consultationType}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base mt-3">{app.doctorName}</h3>
                  <p className="text-xs text-slate-500 font-medium">{app.specialty} • {app.locationName}</p>

                  <div className="flex items-center gap-4 text-xs font-bold text-slate-700 mt-2 bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="flex items-center gap-1.5 text-blue-700">
                      <Calendar className="w-3.5 h-3.5" /> {app.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-slate-500" /> {app.timeSlot}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Status: <strong className="text-emerald-700 font-extrabold">{app.status}</strong></span>
                  <span className="text-slate-400 font-mono text-[10px]">{app.id}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

