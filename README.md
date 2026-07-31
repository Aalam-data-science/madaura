# 🛡️ MedOura & Project SentinelAI
### **AI-Driven Global Healthcare Ecosystem & Outbreak Early-Warning System**

![MedOura Banner](https://img.shields.io/badge/MedOura-Healthcare%20Ecosystem-cyan?style=for-the-badge&logo=heart)
![SentinelAI](https://img.shields.io/badge/Project-SentinelAI-rose?style=for-the-badge&logo=radar)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-3.6%20Flash-4285F4?style=for-the-badge&logo=google)

---

## 🌟 Executive Overview

**MedOura** is an end-to-end, AI-powered healthcare ecosystem engineered to bridge patient triage, prescription understanding, verified doctor appointments, and emergency response. 

Embedded at its core is **Project SentinelAI** — a revolutionary **Global Disease Outbreak Early-Warning Intelligence Layer**. Instead of waiting weeks for official hospital reports and delayed government data, **SentinelAI** analyzes millions of digital footprints in real-time (regional news NLP, pharmacy OTC purchase surges, search query anomalies, and satellite vector climate logs) to predict disease outbreaks **8+ days before** hospital confirmation.

---

## 🔥 Key Features

### 📡 1. Project SentinelAI (Outbreak Mission Control)
- **Live Interactive Radar Heatmap**: Visual world map tracking high-risk outbreak clusters (e.g., Dengue Type-3, Mpox Clade I, Vibrio Cholerae, Avian Flu H5N1).
- **Explainable AI (XAI) "The Why"**: Transparent breakdowns detailing exactly why an alert was triggered, backed by digital evidence weights and confidence percentages.
- **Multilingual Digital Footprint Scraper**: Real-time Gemini-powered NLP engine scraping news feeds, OTC pharmacy stock drain, and vector climate data.
- **Epidemiological Anomaly Simulator**: Interactive scenario tester for temperature anomalies, rainfall, social symptom spikes, and pharmacy stock drains.
- **WHO / NGO Response Protocol Engine**: Automatic generation of containment levels, medical supply checklists, vector control directives, and public safety advisories.

### 🩺 2. Smart AI Triage & Voice Diagnostics
- Interactive voice & text symptom analyzer powered by Gemini AI.
- Calculates clinical severity scores, triage levels (Immediate Emergency vs. Primary Care), and recommended immediate home remedies or specialist referrals.

### 📜 3. AI Prescription Decoder (OCR & Audio Guide)
- Instant scanner and digitizer for handwritten or printed prescriptions.
- Extracts drug names, dosages, timing schedules, potential interactions, and dietary warnings.
- Multi-currency consultation & medicine cost estimates (USD, INR, EUR, GBP, AED, JPY).

### 👨‍⚕️ 4. Verified Doctors with "Blue Tick" Proof
- Medical Council Registration verification flow with verified credentials.
- Practice location manager with interactive geolocation, clinic hours, and fee structures.
- Direct appointment scheduling modal.

### 🚨 5. One-Touch Emergency SOS Dispatch
- Instant GPS location broadcasting to nearby emergency contacts & hospital dispatchers.
- Nearby hospital locator with live distance, emergency phone contacts, and ambulance simulation.

### 📁 6. Encrypted Digital Health Vault & Leaderboard
- Secure health passport storing blood group, allergies, chronic conditions, and medical reports.
- Monthly Doctor Ranks & Community Leaderboard celebrating top-rated medical practitioners.

---

## 🛠️ Architecture & Tech Stack

```
   ┌─────────────────────────────────────────────────────────────┐
   │                    MedOura React SPA                        │
   │    (Tailwind CSS v4 • Lucide Icons • Responsive Layout)     │
   └───────────────┬─────────────────────────────┬───────────────┘
                   │                             │
                   ▼                             ▼
   ┌──────────────────────────────┐  ┌───────────────────────────┐
   │    Express 5 Server API      │  │    Project SentinelAI     │
   │  (/api/triage, /api/decode)  │  │   (/api/sentinel/scan)    │
   └───────────────┬──────────────┘  └─────────────┬─────────────┘
                   │                               │
                   └───────────────┬───────────────┘
                                   │
                                   ▼
                   ┌───────────────────────────────┐
                   │    Google Gemini 3.6 Flash    │
                   │   Structured Output & XAI     │
                   └───────────────────────────────┘
```

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18, TypeScript, Vite |
| **Styling & UI** | Tailwind CSS v4, Lucide React Icons |
| **Backend API** | Node.js, Express 5, `tsx` |
| **AI / NLP Engine** | `@google/genai` (Gemini 3.6 Flash) |
| **Build Tooling** | Vite, `esbuild` CommonJS bundle |

---

## 🚀 Quick Start & Installation

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/medoura-sentinel-ai.git
cd medoura-sentinel-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the project root:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
PORT=3000
NODE_ENV=development
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 5. Production Build
```bash
npm run build
npm start
```

---

## 📁 Project Directory Structure

```
├── server.ts                       # Express Backend API & Gemini AI integrations
├── src/
│   ├── App.tsx                     # Main Application Controller & View Router
│   ├── main.tsx                    # React Entry Point & Polyfills
│   ├── index.css                   # Tailwind CSS Global Entry
│   ├── types.ts                    # Global TypeScript Data Models
│   ├── components/
│   │   ├── SentinelAIView.tsx      # Project SentinelAI Mission Control & Map
│   │   ├── SmartTriageView.tsx     # Voice & Text AI Symptom Triage
│   │   ├── PrescriptionDecoderView.tsx # Rx Decoder & OCR Engine
│   │   ├── PatientDashboard.tsx    # Patient Overview & Quick Actions
│   │   ├── DoctorDashboard.tsx     # Doctor Console & Verification
│   │   ├── InteractiveMap.tsx      # Doctor & Clinic Map Explorer
│   │   ├── HealthVaultView.tsx     # Encrypted Health Passport
│   │   ├── SOSDispatchModal.tsx    # Emergency SOS & Hospital Finder
│   │   ├── DoctorVerificationModal.tsx # Blue Tick Verification Flow
│   │   ├── LeaderboardView.tsx     # Monthly Ranks & Doctor Ratings
│   │   ├── Navbar.tsx              # Top Navigation Header
│   │   └── Sidebar.tsx             # Collapsible Navigation Drawer
│   └── utils/
│       └── formatters.ts           # Multi-currency Fee Formatting
├── package.json
└── metadata.json
```

---

## 🌍 The SentinelAI Pitch

> **The Problem:** When a disease outbreak occurs, official hospital registries and government reporting take weeks to compile and publish. By then, the pathogen has spread exponentially.
>
> **The SentinelAI Solution:** SentinelAI acts as a proactive AI intelligence layer. By analyzing multilingual news feeds, OTC pharmacy stock drains, and satellite vector climate parameters in real-time, SentinelAI flags outbreaks **days before clinical confirmation**, empowering WHO, NGOs, and local health authorities to deploy targeted containment protocols instantly.

---

## 🤝 Contributing & License

Contributions are welcome! Please open an issue or submit a pull request for improvements or additional AI modules.

Distributed under the **MIT License**. See `LICENSE` for details.

*Built with ❤️ for global healthcare innovation.*
