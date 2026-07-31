import React from "react";
import { Doctor, Appointment, PracticeLocation, CurrencyCode } from "../types";
import { formatFee } from "../utils/formatters";
import { ShieldCheck, Building2, Calendar, Award, ThumbsUp, Clock, Plus, CheckCircle2, AlertCircle, ArrowRight, Sparkles } from "lucide-react";

interface DoctorDashboardProps {
  doctor: Doctor;
  appointments: Appointment[];
  onNavigateTab: (tab: string) => void;
  onOpenVerificationModal: () => void;
  currentCurrency?: CurrencyCode;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({
  doctor,
  appointments,
  onNavigateTab,
  onOpenVerificationModal,
  currentCurrency = "USD",
}) => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Doctor Header Glass Banner */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-teal-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none"></div>

        <div className="flex items-start sm:items-center gap-5 relative z-10">
          <div className="relative shrink-0">
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="w-24 h-24 rounded-3xl object-cover border-2 border-teal-400/60 shadow-xl"
            />
            {doctor.blueTickVerified && (
              <span
                className="absolute -bottom-2 -right-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 rounded-full w-8 h-8 flex items-center justify-center text-sm font-black shadow-lg ring-4 ring-slate-900"
                title="Global Certified Medical Blue Tick"
              >
                ✓
              </span>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-black text-white font-display">{doctor.name}</h1>
              {doctor.blueTickVerified ? (
                <span className="bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  International Blue Tick Verified
                </span>
              ) : (
                <span className="bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  Unverified (Upload Council Proof)
                </span>
              )}
            </div>

            <p className="text-sm text-teal-300 font-bold">
              {doctor.title} • {doctor.specialty} • {doctor.experienceYears} Years Clinical Exp
            </p>

            <p className="text-xs text-slate-300">
              Locality: <span className="font-bold text-white">{doctor.locality}, {doctor.city}</span> • Council: <span className="font-bold text-cyan-200">{doctor.issuingCouncil || "Global Medical Registry"}</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 relative z-10">
          {!doctor.blueTickVerified && (
            <button
              onClick={onOpenVerificationModal}
              className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black px-5 py-3.5 rounded-2xl text-xs flex items-center gap-2 shadow-xl shadow-amber-400/20 active:scale-95 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              Apply Blue Tick Verification
            </button>
          )}

          <button
            onClick={() => onNavigateTab("locations")}
            className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-extrabold px-5 py-3.5 rounded-2xl text-xs flex items-center gap-2 shadow-xl shadow-teal-500/20 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            Register Working Location
          </button>
        </div>
      </div>

      {/* 3D Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md card-3d-hover flex items-center justify-between">
          <div>
            <div className="text-3xl font-black text-slate-900">#{doctor.monthlyRank}</div>
            <div className="text-xs text-slate-500 font-bold mt-1">Locality Leaderboard Rank</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md card-3d-hover flex items-center justify-between">
          <div>
            <div className="text-3xl font-black text-slate-900">{doctor.likesCount}</div>
            <div className="text-xs text-slate-500 font-bold mt-1">Patient Upvotes</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
            <ThumbsUp className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md card-3d-hover flex items-center justify-between">
          <div>
            <div className="text-3xl font-black text-emerald-700">{doctor.responseTimeMin} mins</div>
            <div className="text-xs text-slate-500 font-bold mt-1">Avg Response Speed</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md card-3d-hover flex items-center justify-between">
          <div>
            <div className="text-3xl font-black text-teal-700">{doctor.patientSatisfactionRate}%</div>
            <div className="text-xs text-slate-500 font-bold mt-1">Satisfaction Score</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Practice Locations Manager & Appointments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Registered Practice Locations */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-teal-600" />
              Registered Hospitals & Clinics ({doctor.locations.length})
            </h2>

            <button
              onClick={() => onNavigateTab("locations")}
              className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
            >
              Add New Location <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {doctor.locations.map((loc) => (
              <div
                key={loc.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3 hover:border-teal-300 transition-all"
              >
                <div>
                  <div className="font-bold text-slate-900 text-sm">{loc.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{loc.address}, {loc.locality}</div>
                  <div className="text-xs text-slate-700 font-semibold mt-2">
                    Timing: {loc.timing} ({loc.availableDays.join(", ")})
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-bold text-slate-900 text-sm">
                    {formatFee(loc.consultationFee, currentCurrency)}
                  </div>
                  {loc.emergencyAvailable && (
                    <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full inline-block mt-1">
                      24x7 Emergency
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Appointments */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-600" />
              Upcoming Patient Tokens
            </h2>

            <span className="bg-teal-50 text-teal-700 text-xs font-bold px-2.5 py-1 rounded-full border border-teal-200">
              {appointments.length} Tokens
            </span>
          </div>

          <div className="space-y-3">
            {appointments.map((app) => (
              <div key={app.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/80 space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-slate-900 text-sm">{app.patientName}</span>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black">
                    Token #{app.tokenNumber}
                  </span>
                </div>
                <div className="text-slate-500">{app.locationName} • {app.date} at {app.timeSlot}</div>
                <div className="text-slate-700 font-medium pt-1">Reason: {app.symptomReason || "Routine Consultation"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

