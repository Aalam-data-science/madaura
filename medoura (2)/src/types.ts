export type UserRole = "patient" | "doctor";

export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "AED";
export type LanguageCode = "en" | "es" | "fr" | "de" | "hi" | "ar";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rateToUSD: number; // base conversion reference
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", name: "USD ($)", rateToUSD: 1 },
  EUR: { code: "EUR", symbol: "€", name: "EUR (€)", rateToUSD: 0.92 },
  GBP: { code: "GBP", symbol: "£", name: "GBP (£)", rateToUSD: 0.78 },
  INR: { code: "INR", symbol: "₹", name: "INR (₹)", rateToUSD: 83.5 },
  AED: { code: "AED", symbol: "AED", name: "AED (د.إ)", rateToUSD: 3.67 },
};

export interface PracticeLocation {
  id: string;
  name: string;
  hospitalOrClinic: string;
  address: string;
  locality: string;
  city: string;
  country?: string;
  lat: number;
  lng: number;
  phone: string;
  emergencyAvailable: boolean;
  consultationFee: number; // base USD or local numeric value
  availableDays: string[]; // e.g. ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  timing: string; // e.g. "09:00 AM - 02:00 PM"
}


export interface Doctor {
  id: string;
  name: string;
  title: string; // e.g. "MD, DM Cardiology"
  specialty: string; // e.g. "Cardiologist"
  experienceYears: number;
  rating: number; // e.g. 4.9
  reviewCount: number;
  likesCount: number;
  responseTimeMin: number; // average response time in minutes e.g. 6
  patientSatisfactionRate: number; // e.g. 98%
  blueTickVerified: boolean;
  verificationDocNumber?: string;
  issuingCouncil?: string;
  verifiedDate?: string;
  avatar: string;
  bio: string;
  locations: PracticeLocation[];
  locality: string;
  city: string;
  monthlyRank: number;
  monthlyPoints: number;
  isAvailableToday: boolean;
  languages: string[];
}

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  locality: string;
  city: string;
  knownAllergies: string[];
  chronicConditions: string[];
  savedDoctors: string[]; // doctor IDs
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  locationId: string;
  locationName: string;
  locationAddress: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:30 AM"
  status: "CONFIRMED" | "COMPLETED" | "CANCELLED";
  consultationType: "In-Person Visit" | "Video Teleconsult";
  symptomReason?: string;
  tokenNumber: string;
  createdTimestamp: number;
}

export interface VaultDocument {
  id: string;
  title: string;
  category: "consultation" | "prescription" | "lab_report" | "test" | "vaccination";
  doctorName: string;
  hospitalName: string;
  date: string;
  tags: string[];
  fileType: "image" | "pdf";
  previewUrl?: string;
  summary: string;
  decodedMedications?: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
    isWarning?: boolean;
  }[];
  notes?: string;
  isImportant?: boolean;
}

export interface TriageResult {
  isEmergency: boolean;
  urgencyLevel: "CRITICAL_EMERGENCY" | "MODERATE_WARNING" | "HOME_CARE";
  summary: string;
  suggestedActions: string[];
  recommendedSpecialty: string;
  otcRecommendations?: string[];
  emergencyInstructions?: string;
  elderVoiceSummary?: string;
}

export interface PrescriptionDecodeResult {
  doctorName: string;
  patientName: string;
  date: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
    potentialSideEffects?: string;
    isWarning?: boolean;
  }[];
  recommendedTests?: string[];
  aiNotes: string;
  confidenceScore: number;
}

export interface SOSAlert {
  id: string;
  timestamp: string;
  patientName: string;
  patientLocationAddress: string;
  lat: number;
  lng: number;
  nearestHospitalName: string;
  hospitalPhone: string;
  assignedDoctorName: string;
  ambulanceEtaMin: number;
  driverName: string;
  driverPhone: string;
  status: "ALERT_DISPATCHED" | "EN_ROUTE" | "ARRIVED" | "COMPLETED";
}

export type LeaderboardSortBy = "likes" | "responseTime" | "satisfaction";
