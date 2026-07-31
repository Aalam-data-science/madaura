import React, { useState, useEffect } from "react";
import { TriageResult, Doctor } from "../types";
import { Mic, MicOff, Volume2, VolumeX, AlertTriangle, Activity, Heart, ShieldAlert, Sparkles, CheckCircle2, ArrowRight, Loader2, Stethoscope, PhoneCall } from "lucide-react";

interface SmartTriageViewProps {
  onTriggerSOS: () => void;
  doctors: Doctor[];
  onBookDoctor: (doctor: Doctor) => void;
  isSeniorFont: boolean;
}

export const SmartTriageView: React.FC<SmartTriageViewProps> = ({
  onTriggerSOS,
  doctors,
  onBookDoctor,
  isSeniorFont,
}) => {
  const [symptomsText, setSymptomsText] = useState("");
  const [ageGroup, setAgeGroup] = useState("Elderly (60+)");
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [triageResult, setTriageResult] = useState<TriageResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);

  // Quick Preset Symptoms for Elderly & Easy Triage
  const symptomPresets = [
    { label: "Chest pain & shortness of breath", isEmergencyPrompt: true },
    { label: "Sudden weakness in left arm & dizziness", isEmergencyPrompt: true },
    { label: "Fever (101°F), cough & runny nose", isEmergencyPrompt: false },
    { label: "Acidity, mild stomach ache & indigestion", isEmergencyPrompt: false },
    { label: "Knee joint pain & morning stiffness", isEmergencyPrompt: false },
  ];

  // Speech Recognition Handler
  const handleToggleVoiceRecord = () => {
    if (isVoiceRecording) {
      setIsVoiceRecording(false);
      return;
    }

    setIsVoiceRecording(true);

    // Check if browser SpeechRecognition is available
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join("");
        setSymptomsText(transcript);
      };

      recognition.onerror = () => {
        setIsVoiceRecording(false);
      };

      recognition.onend = () => {
        setIsVoiceRecording(false);
      };

      recognition.start();
    } else {
      // Simulated mic voice transcription if Speech API is restricted in iframe
      setTimeout(() => {
        setSymptomsText("I am having sudden chest tightness, dizziness and cold sweat since last 20 minutes.");
        setIsVoiceRecording(false);
      }, 2500);
    }
  };

  const handleTriageSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!symptomsText.trim()) return;

    setLoading(true);
    setError(null);
    setTriageResult(null);

    try {
      const response = await fetch("/api/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symptoms: symptomsText,
          ageGroup,
          isVoiceInput: isVoiceRecording,
        }),
      });

      const data = await response.json();
      if (data.triage) {
        setTriageResult(data.triage);
        // Auto-read voice summary if elderly mode is enabled
        if (data.triage.elderVoiceSummary && "speechSynthesis" in window) {
          speakText(data.triage.elderVoiceSummary);
        }
      } else {
        throw new Error(data.error || "Triage evaluation failed");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to contact medical triage service");
    } finally {
      setLoading(false);
    }
  };

  // Text to Speech for Elderly Voice Assistance
  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slower pace for clarity
      utterance.pitch = 1.0;
      utterance.onend = () => setIsPlayingSpeech(false);
      utterance.onerror = () => setIsPlayingSpeech(false);
      setIsPlayingSpeech(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsPlayingSpeech(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-400/30">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            MedOura AI Triage System
          </div>

          <div className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
            <Mic className="w-3.5 h-3.5" />
            Voice Mode Enabled for Elderly Patients
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-3">
          AI Symptom Triage & Smart Emergency Triage
        </h1>
        <p className="text-sm text-emerald-100 mt-1 leading-relaxed max-w-2xl">
          Describe your symptoms by typing or using Voice Mode. MedOura's AI will evaluate if immediate hospital emergency SOS is required or provide home care guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Symptom Entry */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                Describe Symptoms
              </label>

              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="text-xs border border-slate-300 rounded-lg px-2.5 py-1 font-semibold text-slate-700 bg-slate-50"
              >
                <option value="Elderly (60+)">Elderly (60+)</option>
                <option value="Adult (18-59)">Adult (18-59)</option>
                <option value="Child / Infant">Child / Infant</option>
              </select>
            </div>

            {/* Big Voice Button & Textarea */}
            <div className="relative">
              <textarea
                rows={4}
                value={symptomsText}
                onChange={(e) => setSymptomsText(e.target.value)}
                placeholder="Type your symptoms or press the big mic button to speak out loud..."
                className={`w-full border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 rounded-xl p-4 text-slate-900 ${
                  isSeniorFont ? "text-lg font-bold" : "text-sm font-semibold"
                }`}
              />

              {/* Big Mic Button for Elderly */}
              <button
                onClick={handleToggleVoiceRecord}
                className={`absolute right-3 bottom-3 p-3 rounded-full shadow-md transition-all flex items-center justify-center ${
                  isVoiceRecording
                    ? "bg-red-600 text-white animate-bounce ring-4 ring-red-200"
                    : "bg-teal-600 hover:bg-teal-700 text-white"
                }`}
                title="Tap to speak symptoms out loud"
              >
                {isVoiceRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
            </div>

            {isVoiceRecording && (
              <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-center gap-2 text-xs font-bold text-red-700 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-red-600"></span>
                Listening... Speak clearly into microphone
              </div>
            )}

            {/* Symptom Presets */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Or Tap Sample Symptom
              </label>
              <div className="flex flex-wrap gap-1.5">
                {symptomPresets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSymptomsText(preset.label)}
                    className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold transition-all ${
                      symptomsText === preset.label
                        ? "bg-teal-50 border-teal-500 text-teal-800"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Triage Trigger Button */}
            <button
              onClick={() => handleTriageSubmit()}
              disabled={loading || !symptomsText.trim()}
              className="w-full bg-teal-600 hover:bg-teal-700 active:scale-98 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-teal-600/25 flex items-center justify-center gap-2 text-base transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing Symptoms with Medical AI...
                </>
              ) : (
                <>
                  <Activity className="w-5 h-5" />
                  Check Symptoms & Triage Level
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Col: Triage Result Card */}
        <div className="lg:col-span-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-900 p-4 rounded-2xl flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
              <div className="text-xs font-medium">{error}</div>
            </div>
          )}

          {!triageResult && !loading && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 space-y-3">
              <Stethoscope className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-800 text-base">Triage Assessment Ready</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Type or speak your symptoms on the left to receive AI emergency level classification, guidance, and doctor suggestions.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
              <Loader2 className="w-10 h-10 text-teal-600 animate-spin mx-auto" />
              <h3 className="font-bold text-slate-900 text-base">Evaluating Clinical Risk...</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Checking symptom severity against emergency triage protocols...
              </p>
            </div>
          )}

          {triageResult && !loading && (
            <div className="space-y-4">
              {/* Emergency Banner or Home Care Banner */}
              {triageResult.isEmergency ? (
                <div className="bg-red-600 text-white rounded-2xl p-6 shadow-xl border border-red-700 space-y-4 animate-pulse">
                  <div className="flex items-center justify-between">
                    <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/30">
                      <AlertTriangle className="w-4 h-4 text-amber-300" />
                      POTENTIAL MEDICAL EMERGENCY DETECTED
                    </span>

                    {triageResult.elderVoiceSummary && (
                      <button
                        onClick={() =>
                          isPlayingSpeech
                            ? stopSpeech()
                            : speakText(triageResult.elderVoiceSummary || "")
                        }
                        className="bg-white text-red-900 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1 shadow-xs"
                      >
                        {isPlayingSpeech ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        {isPlayingSpeech ? "Stop Speech" : "Read Aloud"}
                      </button>
                    )}
                  </div>

                  <h3 className="text-xl font-black">{triageResult.summary}</h3>

                  <p className="text-xs text-red-100 font-medium">
                    {triageResult.emergencyInstructions || "Immediate medical evaluation is recommended. Do not delay seeking emergency help."}
                  </p>

                  {/* Dispatch SOS Button */}
                  <div className="pt-2">
                    <button
                      onClick={onTriggerSOS}
                      className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 rounded-xl text-base shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                      <PhoneCall className="w-5 h-5 animate-bounce" />
                      DISPATCH AMBULANCE & TRIGGER SOS NOW
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Non-Emergency Care Guidance
                    </span>

                    {triageResult.elderVoiceSummary && (
                      <button
                        onClick={() =>
                          isPlayingSpeech
                            ? stopSpeech()
                            : speakText(triageResult.elderVoiceSummary || "")
                        }
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1"
                      >
                        {isPlayingSpeech ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        {isPlayingSpeech ? "Stop" : "Read Aloud"}
                      </button>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900">{triageResult.summary}</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Recommended Specialist: <span className="font-bold text-teal-700">{triageResult.recommendedSpecialty}</span>
                    </p>
                  </div>

                  {/* Action Steps */}
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">
                      Suggested Actions
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {triageResult.suggestedActions.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* OTC Comfort Measures */}
                  {triageResult.otcRecommendations && triageResult.otcRecommendations.length > 0 && (
                    <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl text-xs text-teal-900 space-y-1">
                      <span className="font-bold">Home Care Measures: </span>
                      <p className="text-teal-800">{triageResult.otcRecommendations.join(", ")}</p>
                    </div>
                  )}

                  {/* Recommended Top Local Doctors */}
                  <div className="pt-2 border-t border-slate-100">
                    <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3">
                      Top Verified {triageResult.recommendedSpecialty} Nearby
                    </h4>

                    <div className="space-y-2">
                      {doctors
                        .filter(
                          (d) =>
                            d.specialty.toLowerCase().includes(triageResult.recommendedSpecialty.toLowerCase()) ||
                            triageResult.recommendedSpecialty.toLowerCase().includes("general")
                        )
                        .slice(0, 2)
                        .map((doc) => (
                          <div
                            key={doc.id}
                            className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-center justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={doc.avatar}
                                alt={doc.name}
                                className="w-10 h-10 rounded-xl object-cover"
                              />
                              <div>
                                <div className="font-bold text-slate-900 text-xs flex items-center gap-1">
                                  {doc.name}
                                  {doc.blueTickVerified && (
                                    <span className="text-blue-600 font-bold text-[10px]">✓</span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  {doc.locality} • ★ {doc.rating}
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={() => onBookDoctor(doc)}
                              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                            >
                              Book
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
