import React, { useState } from "react";
import { Doctor, Appointment, PracticeLocation, PatientProfile, CurrencyCode } from "../types";
import { formatFee } from "../utils/formatters";
import { Calendar, Clock, MapPin, CheckCircle2, ShieldCheck, Ticket, User, X, Sparkles } from "lucide-react";

interface AppointmentBookingModalProps {
  doctor: Doctor;
  patient: PatientProfile;
  onConfirmBooking: (appointment: Appointment) => void;
  onClose: () => void;
  currentCurrency?: CurrencyCode;
}

export const AppointmentBookingModal: React.FC<AppointmentBookingModalProps> = ({
  doctor,
  patient,
  onConfirmBooking,
  onClose,
  currentCurrency = "USD",
}) => {

  const [selectedLocation, setSelectedLocation] = useState<PracticeLocation>(
    doctor.locations[0] || {
      id: "loc_default",
      name: "Main OPD Wing",
      hospitalOrClinic: "Hospital",
      address: doctor.locality,
      locality: doctor.locality,
      city: doctor.city,
      lat: 28.55,
      lng: 77.2,
      phone: "+91 11 2600 0000",
      emergencyAvailable: true,
      consultationFee: 700,
      availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      timing: "09:00 AM - 02:00 PM",
    }
  );

  const [date, setDate] = useState("2026-07-30");
  const [timeSlot, setTimeSlot] = useState("10:30 AM");
  const [consultationType, setConsultationType] = useState<"In-Person Visit" | "Video Teleconsult">("In-Person Visit");
  const [reason, setReason] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState<Appointment | null>(null);

  const availableSlots = ["09:30 AM", "10:30 AM", "11:30 AM", "02:30 PM", "04:00 PM", "05:30 PM"];

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const appointment: Appointment = {
      id: `app_${Date.now()}`,
      patientId: patient.id,
      patientName: patient.name,
      patientPhone: patient.emergencyContactPhone,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      locationId: selectedLocation.id,
      locationName: selectedLocation.name,
      locationAddress: `${selectedLocation.address}, ${selectedLocation.locality}`,
      date,
      timeSlot,
      status: "CONFIRMED",
      consultationType,
      symptomReason: reason || "Routine Consultation",
      tokenNumber: `TK-${Math.floor(10 + Math.random() * 80)}`,
      createdTimestamp: Date.now(),
    };

    onConfirmBooking(appointment);
    setBookingSuccess(appointment);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 border border-slate-200 shadow-2xl relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 font-bold p-1 text-base"
        >
          <X className="w-5 h-5" />
        </button>

        {!bookingSuccess ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <img
                src={doctor.avatar}
                alt={doctor.name}
                className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shrink-0"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-slate-900 text-base">{doctor.name}</h3>
                  {doctor.blueTickVerified && (
                    <span className="text-blue-600 font-bold text-xs" title="Certified Blue Tick">
                      ✓
                    </span>
                  )}
                </div>
                <p className="text-xs text-blue-600 font-medium">
                  {doctor.title} • {doctor.specialty}
                </p>
              </div>
            </div>

            <form onSubmit={handleBookSubmit} className="space-y-4">
              {/* Practice Location Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select Practice Location / Hospital
                </label>
                <div className="space-y-2">
                  {doctor.locations.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedLocation(loc)}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                        selectedLocation.id === loc.id
                          ? "border-blue-600 bg-blue-50/80 ring-2 ring-blue-200"
                          : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-900">{loc.name}</div>
                        <div className="text-[11px] text-slate-500">{loc.address}, {loc.locality}</div>
                      </div>
                      <div className="font-bold text-blue-700 text-xs shrink-0">
                        {formatFee(loc.consultationFee, currentCurrency)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Consultation Type */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConsultationType("In-Person Visit")}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                    consultationType === "In-Person Visit"
                      ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                      : "bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  In-Person Visit
                </button>
                <button
                  type="button"
                  onClick={() => setConsultationType("Video Teleconsult")}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                    consultationType === "Video Teleconsult"
                      ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                      : "bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  Video Call
                </button>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white"
                  >
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reason / Symptom */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Reason for Consultation (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Fever checkup, BP follow-up, Routine consultation"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md shadow-blue-500/20"
                >
                  Confirm 1-Tap Booking
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Booking Confirmation Ticket Slip */
          <div className="text-center space-y-4 py-2">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                Appointment Confirmed
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-2">
                Token #{bookingSuccess.tokenNumber}
              </h3>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Doctor:</span>
                <span className="font-bold text-slate-900">{bookingSuccess.doctorName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Location:</span>
                <span className="font-bold text-slate-900">{bookingSuccess.locationName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Date & Time:</span>
                <span className="font-bold text-blue-700">{bookingSuccess.date} at {bookingSuccess.timeSlot}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Patient:</span>
                <span className="font-bold text-slate-900">{bookingSuccess.patientName}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl text-xs"
            >
              Done & View Appointments
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
