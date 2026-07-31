import React, { useState } from "react";
import { PrescriptionDecodeResult, VaultDocument } from "../types";
import { SAMPLE_PRESCRIPTION_IMAGES } from "../data/mockData";
import { FileText, Upload, Sparkles, AlertTriangle, CheckCircle2, ShieldAlert, ArrowRight, Loader2, BookmarkCheck, Calendar, Pill, Clock } from "lucide-react";

interface PrescriptionDecoderViewProps {
  onSaveToVault: (doc: VaultDocument) => void;
}

export const PrescriptionDecoderView: React.FC<PrescriptionDecoderViewProps> = ({
  onSaveToVault,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(SAMPLE_PRESCRIPTION_IMAGES[0].imageUrl);
  const [loading, setLoading] = useState(false);
  const [decodedResult, setDecodedResult] = useState<PrescriptionDecodeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setDecodedResult(null);
        setSavedSuccess(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSample = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setDecodedResult(null);
    setSavedSuccess(false);
  };

  const handleDecodeSubmit = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const response = await fetch("/api/decode-prescription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: selectedImage,
          mimeType: "image/jpeg",
        }),
      });

      const data = await response.json();
      if (data.success && data.decoded) {
        setDecodedResult(data.decoded);
      } else {
        throw new Error(data.error || "Failed to decode prescription image");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to parse handwriting");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToVaultClick = () => {
    if (!decodedResult) return;

    const vaultItem: VaultDocument = {
      id: `vdoc_${Date.now()}`,
      title: `Decoded Prescription - ${decodedResult.doctorName}`,
      category: "prescription",
      doctorName: decodedResult.doctorName,
      hospitalName: "Digital Health Vault Auto-Scan",
      date: decodedResult.date || new Date().toLocaleDateString(),
      tags: ["Prescription", "AI Decoded", "Medications"],
      fileType: "image",
      previewUrl: selectedImage || undefined,
      summary: `Decoded ${decodedResult.medications.length} medicines. AI Confidence: ${decodedResult.confidenceScore}%.`,
      decodedMedications: decodedResult.medications,
      notes: decodedResult.aiNotes,
      isImportant: true,
    };

    onSaveToVault(vaultItem);
    setSavedSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-teal-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 bg-white/10 text-blue-100 text-xs font-bold px-3 py-1 rounded-full w-fit mb-3 border border-white/20">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          MedOura Handwriting Vision AI
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          AI Prescription Decoder & Medication Reader
        </h1>
        <p className="text-sm text-blue-100 mt-2 leading-relaxed max-w-3xl">
          Convert illegible handwritten consultation slips into clean digital medication schedules. Prevent dangerous dosage mix-ups and duplicate drug errors instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Upload / Select Image */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center justify-between">
              <span>Scan Prescription Paper</span>
              <span className="text-xs text-slate-500 font-normal">Step 1</span>
            </h3>

            {/* Image Preview Box */}
            <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50 rounded-2xl p-4 text-center transition-all">
              {selectedImage ? (
                <div className="relative group">
                  <img
                    src={selectedImage}
                    alt="Prescription Slip"
                    className="rounded-xl max-h-64 mx-auto object-cover border border-slate-200 shadow-xs"
                  />
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <label className="cursor-pointer bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors">
                      Change Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="cursor-pointer py-8 flex flex-col items-center justify-center">
                  <Upload className="w-10 h-10 text-blue-600 mb-2" />
                  <span className="text-sm font-bold text-slate-800">
                    Upload Doctor Consultation Slip
                  </span>
                  <span className="text-xs text-slate-500 mt-1">
                    Drag & drop or click to browse photo/scan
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

            {/* Sample Prescriptions Presets */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Or Try Sample Handwritten Slips
              </label>
              <div className="space-y-2">
                {SAMPLE_PRESCRIPTION_IMAGES.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleSelectSample(sample.imageUrl)}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center gap-3 ${
                      selectedImage === sample.imageUrl
                        ? "border-blue-500 bg-blue-50/80 ring-2 ring-blue-200"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <img
                      src={sample.imageUrl}
                      alt={sample.name}
                      className="w-10 h-10 rounded-lg object-cover border shrink-0"
                    />
                    <div className="overflow-hidden">
                      <div className="font-bold text-slate-900 truncate">{sample.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{sample.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Decode Trigger Button */}
            <button
              onClick={handleDecodeSubmit}
              disabled={loading || !selectedImage}
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 text-sm transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Decoding Handwriting with Gemini AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Decode Medicines & Dosage Now
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Col: Decoded Output */}
        <div className="lg:col-span-7">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-900 p-4 rounded-2xl flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
              <div className="text-xs">{error}</div>
            </div>
          )}

          {!decodedResult && !loading && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 space-y-3">
              <Pill className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-800 text-base">No Prescription Decoded Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Upload or select a prescription slip on the left and click "Decode Medicines Now" to extract clear digital dosages and schedules.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mx-auto" />
              <h3 className="font-bold text-slate-900 text-base">Reading Medical Handwriting...</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Gemini Vision AI is scanning drug names, dosages, and administration frequencies...
              </p>
            </div>
          )}

          {decodedResult && !loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
              {/* Top Banner Result */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 flex-wrap gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      OCR Decoded ({decodedResult.confidenceScore}% Confidence)
                    </span>
                  </div>
                  <h3 className="font-black text-slate-900 text-lg mt-1">
                    {decodedResult.doctorName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Patient: {decodedResult.patientName} • Date: {decodedResult.date}
                  </p>
                </div>

                <button
                  onClick={handleSaveToVaultClick}
                  disabled={savedSuccess}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs ${
                    savedSuccess
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-teal-600 hover:bg-teal-700 text-white"
                  }`}
                >
                  <BookmarkCheck className="w-4 h-4" />
                  {savedSuccess ? "Saved to Health Vault ✓" : "Save to Health Vault"}
                </button>
              </div>

              {/* Medication Table */}
              <div>
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-blue-600" />
                  Digitized Medication Schedule ({decodedResult.medications.length} Prescribed)
                </h4>

                <div className="space-y-3">
                  {decodedResult.medications.map((med, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-xl border transition-all ${
                        med.isWarning
                          ? "bg-amber-50/60 border-amber-200"
                          : "bg-slate-50/80 border-slate-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-base">{med.name}</span>
                            <span className="bg-white border border-slate-200 text-slate-800 font-bold text-xs px-2 py-0.5 rounded-md">
                              {med.dosage}
                            </span>
                            {med.isWarning && (
                              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3 text-amber-600" />
                                High Caution / Antibiotic
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-4 text-xs font-semibold text-slate-700 mt-2 flex-wrap">
                            <span className="flex items-center gap-1 text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                              <Clock className="w-3.5 h-3.5 text-blue-600" />
                              Frequency: {med.frequency}
                            </span>
                            <span className="flex items-center gap-1 text-slate-600">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              Duration: {med.duration}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 mt-2">
                            <span className="font-semibold text-slate-800">Instructions: </span>
                            {med.instructions}
                          </p>

                          {med.potentialSideEffects && (
                            <p className="text-[11px] text-amber-700 mt-1 font-medium">
                              Note: {med.potentialSideEffects}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Tests */}
              {decodedResult.recommendedTests && decodedResult.recommendedTests.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Recommended Tests / Lab Orders
                  </h5>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                    {decodedResult.recommendedTests.map((test, idx) => (
                      <li key={idx} className="font-medium">{test}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* AI Readability Notes */}
              <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 text-xs text-blue-900 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">MedOura Safety Note: </span>
                  {decodedResult.aiNotes || "Please verify medication list with your doctor or pharmacist prior to purchasing."}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
