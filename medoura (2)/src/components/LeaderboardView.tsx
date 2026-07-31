import React, { useState } from "react";
import { Doctor, LeaderboardSortBy, CurrencyCode } from "../types";
import { formatFee } from "../utils/formatters";
import { Award, ThumbsUp, Clock, Heart, ShieldCheck, MapPin, Search, Calendar, Sparkles, Filter, CheckCircle2 } from "lucide-react";

interface LeaderboardViewProps {
  doctors: Doctor[];
  onUpvoteDoctor: (doctorId: string) => void;
  onBookDoctor: (doctor: Doctor) => void;
  currentCurrency?: CurrencyCode;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  doctors,
  onUpvoteDoctor,
  onBookDoctor,
  currentCurrency = "USD",
}) => {

  const [sortBy, setSortBy] = useState<LeaderboardSortBy>("likes");
  const [searchLocality, setSearchLocality] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const specialties = ["All", ...Array.from(new Set(doctors.map((d) => d.specialty)))];

  // Calculate monthly reset days
  const daysLeftInMonth = 12;

  // Filter and Sort Doctors
  const filteredDoctors = doctors
    .filter((doc) => {
      const matchLocality =
        !searchLocality ||
        doc.locality.toLowerCase().includes(searchLocality.toLowerCase()) ||
        doc.city.toLowerCase().includes(searchLocality.toLowerCase()) ||
        doc.locations.some((l) => l.locality.toLowerCase().includes(searchLocality.toLowerCase()));
      const matchSpecialty = selectedSpecialty === "All" || doc.specialty === selectedSpecialty;
      return matchLocality && matchSpecialty;
    })
    .sort((a, b) => {
      if (sortBy === "likes") {
        return b.likesCount - a.likesCount;
      } else if (sortBy === "responseTime") {
        return a.responseTimeMin - b.responseTimeMin; // lower is faster
      } else {
        return b.patientSatisfactionRate - a.patientSatisfactionRate;
      }
    });

  return (
    <div className="space-y-6">
      {/* Leaderboard Header & Reset Counter Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/30 mb-3">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Dynamic Locality Leaderboard
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Top Rated Doctors in Your Locality
            </h1>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">
              Recognizing medical excellence based on verified patient feedback, emergency response speeds, and care satisfaction.
            </p>
          </div>

          {/* Monthly Reset Clock Box */}
          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl shrink-0 text-center sm:text-left">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold mb-1">
              <Calendar className="w-4 h-4 animate-bounce" />
              Monthly Reset Guarantee
            </div>
            <div className="text-lg font-black text-white">
              Resets in <span className="text-amber-400">{daysLeftInMonth} Days</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 max-w-[200px]">
              Ranks reset every month to give new & rising doctors a fair chance to top the leaderboard.
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Sort Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setSortBy("likes")}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              sortBy === "likes"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
            Top Liked
          </button>

          <button
            onClick={() => setSortBy("responseTime")}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              sortBy === "responseTime"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            Fastest Response Time
          </button>

          <button
            onClick={() => setSortBy("satisfaction")}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              sortBy === "satisfaction"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            Patient Satisfaction
          </button>
        </div>

        {/* Locality & Specialty Search */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
          <div className="relative w-full sm:w-48">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search locality..."
              value={searchLocality}
              onChange={(e) => setSearchLocality(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="w-full sm:w-40 py-1.5 px-3 text-xs border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none bg-white font-medium"
          >
            {specialties.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Leaderboard Cards List */}
      <div className="space-y-4">
        {filteredDoctors.map((doc, index) => {
          const rank = index + 1;
          const isTopThree = rank <= 3;

          return (
            <div
              key={doc.id}
              className={`bg-white rounded-2xl border p-5 transition-all shadow-xs hover:shadow-md relative overflow-hidden ${
                isTopThree ? "border-amber-200 bg-gradient-to-r from-amber-50/30 via-white to-white" : "border-slate-200"
              }`}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                {/* Rank Badge & Doctor Details */}
                <div className="flex items-start gap-4">
                  {/* Rank Badge */}
                  <div className="shrink-0 flex flex-col items-center justify-center">
                    <div
                      className={`w-10 h-10 rounded-2xl font-black text-sm flex items-center justify-center ${
                        rank === 1
                          ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30 ring-2 ring-amber-300"
                          : rank === 2
                          ? "bg-slate-300 text-slate-900"
                          : rank === 3
                          ? "bg-amber-700/20 text-amber-800"
                          : "bg-slate-100 text-slate-600 font-bold"
                      }`}
                    >
                      #{rank}
                    </div>
                    {isTopThree && (
                      <span className="text-[10px] font-extrabold text-amber-700 mt-1 uppercase tracking-wider">
                        Top {rank}
                      </span>
                    )}
                  </div>

                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-xs"
                    />
                    {doc.blueTickVerified && (
                      <span
                        className="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-black shadow-xs ring-2 ring-white"
                        title="Certified Blue Tick Verified Doctor"
                      >
                        ✓
                      </span>
                    )}
                  </div>

                  {/* Information */}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                      {doc.blueTickVerified && (
                        <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-blue-600" />
                          Certified Blue Tick
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-blue-600">{doc.title} • {doc.specialty}</p>

                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-2 flex-wrap">
                      <span className="flex items-center gap-1 font-semibold text-slate-700">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {doc.locality}, {doc.city} ({doc.locations.length} Practice Places)
                      </span>
                      <span>•</span>
                      <span>{doc.experienceYears} Yrs Exp</span>
                      <span>•</span>
                      <span className="text-amber-600 font-bold">★ {doc.rating} ({doc.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Key Metrics & Action */}
                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="grid grid-cols-3 gap-3 text-center pr-2 border-r border-slate-200">
                    <div>
                      <div className="text-xs font-black text-slate-900 flex items-center justify-center gap-1">
                        <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
                        {doc.likesCount}
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium">Patient Likes</div>
                    </div>

                    <div>
                      <div className="text-xs font-black text-emerald-700 flex items-center justify-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        ~{doc.responseTimeMin} m
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium">Response Speed</div>
                    </div>

                    <div>
                      <div className="text-xs font-black text-purple-700">
                        {doc.patientSatisfactionRate}%
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium">Satisfaction</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Upvote Button */}
                    <button
                      onClick={() => onUpvoteDoctor(doc.id)}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all border border-blue-200 active:scale-95"
                      title="Like / Upvote Doctor for this month"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      Like
                    </button>

                    {/* Book Appointment Button */}
                    <button
                      onClick={() => onBookDoctor(doc)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md shadow-blue-500/20 transition-all active:scale-95 whitespace-nowrap"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
