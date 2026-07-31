import React from "react";
import { UserRole, CurrencyCode, LanguageCode } from "../types";
import {
  HeartPulse,
  Menu,
  AlertTriangle,
  Globe,
  DollarSign,
  LogIn,
  LogOut,
  UserCheck,
  User,
  Stethoscope,
  Activity,
  FileText,
  Award,
  MapPin,
  FolderHeart,
  Building2,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";

interface NavbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen?: boolean;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onTriggerSOS: () => void;
  currentCurrency: CurrencyCode;
  onCurrencyChange: (curr: CurrencyCode) => void;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenAuth: () => void;
  currentUser: { name: string; email: string; role: UserRole } | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  isSidebarOpen = false,
  currentRole,
  onRoleChange,
  activeTab,
  onTabChange,
  onTriggerSOS,
  currentCurrency,
  onCurrencyChange,
  currentLanguage,
  onLanguageChange,
  onOpenAuth,
  currentUser,
  onLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800 shadow-2xl">
      {/* Top Main Navbar Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Sidebar Toggle Button & Brand Logo */}
        <div className="flex items-center gap-3">
          {/* 3-Horizontal-Lines Menu Button (Always Visible) */}
          <button
            onClick={onToggleSidebar}
            className={`p-2 rounded-xl transition-all border flex items-center justify-center ${
              isSidebarOpen
                ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-md shadow-cyan-500/20"
                : "text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 border-slate-700/80"
            }`}
            title="Toggle Navigation Sidebar"
          >
            <Menu className="w-5 h-5 text-cyan-400" />
          </button>

          {/* Brand Logo */}
          <div
            onClick={() => onTabChange(currentRole === "patient" ? "home" : "doctor-dashboard")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 p-0.5 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-white font-display">
                  Med<span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">Oura</span>
                </span>
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                  AI 3.0
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Navigation Links (Hidden on small screens, clean pill style) */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800 shadow-inner">
          <button
            onClick={() => onTabChange("sentinel")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === "sentinel"
                ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/40"
                : "text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/30"
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>SentinelAI Radar</span>
          </button>

          {currentRole === "patient" ? (
            <>
              <button
                onClick={() => onTabChange("home")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "home"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onTabChange("triage")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === "triage"
                    ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                AI Triage
              </button>
              <button
                onClick={() => onTabChange("prescription")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "prescription"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Rx Decoder
              </button>
              <button
                onClick={() => onTabChange("leaderboard")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "leaderboard"
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Top Doctors
              </button>
              <button
                onClick={() => onTabChange("map")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "map"
                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Map
              </button>
              <button
                onClick={() => onTabChange("vault")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "vault"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-purple-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Vault
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onTabChange("doctor-dashboard")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "doctor-dashboard"
                    ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Doctor Console
              </button>
              <button
                onClick={() => onTabChange("verification")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === "verification"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Blue Tick Proof
              </button>
              <button
                onClick={() => onTabChange("locations")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "locations"
                    ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Locations
              </button>
              <button
                onClick={() => onTabChange("leaderboard")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "leaderboard"
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Ranks
              </button>
            </>
          )}
        </nav>

        {/* Right Action Group: Auth, Role Pill, Emergency SOS */}
        <div className="flex items-center gap-2.5">
          {/* Quick Role Switcher Pill (Desktop) */}
          <div className="hidden sm:flex bg-slate-950 p-0.5 rounded-full border border-slate-800">
            <button
              onClick={() => onRoleChange("patient")}
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                currentRole === "patient"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              Patient
            </button>
            <button
              onClick={() => onRoleChange("doctor")}
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                currentRole === "doctor"
                  ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              Doctor
            </button>
          </div>

          {/* User Auth Profile Badge */}
          {currentUser ? (
            <div className="flex items-center gap-2 bg-slate-800/90 border border-slate-700/80 rounded-xl px-2.5 py-1 text-xs font-bold text-white">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="hidden sm:inline-block max-w-[100px] truncate">{currentUser.name}</span>
              <button
                onClick={onLogout}
                className="text-slate-400 hover:text-red-400 p-0.5 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline-block">Sign In / Sign Up</span>
              <span className="sm:hidden">Login</span>
            </button>
          )}

          {/* 3D SOS Button */}
          <button
            onClick={onTriggerSOS}
            className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-600 active:scale-95 text-white font-black px-3.5 py-1.5 rounded-xl shadow-lg shadow-red-600/40 border border-red-400/30 flex items-center gap-1.5 text-xs transition-all shrink-0"
          >
            <AlertTriangle className="w-3.5 h-3.5 animate-bounce text-amber-300" />
            <span className="font-black tracking-wide">SOS</span>
          </button>
        </div>
      </div>
    </header>
  );
};
