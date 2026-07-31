import React, { useState, useEffect } from "react";
import { OFFLINE_SOS_CACHE } from "../data/mockData";
import { AlertTriangle, PhoneCall, Navigation, ShieldCheck, HeartPulse, Hospital, CheckCircle2, X } from "lucide-react";

interface SOSDispatchModalProps {
  onClose: () => void;
}

export const SOSDispatchModal: React.FC<SOSDispatchModalProps> = ({ onClose }) => {
  const [etaSeconds, setEtaSeconds] = useState(380); // ~6 minutes
  const [sosStep, setSosStep] = useState<"notifying" | "dispatched" | "en_route">("notifying");

  useEffect(() => {
    const notifyTimer = setTimeout(() => {
      setSosStep("dispatched");
    }, 2000);

    const enRouteTimer = setTimeout(() => {
      setSosStep("en_route");
    }, 4500);

    const countdown = setInterval(() => {
      setEtaSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearTimeout(notifyTimer);
      clearTimeout(enRouteTimer);
      clearInterval(countdown);
    };
  }, []);

  const formatMinutes = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full border-2 border-red-600 shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95">
        {/* Header Alert Strip */}
        <div className="bg-red-600 text-white p-6 relative overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-red-700 hover:bg-red-800 text-white p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white text-red-600 flex items-center justify-center font-black animate-bounce">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-red-200">
                CRITICAL EMERGENCY SOS TRIGGERED
              </div>
              <h2 className="text-xl font-black text-white">Hospital Alert & Ambulance Dispatched</h2>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Progress Tracker */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span className="flex items-center gap-2">
                <Hospital className="w-4 h-4 text-red-600" />
                Hospital Emergency ICU Team
              </span>
              <span className="text-emerald-700 font-extrabold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                LIVE DISPATCH ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
              <div
                className={`p-2 rounded-xl transition-all ${
                  sosStep === "notifying"
                    ? "bg-amber-400 text-slate-950 ring-2 ring-amber-300"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                1. Alert Sent
              </div>
              <div
                className={`p-2 rounded-xl transition-all ${
                  sosStep === "dispatched"
                    ? "bg-amber-400 text-slate-950 ring-2 ring-amber-300"
                    : sosStep === "en_route"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                2. Ambulance Assigned
              </div>
              <div
                className={`p-2 rounded-xl transition-all ${
                  sosStep === "en_route"
                    ? "bg-red-600 text-white font-black animate-pulse"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                3. Ambulance En Route
              </div>
            </div>
          </div>

          {/* ETA Box */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 text-center space-y-2 border border-slate-700 shadow-lg">
            <div className="text-xs text-amber-400 font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Navigation className="w-4 h-4 animate-spin" />
              Estimated Ambulance Arrival Time
            </div>
            <div className="text-4xl font-black text-white font-mono tracking-wider">
              {formatMinutes(etaSeconds)}
            </div>
            <p className="text-xs text-slate-300">
              Assigned Hospital: <span className="font-bold text-white">{OFFLINE_SOS_CACHE.nearestHospital.name}</span>
            </p>
          </div>

          {/* Driver & Doctor Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-slate-500 uppercase text-[10px]">Ambulance Driver</span>
              <div className="font-bold text-slate-900 text-sm">Rajesh Kumar (DL-01-AM-4810)</div>
              <div className="text-slate-600 font-medium">Contact: +91 98110 11223</div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-slate-500 uppercase text-[10px]">On-Duty ICU Physician</span>
              <div className="font-bold text-slate-900 text-sm">Dr. Ananya Roy (Cardiologist)</div>
              <div className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                ICU Bay 04 Reserved
              </div>
            </div>
          </div>

          {/* Direct Call Controls */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={`tel:${OFFLINE_SOS_CACHE.emergencyPhone}`}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-black py-3 rounded-xl text-center flex items-center justify-center gap-2 text-sm shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              Call Ambulance Direct (102 / 112)
            </a>

            <button
              onClick={onClose}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
            >
              Close Overlay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
