import React from "react";
import { UserRole, CurrencyCode, LanguageCode } from "../types";
import {
  Activity,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  User,
  FileText,
  Award,
  MapPin,
  FolderHeart,
  Building2,
  AlertTriangle,
  Type,
  Globe,
  DollarSign,
  LogIn,
  LogOut,
  UserCheck,
  X,
  LayoutDashboard,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onTriggerSOS: () => void;
  isSeniorFont: boolean;
  onToggleSeniorFont: () => void;
  currentCurrency: CurrencyCode;
  onCurrencyChange: (curr: CurrencyCode) => void;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currentUser: { name: string; email: string; role: UserRole } | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  currentRole,
  onRoleChange,
  activeTab,
  onTabChange,
  onTriggerSOS,
  isSeniorFont,
  onToggleSeniorFont,
  currentCurrency,
  onCurrencyChange,
  currentLanguage,
  onLanguageChange,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const patientNavItems = [
    { id: "home", label: "Dashboard", icon: LayoutDashboard },
    { id: "sentinel", label: "SentinelAI Outbreak Radar", icon: Globe, badge: "AI Early Warning" },
    { id: "triage", label: "AI Triage & Voice", icon: Activity },
    { id: "prescription", label: "Prescription Decoder", icon: FileText },
    { id: "leaderboard", label: "Top Rated Doctors", icon: Award },
    { id: "map", label: "Hospital Map", icon: MapPin },
    { id: "vault", label: "Health Vault", icon: FolderHeart },
  ];

  const doctorNavItems = [
    { id: "doctor-dashboard", label: "Doctor Console", icon: LayoutDashboard },
    { id: "sentinel", label: "SentinelAI Outbreak Radar", icon: Globe, badge: "Mission Control" },
    { id: "verification", label: "Blue Tick Proof", icon: ShieldCheck },
    { id: "locations", label: "Practice Locations", icon: Building2 },
    { id: "leaderboard", label: "Monthly Ranks", icon: Award },
  ];

  const navItems = currentRole === "patient" ? patientNavItems : doctorNavItems;

  return (
    <>
      {/* Mobile & Desktop Overlay Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out shadow-2xl ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black text-white tracking-tight">
                  Med<span className="text-cyan-400">Oura</span>
                </span>
                <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-[9px] font-black px-1.5 py-0.5 rounded-full">
                  AI 3.0
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold">Global Medical Portal</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition-colors"
            title="Close Sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Account Bar */}
        <div className="px-4 py-3 bg-slate-950/80 border-b border-slate-800">
          {currentUser ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-xs shrink-0">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{currentUser.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">{currentUser.email}</div>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="text-slate-400 hover:text-red-400 p-1.5 rounded-lg transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                onOpenAuth();
                onClose();
              }}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              <LogIn className="w-4 h-4" />
              Sign In / Create Account
            </button>
          )}
        </div>

        {/* Role Toggle Pill */}
        <div className="p-4 border-b border-slate-800">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Switch Interface Mode
          </div>
          <div className="bg-slate-950 p-1 rounded-2xl border border-slate-800 flex items-center shadow-inner">
            <button
              onClick={() => onRoleChange("patient")}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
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
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                currentRole === "doctor"
                  ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              Doctor
            </button>
          </div>
        </div>

        {/* Main Navigation Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            {currentRole === "patient" ? "Patient Services" : "Clinical Tools"}
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? currentRole === "patient"
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                      : "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/25"
                    : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 uppercase tracking-wider">
                    {item.badge}
                  </span>
                ) : (
                  isActive && <ChevronRight className="w-4 h-4" />
                )}
              </button>
            );
          })}
        </div>

        {/* Global Settings & Preferences in Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-950/60">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Regional Preferences
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Currency Selector */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-xs font-bold text-teal-300 flex items-center">
              <DollarSign className="w-3.5 h-3.5 text-teal-400 mr-1 shrink-0" />
              <select
                value={currentCurrency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="bg-transparent text-white focus:outline-none cursor-pointer text-xs font-bold w-full"
              >
                <option value="USD" className="bg-slate-900 text-white">USD ($)</option>
                <option value="EUR" className="bg-slate-900 text-white">EUR (€)</option>
                <option value="GBP" className="bg-slate-900 text-white">GBP (£)</option>
                <option value="INR" className="bg-slate-900 text-white">INR (₹)</option>
                <option value="AED" className="bg-slate-900 text-white">AED (د.إ)</option>
              </select>
            </div>

            {/* Language Selector */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-xs font-bold text-blue-300 flex items-center">
              <Globe className="w-3.5 h-3.5 text-blue-400 mr-1 shrink-0" />
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                className="bg-transparent text-white focus:outline-none cursor-pointer text-xs font-bold w-full"
              >
                <option value="en" className="bg-slate-900 text-white">English</option>
                <option value="es" className="bg-slate-900 text-white">Español</option>
                <option value="fr" className="bg-slate-900 text-white">Français</option>
                <option value="de" className="bg-slate-900 text-white">Deutsch</option>
                <option value="hi" className="bg-slate-900 text-white">हिन्दी</option>
                <option value="ar" className="bg-slate-900 text-white">العربية</option>
              </select>
            </div>
          </div>

          {/* Senior High-Legibility Font Toggle */}
          <button
            onClick={onToggleSeniorFont}
            className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${
              isSeniorFont
                ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4" />
              <span>Senior Large Font</span>
            </div>
            <span className="text-[10px] font-black uppercase">
              {isSeniorFont ? "ON" : "OFF"}
            </span>
          </button>

          {/* Quick Emergency SOS inside Sidebar */}
          <button
            onClick={() => {
              onTriggerSOS();
              onClose();
            }}
            className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all border border-red-500/40"
          >
            <AlertTriangle className="w-4 h-4 animate-bounce text-amber-300" />
            <span>1-TAP EMERGENCY SOS</span>
          </button>
        </div>
      </aside>
    </>
  );
};
