import React, { useState } from "react";
import { Doctor } from "../types";
import { ShieldCheck, FileCheck, Upload, Sparkles, CheckCircle2, AlertCircle, Loader2, Award } from "lucide-react";

interface DoctorVerificationModalProps {
  doctor: Doctor;
  onVerificationComplete: (updatedDoctor: Doctor) => void;
  onClose?: () => void;
}

export const DoctorVerificationModal: React.FC<DoctorVerificationModalProps> = ({
  doctor,
  onVerificationComplete,
  onClose,
}) => {
  const [licenseNumber, setLicenseNumber] = useState(doctor.verificationDocNumber || "");
  const [councilName, setCouncilName] = useState(doctor.issuingCouncil || "National Medical Commission");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSimulateSampleDoc = () => {
    setLicenseNumber("NMC/CARD-2026/9941");
    setCouncilName("National Medical Commission");
    setPreviewUrl("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80");
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseNumber.trim()) {
      setError("Please enter your official Medical Registration License Number");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/verify-doctor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorName: doctor.name,
          licenseNumber,
          issuingCouncil: councilName,
          documentBase64: previewUrl,
        }),
      });

      const data = await response.json();
      if (data.success && data.verification) {
        setResult(data.verification);
        if (data.verification.blueTickGranted) {
          const updatedDoctor: Doctor = {
            ...doctor,
            blueTickVerified: true,
            verificationDocNumber: licenseNumber,
            issuingCouncil: councilName,
            verifiedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          };
          onVerificationComplete(updatedDoctor);
        }
      } else {
        throw new Error(data.error || "Verification failed");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to verification service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Get Certified Blue Tick Verification
              <span className="inline-flex items-center gap-1 bg-teal-100 text-teal-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                <Sparkles className="w-3 h-3 text-teal-600" /> AI OCR Verified
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Submit your medical registration certificate or license ID to earn the trusted MedOura Certified Blue Tick.
            </p>
          </div>
        </div>
      </div>

      {doctor.blueTickVerified && !result && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-4 mb-6 flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-emerald-900 flex items-center gap-1.5">
              Verified Doctor Status Active
              <span className="w-4 h-4 bg-blue-600 text-white rounded-full inline-flex items-center justify-center text-[10px] font-bold">✓</span>
            </h4>
            <p className="text-xs text-emerald-800 mt-0.5">
              Your profile currently displays the Certified Blue Tick badge (Registration: {doctor.verificationDocNumber}). You can re-verify with new documents below if needed.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleVerifySubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Doctor Full Name
            </label>
            <input
              type="text"
              disabled
              value={doctor.name}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-sm text-slate-700 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Medical Council License ID *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. NMC/CARD-2026/8892"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              className="w-full border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 rounded-lg px-3.5 py-2 text-sm text-slate-900 font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Issuing Medical Registration Authority / Board
          </label>
          <select
            value={councilName}
            onChange={(e) => setCouncilName(e.target.value)}
            className="w-full border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-bold bg-white"
          >
            <option value="National Medical Commission (NMC India)">National Medical Commission (NMC - India)</option>
            <option value="General Medical Council (GMC UK)">General Medical Council (GMC - UK)</option>
            <option value="American Medical Association / State Board (AMA USA)">American Medical Association / State Medical Board (AMA - USA)</option>
            <option value="Dubai Health Authority (DHA UAE)">Dubai Health Authority (DHA - UAE)</option>
            <option value="ECFMG International Board">ECFMG International Medical Graduate Registry</option>
            <option value="Medical Council of Canada (MCC)">Medical Council of Canada (MCC)</option>
            <option value="AHPRA Medical Board (Australia)">AHPRA Medical Board (Australia)</option>
            <option value="State Medical Register / Independent Body">Other State / International Medical Licensing Body</option>
          </select>
        </div>


        {/* Upload Certificate / Proof */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Medical Registration Certificate / Proof Document (OCR)
            </label>
            <button
              type="button"
              onClick={handleSimulateSampleDoc}
              className="text-xs font-semibold text-teal-600 hover:text-teal-800 underline"
            >
              Use Sample License Certificate
            </button>
          </div>

          <div className="border-2 border-dashed border-slate-300 hover:border-teal-400 bg-slate-50 rounded-xl p-4 text-center transition-colors">
            {previewUrl ? (
              <div className="relative group max-w-xs mx-auto">
                <img
                  src={previewUrl}
                  alt="Medical License Proof"
                  className="rounded-lg max-h-48 mx-auto object-cover border border-slate-200 shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setPreviewUrl(null);
                  }}
                  className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 text-xs font-bold hover:bg-red-700"
                >
                  ✕
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center py-4">
                <Upload className="w-8 h-8 text-teal-600 mb-2" />
                <span className="text-sm font-bold text-slate-800">
                  Click to upload Medical Registration Document
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  Supports JPG, PNG, or PDF scan of Medical Council Registration
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-3 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* OCR Result Output */}
        {result && (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-teal-900 text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                AI Verification Complete
              </span>
              <span className="bg-teal-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full">
                Trust Score: {result.trustScore}/100
              </span>
            </div>
            <p className="text-xs text-teal-900 leading-relaxed font-medium">
              {result.verificationReason}
            </p>
            <div className="text-[11px] text-teal-800 pt-1 border-t border-teal-200/60 flex items-center justify-between">
              <span>Verified License: {result.extractedLicenseNumber || licenseNumber}</span>
              <span className="font-bold text-teal-700">Certified Blue Tick Granted ✓</span>
            </div>
          </div>
        )}

        <div className="pt-2 flex items-center justify-end gap-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold px-6 py-2.5 rounded-xl shadow-md shadow-teal-600/20 flex items-center gap-2 text-sm transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Credentials with Vision AI...
              </>
            ) : (
              <>
                <Award className="w-4 h-4" />
                Verify & Grant Certified Blue Tick
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
