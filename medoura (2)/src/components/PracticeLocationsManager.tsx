import React, { useState } from "react";
import { Doctor, PracticeLocation } from "../types";
import { MapPin, Plus, Trash2, Clock, Phone, Building2, CheckCircle, AlertCircle, DollarSign } from "lucide-react";

interface PracticeLocationsManagerProps {
  doctor: Doctor;
  onUpdateLocations: (updatedLocations: PracticeLocation[]) => void;
}

export const PracticeLocationsManager: React.FC<PracticeLocationsManagerProps> = ({
  doctor,
  onUpdateLocations,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [hospitalOrClinic, setHospitalOrClinic] = useState("");
  const [address, setAddress] = useState("");
  const [locality, setLocality] = useState(doctor.locality || "Green Park");
  const [city, setCity] = useState(doctor.city || "New Delhi");
  const [phone, setPhone] = useState("+91 11 ");
  const [emergencyAvailable, setEmergencyAvailable] = useState(true);
  const [consultationFee, setConsultationFee] = useState<number>(600);
  const [timing, setTiming] = useState("09:00 AM - 02:00 PM");
  const [availableDays, setAvailableDays] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri"]);

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const handleToggleDay = (day: string) => {
    if (availableDays.includes(day)) {
      setAvailableDays(availableDays.filter((d) => d !== day));
    } else {
      setAvailableDays([...availableDays, day]);
    }
  };

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !address.trim()) return;

    const newLoc: PracticeLocation = {
      id: `loc_${Date.now()}`,
      name,
      hospitalOrClinic: hospitalOrClinic || name,
      address,
      locality,
      city,
      lat: 28.55 + (Math.random() - 0.5) * 0.05, // realistic latitude around New Delhi
      lng: 77.2 + (Math.random() - 0.5) * 0.05,
      phone,
      emergencyAvailable,
      consultationFee,
      availableDays,
      timing,
    };

    const updated = [...doctor.locations, newLoc];
    onUpdateLocations(updated);

    // Reset Form
    setName("");
    setHospitalOrClinic("");
    setAddress("");
    setShowAddForm(false);
  };

  const handleDeleteLocation = (id: string) => {
    if (doctor.locations.length <= 1) {
      alert("You must keep at least one registered practice location for patient discovery.");
      return;
    }
    const updated = doctor.locations.filter((loc) => loc.id !== id);
    onUpdateLocations(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-teal-600" />
            Registered Working Places & Practice Locations
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Register all your hospital wings, clinics, and consultation centers so nearby patients can find and book appointments directly.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold px-4 py-2.5 rounded-xl shadow-md shadow-teal-600/20 flex items-center gap-2 text-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? "Close Form" : "Register New Working Place"}
        </button>
      </div>

      {/* Add New Location Form */}
      {showAddForm && (
        <div className="bg-slate-50 border border-teal-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-600" />
            Add New Practice Location details
          </h3>

          <form onSubmit={handleAddLocation} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Location Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Max Specialty OPD Wing / City Medicare Clinic"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Hospital / Facility Type
                </label>
                <input
                  type="text"
                  placeholder="e.g. Super Specialty Hospital / Private Clinic"
                  value={hospitalOrClinic}
                  onChange={(e) => setHospitalOrClinic(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Street Address & Landmark *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Plot 102, Ring Road, near Metro Gate 3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Locality / Sector
                </label>
                <input
                  type="text"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  OPD Phone Number
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Consultation Fee (₹)
                </label>
                <input
                  type="number"
                  required
                  value={consultationFee}
                  onChange={(e) => setConsultationFee(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  OPD Timings
                </label>
                <input
                  type="text"
                  required
                  value={timing}
                  onChange={(e) => setTiming(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-medium"
                />
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emergencyAvailable}
                    onChange={(e) => setEmergencyAvailable(e.target.checked)}
                    className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                  />
                  <span className="text-xs font-bold text-slate-800">
                    24x7 Emergency SOS Ready
                  </span>
                </label>
              </div>
            </div>

            {/* Days Toggle */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Available Consultation Days
              </label>
              <div className="flex flex-wrap gap-2">
                {daysOfWeek.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleToggleDay(day)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      availableDays.includes(day)
                        ? "bg-teal-600 text-white shadow-xs"
                        : "bg-white text-slate-600 border border-slate-300 hover:border-slate-400"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2 rounded-xl text-sm shadow-xs"
              >
                Save Working Place
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List of Registered Locations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {doctor.locations.map((loc) => (
          <div
            key={loc.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-teal-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-teal-600" />
                    {loc.name}
                  </h4>
                  <p className="text-xs font-medium text-slate-500">{loc.hospitalOrClinic}</p>
                </div>

                <div className="flex items-center gap-2">
                  {loc.emergencyAvailable && (
                    <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping"></span>
                      24x7 Emergency SOS
                    </span>
                  )}
                  <button
                    onClick={() => handleDeleteLocation(loc.id)}
                    className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                    title="Remove location"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 mt-3">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{loc.address}, {loc.locality}, {loc.city}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{loc.timing} ({loc.availableDays.join(", ")})</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{loc.phone}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-500">Consultation Fee</span>
              <span className="text-slate-900 font-bold text-sm bg-slate-100 px-2.5 py-1 rounded-lg">
                ₹{loc.consultationFee}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
