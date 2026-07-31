import React, { useState } from "react";
import { Doctor, PracticeLocation, CurrencyCode } from "../types";
import { formatFee } from "../utils/formatters";
import { MapPin, Hospital, Navigation, ShieldCheck, Clock, Phone, Calendar, Search, Star, ExternalLink } from "lucide-react";

interface InteractiveMapProps {
  doctors: Doctor[];
  onBookDoctor: (doctor: Doctor) => void;
  currentCurrency?: CurrencyCode;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ doctors, onBookDoctor, currentCurrency = "USD" }) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(doctors[0]);
  const [searchFilter, setSearchFilter] = useState("");
  const [emergencyOnly, setEmergencyOnly] = useState(false);

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      !searchFilter ||
      doc.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchFilter.toLowerCase()) ||
      doc.locality.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesEmergency =
      !emergencyOnly || doc.locations.some((loc) => loc.emergencyAvailable);

    return matchesSearch && matchesEmergency;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Navigation className="w-6 h-6 text-blue-600" />
            Interactive Hospital & Doctor Map
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Locate verified doctors and emergency hospitals near Green Park & New Delhi. Book instant appointments in 1 tap.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Filter by specialty or area..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            onClick={() => setEmergencyOnly(!emergencyOnly)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
              emergencyOnly
                ? "bg-red-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Hospital className="w-3.5 h-3.5" />
            {emergencyOnly ? "Emergency Ready ON" : "All Facilities"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Vector Map Canvas Box */}
        <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 text-white shadow-xl min-h-[420px] relative overflow-hidden flex flex-col justify-between border border-slate-800">
          {/* Map Grid Pattern Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

          {/* Map Top Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="bg-slate-800/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></span>
              Live Geolocation: Green Park, New Delhi
            </div>

            <span className="text-[11px] text-slate-400 font-medium">
              Showing {filteredDoctors.length} Verified Facilities
            </span>
          </div>

          {/* Interactive Pins Simulation */}
          <div className="relative z-10 my-12 h-64 w-full">
            {filteredDoctors.map((doc, index) => {
              const isSelected = selectedDoctor?.id === doc.id;
              // Map positions scattered realistically
              const positions = [
                { top: "25%", left: "30%" },
                { top: "55%", left: "65%" },
                { top: "70%", left: "20%" },
                { top: "35%", left: "75%" },
                { top: "45%", left: "45%" },
              ];
              const pos = positions[index % positions.length];

              return (
                <div
                  key={doc.id}
                  style={{ top: pos.top, left: pos.left }}
                  onClick={() => setSelectedDoctor(doc)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group ${
                    isSelected ? "scale-125 z-30" : "hover:scale-110 z-10"
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    {/* Pin Label */}
                    <div
                      className={`px-2.5 py-1 rounded-xl text-[10px] font-black whitespace-nowrap shadow-lg flex items-center gap-1 border ${
                        isSelected
                          ? "bg-blue-600 text-white border-blue-400"
                          : "bg-slate-800 text-slate-200 border-slate-700"
                      }`}
                    >
                      {doc.name.split(" ")[1] || doc.name}
                      {doc.blueTickVerified && <span className="text-blue-300 font-bold">✓</span>}
                    </div>

                    {/* Pin Icon */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-md mt-1 border-2 ${
                        isSelected
                          ? "bg-amber-400 text-slate-950 border-white ring-4 ring-amber-400/30"
                          : "bg-blue-600 text-white border-slate-900"
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map Legend */}
          <div className="relative z-10 bg-slate-800/80 backdrop-blur-md p-3 rounded-2xl border border-slate-700 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-600 inline-block"></span> Doctor OPD
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span> Selected Location
              </span>
            </div>
            <span className="text-[10px] text-slate-400">Tap pin to view OPD timings</span>
          </div>
        </div>

        {/* Selected Doctor Card Details */}
        <div className="lg:col-span-5">
          {selectedDoctor ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5">
              <div className="flex items-start gap-4">
                <img
                  src={selectedDoctor.avatar}
                  alt={selectedDoctor.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-base">{selectedDoctor.name}</h3>
                    {selectedDoctor.blueTickVerified && (
                      <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-blue-600" />
                        Blue Tick Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-blue-600">
                    {selectedDoctor.title} • {selectedDoctor.specialty}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    ★ {selectedDoctor.rating} ({selectedDoctor.reviewCount} reviews) • {selectedDoctor.experienceYears} Yrs Exp
                  </p>
                </div>
              </div>

              {/* Working Places List */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                  Registered Practice Locations ({selectedDoctor.locations.length})
                </h4>

                {selectedDoctor.locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{loc.name}</span>
                      <span className="text-teal-700">{formatFee(loc.consultationFee, currentCurrency)}</span>
                    </div>

                    <p className="text-slate-600 text-[11px]">{loc.address}, {loc.locality}</p>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {loc.timing}
                      </span>
                      {loc.emergencyAvailable && (
                        <span className="text-red-600 font-bold">24x7 Emergency Ready</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onBookDoctor(selectedDoctor)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-500/20 text-sm transition-all"
                >
                  Book Appointment at {selectedDoctor.locations[0]?.name || "Practice Center"}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              Select a location pin on the map to inspect doctor consultation hours and fee structure.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
