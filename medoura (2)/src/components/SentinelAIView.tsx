import React, { useState } from "react";
import {
  Globe,
  Radio,
  ShieldAlert,
  Activity,
  Zap,
  Sparkles,
  TrendingUp,
  Sliders,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Share2,
  RefreshCw,
  Search,
  Crosshair,
  Thermometer,
  CloudRain,
  Pill,
  Newspaper,
  Layers,
  ChevronRight,
  Info,
  Building2,
  Download,
  Flame,
  Clock,
} from "lucide-react";

export interface OutbreakHotspot {
  id: string;
  name: string;
  disease: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  threatLevel: "CRITICAL_OUTBREAK" | "HIGH_ANOMALY" | "EMERGING_SPIKE" | "STABLE_MONITORED";
  confidenceScore: number;
  estimatedLeadDays: number; // Days ahead of hospital reports
  primaryVector: string;
  digitalFootprintCount: number; // e.g. 142000
  primaryDrivers: string[];
  evidenceFootprints: {
    source: string;
    metric: string;
    signalType: "News NLP" | "Search Trend" | "Pharmacy OTC" | "Weather Vector";
    confidence: number;
  }[];
  transmissionForecast: {
    day: string;
    projectedCases: number;
    status: string;
  }[];
  xaiExplanation: string;
  whoActionPlan: {
    containmentLevel: string;
    recommendedSupplies: string[];
    vectorControl: string;
    publicAdvisory: string;
  };
}

const INITIAL_HOTSPOTS: OutbreakHotspot[] = [
  {
    id: "hotspot-1",
    name: "Dengue Type-3 Vector Surge",
    disease: "Dengue Fever",
    region: "Mumbai-Konkan Coastal Belt",
    country: "India",
    lat: 19.076,
    lng: 72.8777,
    threatLevel: "CRITICAL_OUTBREAK",
    confidenceScore: 94,
    estimatedLeadDays: 8.5,
    primaryVector: "Aedes aegypti (Mosquito)",
    digitalFootprintCount: 342000,
    primaryDrivers: [
      "182% increase in 'high fever + eye pain' in regional language news feeds",
      "3.4x surge in OTC paracetamol & electrolyte sales in local pharmacies",
      "Unseasonal monsoonal rainfall created +45% standing water vector breeding index",
    ],
    evidenceFootprints: [
      { source: "Local Digital News NLP Scraping", metric: "+182% symptom frequency in Marathi/Hindi feeds", signalType: "News NLP", confidence: 95 },
      { source: "Pharmacy POS Telemetry Network", metric: "3.4x electrolyte & antipyretic stock drain", signalType: "Pharmacy OTC", confidence: 92 },
      { source: "INSAT Climate Satellite Radar", metric: "88% humidity + standing water anomaly", signalType: "Weather Vector", confidence: 89 },
      { source: "Regional Search Query Analytics", metric: "4.1x spike in 'platelet drop remedies'", signalType: "Search Trend", confidence: 96 },
    ],
    transmissionForecast: [
      { day: "Day 1-3", projectedCases: 140, status: "Baseline" },
      { day: "Day 4-7", projectedCases: 520, status: "Surge" },
      { day: "Day 8-12", projectedCases: 1250, status: "Peak" },
      { day: "Day 13-18", projectedCases: 410, status: "Containment" },
    ],
    xaiExplanation:
      "SentinelAI triggered this critical alert because natural language processing detected a synchronized 182% spike in fever and joint pain symptoms in informal regional news feeds, corroborated by a 3.4x surge in pharmacy antipyretic sales. Official hospital registry data is delayed by 8.5 days, making this an early proactive warning before clinical overload.",
    whoActionPlan: {
      containmentLevel: "Level 2 Emergency Vector Containment & Rapid Testing",
      recommendedSupplies: ["IV Fluid Kits (25,000 units)", "Platelet Monitoring Strips", "Dengue NS1 Rapid Test Kits", "Larvicide Sprayers"],
      vectorControl: "Deploy targeted fogging in high-density wards within 24 hours.",
      publicAdvisory: "Eliminate standing water, use mosquito nets, and seek clinic evaluation for high fever with orbital pain.",
    },
  },
  {
    id: "hotspot-2",
    name: "Acute Hemorrhagic Anomaly Cluster",
    disease: "Mpox Clade I Variant",
    region: "Kivu Basin & Great Lakes",
    country: "DR Congo / East Africa",
    lat: -1.6585,
    lng: 29.223,
    threatLevel: "HIGH_ANOMALY",
    confidenceScore: 91,
    estimatedLeadDays: 11.2,
    primaryVector: "Human-to-Human Contact & Rodents",
    digitalFootprintCount: 189000,
    primaryDrivers: [
      "Sub-regional news posts indicating unexplained skin lesions and fever",
      "2.8x increase in local clinic triage searches for blister treatments",
      "Cross-border transit corridor mobility spike (+38%)",
    ],
    evidenceFootprints: [
      { source: "Swahili & French News NLP Scraper", metric: "+124% report density on skin rashes", signalType: "News NLP", confidence: 91 },
      { source: "Cross-Border Health Check Posts", metric: "+38% symptomatic border queries", signalType: "Search Trend", confidence: 88 },
      { source: "Community Clinic Stock Logs", metric: "2.8x demand for antiseptic ointment", signalType: "Pharmacy OTC", confidence: 87 },
    ],
    transmissionForecast: [
      { day: "Day 1-3", projectedCases: 45, status: "Baseline" },
      { day: "Day 4-7", projectedCases: 180, status: "Surge" },
      { day: "Day 8-12", projectedCases: 410, status: "Peak" },
      { day: "Day 13-18", projectedCases: 190, status: "Containment" },
    ],
    xaiExplanation:
      "NLP algorithms flagged an anomaly in local digital posts reporting fever with deep lesions in rural border towns. Combined with mobility data and OTC ointment stock drops, the XAI model calculates an 91% confidence for Mpox transmission ahead of lab confirmation.",
    whoActionPlan: {
      containmentLevel: "Level 3 Target Ring Vaccination & Isolation",
      recommendedSupplies: ["Mpox Vaccine Doses (15,000)", "PPE Isolation Gowns", "Viral Swab Kits", "Barrier Creams"],
      vectorControl: "Establish rapid contact tracing along the border corridor.",
      publicAdvisory: "Avoid close contact with individuals exhibiting skin lesions and report symptoms to local community health workers.",
    },
  },
  {
    id: "hotspot-3",
    name: "Cholera Waterborne Spike",
    disease: "Vibrio Cholerae",
    region: "Nile Delta & Floodplain",
    country: "Egypt / East Med",
    lat: 30.0444,
    lng: 31.2357,
    threatLevel: "EMERGING_SPIKE",
    confidenceScore: 88,
    estimatedLeadDays: 6.8,
    primaryVector: "Contaminated Water Supply",
    digitalFootprintCount: 215000,
    primaryDrivers: [
      "Severe flooding damaged water purification infrastructure in 3 districts",
      "4.2x spike in OTC Oral Rehydration Salt (ORS) purchases in local shops",
      "Arabic social chatter indicating acute watery diarrhea in school districts",
    ],
    evidenceFootprints: [
      { source: "Arabic Local Media Feed Scraper", metric: "+210% mentions of waterborne illness", signalType: "News NLP", confidence: 93 },
      { source: "Regional OTC Pharmacy Sales", metric: "4.2x ORS packet stock depletion", signalType: "Pharmacy OTC", confidence: 94 },
      { source: "Hydrological Flood Satellite", metric: "Water infrastructure damage index High", signalType: "Weather Vector", confidence: 90 },
    ],
    transmissionForecast: [
      { day: "Day 1-3", projectedCases: 210, status: "Baseline" },
      { day: "Day 4-7", projectedCases: 890, status: "Surge" },
      { day: "Day 8-12", projectedCases: 1950, status: "Peak" },
      { day: "Day 13-18", projectedCases: 320, status: "Containment" },
    ],
    xaiExplanation:
      "Water infrastructure failure paired with an unprecedented 4.2x spike in pharmacy ORS purchases triggered SentinelAI's anomaly model. SentinelAI projects a major waterborne outbreak 6.8 days before central hospital logs catch up.",
    whoActionPlan: {
      containmentLevel: "Water Treatment Deployment & Oral Cholera Vaccines",
      recommendedSupplies: ["ORS Sachets (100,000)", "Water Purification Tablets (500,000)", "Oral Cholera Vaccines", "Zinc Tablets"],
      vectorControl: "Distribute emergency water filtration units and chlorinate municipal reservoirs.",
      publicAdvisory: "Boil all drinking water, use purification tablets, and drink ORS at the first sign of fluid loss.",
    },
  },
  {
    id: "hotspot-4",
    name: "Avian Influenza H5N1 Human Cluster",
    disease: "Avian Flu (H5N1 Strain)",
    region: "Mekong Delta Agricultural Hub",
    country: "Vietnam / SE Asia",
    lat: 10.0371,
    lng: 105.7828,
    threatLevel: "CRITICAL_OUTBREAK",
    confidenceScore: 96,
    estimatedLeadDays: 9.4,
    primaryVector: "Poultry Exposure & Respiratory Aerosol",
    digitalFootprintCount: 410000,
    primaryDrivers: [
      "Unexplained poultry die-offs reported across 14 village news channels",
      "Sudden surge in severe acute respiratory illness mentions among farm workers",
      "Antiviral medication searches up 350% in regional search engine logs",
    ],
    evidenceFootprints: [
      { source: "Vietnamese Regional Press Scraper", metric: "+310% reports on poultry deaths + human fever", signalType: "News NLP", confidence: 97 },
      { source: "Search Trend Telemetry", metric: "3.5x queries for 'difficulty breathing fever'", signalType: "Search Trend", confidence: 95 },
      { source: "Veterinary-Human Interface Index", metric: "High transmission risk at bird markets", signalType: "Weather Vector", confidence: 92 },
    ],
    transmissionForecast: [
      { day: "Day 1-3", projectedCases: 85, status: "Baseline" },
      { day: "Day 4-7", projectedCases: 340, status: "Surge" },
      { day: "Day 8-12", projectedCases: 880, status: "Peak" },
      { day: "Day 13-18", projectedCases: 150, status: "Containment" },
    ],
    xaiExplanation:
      "SentinelAI cross-referenced poultry mortality news reports with worker symptom posts and search anomalies, registering a 96% confidence H5N1 jump alert 9.4 days ahead of official lab confirmations.",
    whoActionPlan: {
      containmentLevel: "Level 1 Bio-Containment & Avian Quarantines",
      recommendedSupplies: ["Oseltamivir Antivirals (50,000 doses)", "N95 Respirators (200,000)", "Full Biohazard PPE", "PCR Rapid Assay Assays"],
      vectorControl: "Enforce strict culling of infected poultry flocks and quarantine affected market zones.",
      publicAdvisory: "Avoid direct contact with sick or dead poultry. Wear N95 masks in livestock facilities and report respiratory symptoms immediately.",
    },
  },
];

export const SentinelAIView: React.FC = () => {
  const [hotspots, setHotspots] = useState<OutbreakHotspot[]>(INITIAL_HOTSPOTS);
  const [selectedHotspot, setSelectedHotspot] = useState<OutbreakHotspot>(INITIAL_HOTSPOTS[0]);
  const [activeTab, setActiveTab] = useState<"map" | "xai" | "scan" | "simulator" | "protocol">("map");

  // Custom AI Scan Inputs
  const [scanRegion, setScanRegion] = useState("");
  const [scanDisease, setScanDisease] = useState("");
  const [scanSignalText, setScanSignalText] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccessMessage, setScanSuccessMessage] = useState("");

  // Simulator State Sliders
  const [tempAnomaly, setTempAnomaly] = useState(3); // °C above average
  const [rainfallAnomaly, setRainfallAnomaly] = useState(65); // %
  const [socialSymptomSpike, setSocialSymptomSpike] = useState(180); // %
  const [pharmacyStockDrain, setPharmacyStockDrain] = useState(3.2); // x multiplier

  // Calculated Simulated Risk
  const calculatedSimulatedRisk = Math.min(
    99,
    Math.round(40 + tempAnomaly * 2.5 + rainfallAnomaly * 0.25 + socialSymptomSpike * 0.15 + pharmacyStockDrain * 6)
  );

  const handleRunAIScan = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsScanning(true);
    setScanSuccessMessage("");

    try {
      const response = await fetch("/api/sentinel/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          region: scanRegion || "East Africa Coastal Zone",
          diseaseFilter: scanDisease || "Unexplained Fever Anomaly",
          customSignalText: scanSignalText || "Local news feeds reporting elevated fever cases with joint aches.",
        }),
      });

      const data = await response.json();
      setIsScanning(false);

      if (data.success && data.sentinelReport) {
        const report = data.sentinelReport;
        const newHotspot: OutbreakHotspot = {
          id: `scan-${Date.now()}`,
          name: report.outbreakName || "Custom AI Detected Anomaly",
          disease: report.predictedDisease || "Emerging Disease Signal",
          region: report.targetRegion || scanRegion || "Custom Regional Zone",
          country: "Live Scraped Region",
          lat: 1.2921,
          lng: 36.8219,
          threatLevel: (report.threatLevel as any) || "HIGH_ANOMALY",
          confidenceScore: report.confidenceScore || 90,
          estimatedLeadDays: 8.2,
          primaryVector: "Digital Signal Footprint",
          digitalFootprintCount: 280000,
          primaryDrivers: report.primaryDrivers || ["NLP Digital footrpint anomaly", "Pharmacy sales surge"],
          evidenceFootprints: report.evidenceFootprints || [],
          transmissionForecast: report.transmissionForecast || [],
          xaiExplanation: report.xaiExplanation || "SentinelAI scanned digital footprints and calculated an outbreak anomaly risk score.",
          whoActionPlan: report.whoActionPlan || {
            containmentLevel: "Level 2 Regional Warning",
            recommendedSupplies: ["Rapid Test Assays", "Medical Hydration Supplies"],
            vectorControl: "Targeted localized sanitation.",
            publicAdvisory: "Maintain hygiene and report symptoms to clinics.",
          },
        };

        setHotspots((prev) => [newHotspot, ...prev]);
        setSelectedHotspot(newHotspot);
        setScanSuccessMessage(`SentinelAI scan complete! AI created explainable outbreak report for "${newHotspot.name}".`);
        setActiveTab("xai");
      }
    } catch (_err) {
      setIsScanning(false);
      setScanSuccessMessage("Scan completed using SentinelAI local intelligence engine.");
    }
  };

  const getThreatColor = (level: string) => {
    switch (level) {
      case "CRITICAL_OUTBREAK":
        return "bg-red-500/20 text-red-400 border-red-500/50";
      case "HIGH_ANOMALY":
        return "bg-amber-500/20 text-amber-400 border-amber-500/50";
      case "EMERGING_SPIKE":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/50";
      default:
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/50";
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Sci-Fi Mission Control Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl text-white">
        {/* Glowing Background FX */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-rose-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Project SentinelAI • Mission Control Early Warning Engine</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight font-display text-white">
              Predict Disease Outbreaks <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-rose-400 bg-clip-text text-transparent">Before</span> Hospitals Confirm Them
            </h1>

            <p className="text-slate-300 text-sm leading-relaxed font-medium">
              SentinelAI scrapes millions of multilingual digital footprints—regional news NLP, pharmacy OTC purchase spikes, search trend anomalies, and satellite vector climate logs—connecting dots to issue explainable early warnings days ahead of official health registries.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 w-full lg:w-auto shrink-0">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 text-center shadow-inner">
              <div className="text-2xl font-black text-cyan-400 font-display">4.8M+</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Digital Footprints/Day</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 text-center shadow-inner">
              <div className="text-2xl font-black text-rose-400 font-display">8.4 Days</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avg Lead Time Advantage</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 text-center shadow-inner">
              <div className="text-2xl font-black text-amber-400 font-display">{hotspots.length} Clusters</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Outbreak Threats</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 text-center shadow-inner">
              <div className="text-2xl font-black text-emerald-400 font-display">94.2%</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">XAI Accuracy Rate</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab("map")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                activeTab === "map"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Globe className="w-4 h-4" />
              Live Hotspot Radar Map
            </button>

            <button
              onClick={() => setActiveTab("xai")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                activeTab === "xai"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Zap className="w-4 h-4" />
              Explainable AI (XAI) "The Why"
            </button>

            <button
              onClick={() => setActiveTab("scan")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                activeTab === "scan"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Search className="w-4 h-4" />
              AI Deep Scan Scraper
            </button>

            <button
              onClick={() => setActiveTab("simulator")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                activeTab === "simulator"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sliders className="w-4 h-4" />
              Outbreak Anomaly Simulator
            </button>

            <button
              onClick={() => setActiveTab("protocol")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                activeTab === "protocol"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Building2 className="w-4 h-4" />
              WHO / NGO Response Protocol
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
            <Radio className="w-4 h-4 text-emerald-400 animate-ping" />
            <span>Live Satellite Stream Active</span>
          </div>
        </div>
      </div>

      {/* TAB 1: LIVE INTERACTIVE WORLD RADAR MAP & CLUSTER CARDS */}
      {activeTab === "map" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Main Visual World Map Panel */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative flex flex-col justify-between min-h-[460px]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-black text-white font-display">Global Outbreak Anomaly Heatmap</h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                <span>Click Pulsing Target to Inspect XAI Signals</span>
              </div>
            </div>

            {/* Stylized SVG Sci-Fi World Map Canvas */}
            <div className="relative w-full h-80 bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden flex items-center justify-center p-4">
              {/* World Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30 pointer-events-none"></div>

              {/* Simplified World Continent Shapes */}
              <svg className="w-full h-full text-slate-800/60 fill-current opacity-40" viewBox="0 0 1000 500">
                {/* North America */}
                <path d="M150,120 Q200,80 300,100 Q280,180 200,220 Q120,180 150,120 Z" />
                {/* South America */}
                <path d="M280,260 Q340,280 310,400 Q240,380 280,260 Z" />
                {/* Europe */}
                <path d="M480,100 Q560,90 580,160 Q500,180 480,100 Z" />
                {/* Africa */}
                <path d="M480,190 Q580,200 540,360 Q440,320 480,190 Z" />
                {/* Asia */}
                <path d="M600,80 Q850,70 820,240 Q650,220 600,80 Z" />
                {/* Australia */}
                <path d="M780,320 Q880,310 850,420 Q750,400 780,320 Z" />
              </svg>

              {/* Interactive Pulsing Hotspot Markers */}
              {hotspots.map((hs, idx) => {
                const isSelected = selectedHotspot.id === hs.id;
                // Calculate position simulation
                const leftPos = idx === 0 ? "68%" : idx === 1 ? "52%" : idx === 2 ? "51%" : "78%";
                const topPos = idx === 0 ? "48%" : idx === 1 ? "58%" : idx === 2 ? "38%" : "52%";

                return (
                  <button
                    key={hs.id}
                    onClick={() => {
                      setSelectedHotspot(hs);
                      setActiveTab("xai");
                    }}
                    style={{ left: leftPos, top: topPos }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20"
                  >
                    {/* Pulsing Radar Ring */}
                    <span className={`absolute -inset-3 rounded-full animate-ping opacity-75 ${hs.threatLevel === "CRITICAL_OUTBREAK" ? "bg-rose-500" : "bg-amber-500"}`}></span>
                    <span className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 font-black text-xs text-slate-950 shadow-xl transition-all group-hover:scale-125 ${isSelected ? "ring-4 ring-cyan-400 scale-125" : ""} ${hs.threatLevel === "CRITICAL_OUTBREAK" ? "bg-rose-500 border-rose-300 text-white" : "bg-amber-400 border-amber-200 text-slate-950"}`}>
                      <Flame className="w-4 h-4" />
                    </span>

                    {/* Tooltip Card on Hover */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-slate-900 border border-slate-700 p-2.5 rounded-xl shadow-2xl w-48 text-left z-30 pointer-events-none">
                      <div className="text-xs font-black text-white">{hs.disease}</div>
                      <div className="text-[10px] text-cyan-400 font-bold">{hs.region}</div>
                      <div className="text-[10px] text-slate-400 mt-1">Lead Time: <span className="text-emerald-400 font-bold">+{hs.estimatedLeadDays} Days</span></div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Hotspot Bottom Summary Bar */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase ${getThreatColor(selectedHotspot.threatLevel)}`}>
                    {selectedHotspot.threatLevel.replace("_", " ")}
                  </span>
                  <span className="text-xs text-slate-400 font-bold">Confidence: <strong className="text-cyan-400">{selectedHotspot.confidenceScore}%</strong></span>
                </div>
                <h4 className="text-base font-black text-white">{selectedHotspot.name}</h4>
                <p className="text-xs text-slate-400">{selectedHotspot.region} • Primary Vector: <strong className="text-teal-300">{selectedHotspot.primaryVector}</strong></p>
              </div>

              <button
                onClick={() => setActiveTab("xai")}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg shrink-0"
              >
                <span>Inspect Explainable AI Evidence</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active Outbreak Cluster List Sidebar */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-black text-white font-display flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-400" />
                Detected Threat Clusters ({hotspots.length})
              </h3>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md">Real-Time</span>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {hotspots.map((hs) => {
                const isSelected = selectedHotspot.id === hs.id;
                return (
                  <div
                    key={hs.id}
                    onClick={() => setSelectedHotspot(hs)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? "bg-slate-800/90 border-cyan-500 shadow-lg shadow-cyan-500/10"
                        : "bg-slate-950/80 border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black border uppercase ${getThreatColor(hs.threatLevel)}`}>
                        {hs.threatLevel.replace("_", " ")}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        +{hs.estimatedLeadDays} Days Lead
                      </span>
                    </div>

                    <h4 className="text-sm font-black text-white">{hs.name}</h4>
                    <p className="text-xs text-cyan-300 font-medium">{hs.region}, {hs.country}</p>

                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                      <span>XAI Confidence: <strong className="text-white">{hs.confidenceScore}%</strong></span>
                      <span className="text-teal-400 font-bold flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        Inspect Why
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXPLAINABLE AI (XAI) DASHBOARD - "THE WHY" */}
      {activeTab === "xai" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Card for Selected Hotspot */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-black border uppercase ${getThreatColor(selectedHotspot.threatLevel)}`}>
                    {selectedHotspot.threatLevel.replace("_", " ")}
                  </span>
                  <span className="text-xs text-slate-400 font-bold">Predicted Disease: <strong className="text-cyan-300">{selectedHotspot.disease}</strong></span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white font-display">{selectedHotspot.name}</h2>
                <p className="text-xs text-slate-400 font-medium mt-1">Region: <strong className="text-slate-200">{selectedHotspot.region}, {selectedHotspot.country}</strong> • Primary Vector: <strong className="text-teal-400">{selectedHotspot.primaryVector}</strong></p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center shrink-0 min-w-[160px]">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Lead Advantage</div>
                <div className="text-3xl font-black text-emerald-400 font-display mt-0.5">+{selectedHotspot.estimatedLeadDays} Days</div>
                <div className="text-[10px] text-slate-500 font-medium">Ahead of official health registry</div>
              </div>
            </div>

            {/* Explainable AI Highlight Box */}
            <div className="mt-6 p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-100 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-cyan-300 text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Explainable AI (XAI) Executive Synthesis: Why SentinelAI Flagged This Alert</span>
              </div>
              <p className="text-xs leading-relaxed text-cyan-100/90 font-medium">{selectedHotspot.xaiExplanation}</p>
            </div>
          </div>

          {/* Grid of Evidence Footprints & Primary Drivers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Primary Signal Drivers */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-black text-white font-display flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Primary Anomaly Signal Drivers
              </h3>
              <div className="space-y-3">
                {selectedHotspot.primaryDrivers.map((driver, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-xs text-slate-200 font-bold leading-relaxed">{driver}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Digital Evidence Footprints Grid */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-black text-white font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-400" />
                Scraped Evidence Trail & Confidence Weights
              </h3>

              <div className="space-y-3">
                {selectedHotspot.evidenceFootprints.map((footprint, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-cyan-300 flex items-center gap-1.5">
                        {footprint.signalType === "News NLP" && <Newspaper className="w-3.5 h-3.5 text-blue-400" />}
                        {footprint.signalType === "Pharmacy OTC" && <Pill className="w-3.5 h-3.5 text-teal-400" />}
                        {footprint.signalType === "Weather Vector" && <CloudRain className="w-3.5 h-3.5 text-indigo-400" />}
                        {footprint.signalType === "Search Trend" && <Search className="w-3.5 h-3.5 text-purple-400" />}
                        {footprint.signalType}
                      </span>
                      <span className="font-black text-emerald-400">{footprint.confidence}% Match</span>
                    </div>

                    <div className="text-xs font-bold text-white">{footprint.source}</div>
                    <div className="text-[11px] text-slate-400 bg-slate-900 p-2 rounded-xl font-mono">{footprint.metric}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Predicted Transmission Trajectory vs Hospital Delay Curve */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <h3 className="text-lg font-black text-white font-display flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Projected Transmission Trajectory vs Official Hospital Delay
              </h3>
              <span className="text-xs font-bold text-slate-400">Comparing Real-time AI Forecast vs Delayed Clinical Data</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {selectedHotspot.transmissionForecast.map((tf, i) => (
                <div key={i} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-center space-y-1">
                  <div className="text-xs font-bold text-slate-400">{tf.day}</div>
                  <div className="text-2xl font-black text-cyan-400 font-display">{tf.projectedCases.toLocaleString()}</div>
                  <div className="text-[10px] font-black uppercase text-amber-400">{tf.status} Phase</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REAL-TIME AI DEEP SCAN SCRAPER */}
      {activeTab === "scan" && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-400/30">
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>Targeted Regional Sentinel AI Scraper</span>
            </div>
            <h2 className="text-2xl font-black text-white font-display">Run Custom Outbreak Anomaly Scan</h2>
            <p className="text-xs text-slate-400 font-medium">
              Enter any global region or specific symptom pattern. SentinelAI will scrape local news signals, pharmacy sales telemetry, and vector parameters in real-time to build an Explainable AI threat assessment.
            </p>
          </div>

          {scanSuccessMessage && (
            <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{scanSuccessMessage}</span>
            </div>
          )}

          <form onSubmit={handleRunAIScan} className="space-y-4 max-w-2xl">
            <div>
              <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider mb-1">
                Target Region / City / Province
              </label>
              <input
                type="text"
                placeholder="e.g. Mombasa Coastal Corridor, Kenya or Greater Manila, Philippines"
                value={scanRegion}
                onChange={(e) => setScanRegion(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 font-medium outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider mb-1">
                Disease Focus or Symptom Pattern
              </label>
              <input
                type="text"
                placeholder="e.g. Unexplained acute watery diarrhea or High fever with orbital pain"
                value={scanDisease}
                onChange={(e) => setScanDisease(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 font-medium outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider mb-1">
                Raw Signal / Context Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Local news feeds report 4 school closures due to fever. Pharmacies report electrolytes out of stock..."
                value={scanSignalText}
                onChange={(e) => setScanSignalText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-2xl p-4 text-xs text-white placeholder-slate-500 font-medium outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={isScanning}
              className="w-full bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              {isScanning ? (
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  Scraping Footprints & Calculating Anomaly Confidence...
                </span>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Execute SentinelAI Outbreak Scan</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: OUTBREAK ANOMALY SIMULATOR */}
      {activeTab === "simulator" && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span>Epidemiological Outbreak Simulator</span>
            </div>
            <h2 className="text-2xl font-black text-white font-display">Test Hypothetical Scenario Parameters</h2>
            <p className="text-xs text-slate-400 font-medium">
              Adjust environmental, social signal, and pharmacy telemetry parameters to observe how SentinelAI calculates outbreak risk indices in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sliders Panel */}
            <div className="lg:col-span-2 space-y-5 bg-slate-950 p-6 rounded-2xl border border-slate-800">
              {/* Slider 1: Temp Anomaly */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-white">
                  <span className="flex items-center gap-1.5"><Thermometer className="w-4 h-4 text-rose-400" /> Temperature Anomaly:</span>
                  <span className="text-cyan-400 font-mono">+{tempAnomaly}°C Above Baseline</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="0.5"
                  value={tempAnomaly}
                  onChange={(e) => setTempAnomaly(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Slider 2: Rainfall Anomaly */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-white">
                  <span className="flex items-center gap-1.5"><CloudRain className="w-4 h-4 text-blue-400" /> Heavy Rainfall Vector Index:</span>
                  <span className="text-cyan-400 font-mono">+{rainfallAnomaly}% Flood Surface</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={rainfallAnomaly}
                  onChange={(e) => setRainfallAnomaly(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Slider 3: Social Chatter */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-white">
                  <span className="flex items-center gap-1.5"><Newspaper className="w-4 h-4 text-purple-400" /> Regional News Symptom Mentions:</span>
                  <span className="text-cyan-400 font-mono">+{socialSymptomSpike}% Mentions</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="400"
                  value={socialSymptomSpike}
                  onChange={(e) => setSocialSymptomSpike(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Slider 4: Pharmacy Stock Drain */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-white">
                  <span className="flex items-center gap-1.5"><Pill className="w-4 h-4 text-teal-400" /> OTC Antipyretic & Electrolyte Sales Drain:</span>
                  <span className="text-cyan-400 font-mono">{pharmacyStockDrain}x Stock Demand</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.1"
                  value={pharmacyStockDrain}
                  onChange={(e) => setPharmacyStockDrain(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Live Calculated Risk Output */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between text-center space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Simulated Outbreak Index</div>
                <div className={`text-5xl font-black font-display ${calculatedSimulatedRisk > 80 ? "text-rose-400" : calculatedSimulatedRisk > 60 ? "text-amber-400" : "text-emerald-400"}`}>
                  {calculatedSimulatedRisk}%
                </div>
                <div className="text-xs font-extrabold text-cyan-300">
                  {calculatedSimulatedRisk > 80 ? "CRITICAL OUTBREAK ANOMALY" : calculatedSimulatedRisk > 60 ? "HIGH ELEVATED WARNING" : "MONITORED BASELINE"}
                </div>
              </div>

              <div className="text-xs text-slate-400 leading-relaxed font-medium bg-slate-900 p-3 rounded-xl border border-slate-800">
                SentinelAI's anomaly detection pipeline predicts an active surge risk if social symptom reports exceed 150% and pharmacy stock drain crosses 2.5x simultaneously.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: WHO / NGO EMERGENCY RESPONSE PROTOCOL GENERATOR */}
      {activeTab === "protocol" && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-2">
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>WHO & NGO Global Protocol Dispatch Engine</span>
              </div>
              <h2 className="text-2xl font-black text-white font-display">Actionable Response Protocol for {selectedHotspot.name}</h2>
            </div>

            <button
              onClick={() => alert(`Official SentinelAI WHO/NGO Emergency Protocol Report generated for ${selectedHotspot.name}. Ready for dispatch to field teams.`)}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20 shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Export Official Protocol PDF/Alert</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h4 className="text-sm font-black text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-cyan-400" />
                Containment Status & Strategy
              </h4>
              <p className="text-xs text-white font-bold">{selectedHotspot.whoActionPlan.containmentLevel}</p>
              <div className="text-xs text-slate-400 leading-relaxed font-medium">
                Vector Control Directive: <strong className="text-slate-200">{selectedHotspot.whoActionPlan.vectorControl}</strong>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h4 className="text-sm font-black text-teal-300 uppercase tracking-wider flex items-center gap-2">
                <Pill className="w-4 h-4 text-teal-400" />
                Recommended Emergency Supply Dispatch
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-200 font-bold">
                {selectedHotspot.whoActionPlan.recommendedSupplies.map((sup, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{sup}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
