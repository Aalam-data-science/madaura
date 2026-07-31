import React, { useState } from "react";
import { VaultDocument } from "../types";
import { FolderHeart, Search, Plus, Filter, FileText, Pill, ShieldCheck, Download, Trash2, Eye, Calendar, Sparkles, Tag } from "lucide-react";

interface HealthVaultViewProps {
  documents: VaultDocument[];
  onAddDocument: (doc: VaultDocument) => void;
  onDeleteDocument: (id: string) => void;
}

export const HealthVaultView: React.FC<HealthVaultViewProps> = ({
  documents,
  onAddDocument,
  onDeleteDocument,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoc, setSelectedDoc] = useState<VaultDocument | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Document Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<VaultDocument["category"]>("consultation");
  const [newDoctor, setNewDoctor] = useState("");
  const [newHospital, setNewHospital] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newTags, setNewTags] = useState("");

  const categories = [
    { id: "all", label: "All Records" },
    { id: "consultation", label: "Consultation Slips" },
    { id: "prescription", label: "Prescriptions" },
    { id: "lab_report", label: "Lab Reports" },
    { id: "test", label: "X-Ray & Tests" },
    { id: "vaccination", label: "Vaccinations" },
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory = activeCategory === "all" || doc.category === activeCategory;
    const matchesSearch =
      !searchTerm ||
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCreateDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const doc: VaultDocument = {
      id: `vdoc_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      doctorName: newDoctor || "Attending Physician",
      hospitalName: newHospital || "Medical Center",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      tags: newTags ? newTags.split(",").map((t) => t.trim()) : ["Health Record"],
      fileType: "pdf",
      summary: newSummary || "Encrypted medical record stored in MedOura Digital Health Vault.",
      isImportant: true,
    };

    onAddDocument(doc);
    setShowAddModal(false);

    // Reset Form
    setNewTitle("");
    setNewDoctor("");
    setNewHospital("");
    setNewSummary("");
    setNewTags("");
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/30 mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            256-Bit Encrypted Health Vault
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Digital Medical Records Vault
          </h1>
          <p className="text-sm text-slate-300 mt-1 leading-relaxed max-w-xl">
            Auto-categorizes your consultation slips, prescriptions, lab reports, and vaccination records for instant retrieval and doctor sharing.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-3 rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2 text-sm shrink-0 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          Upload New Document
        </button>
      </div>

      {/* Search & Category Filter Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by doctor, tag, title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {doc.category.replace("_", " ")}
                </span>

                <button
                  onClick={() => onDeleteDocument(doc.id)}
                  className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                  title="Delete record"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-1">
                {doc.title}
              </h3>

              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                {doc.doctorName} • {doc.hospitalName}
              </p>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-2 font-medium">
                <Calendar className="w-3 h-3" />
                <span>{doc.date}</span>
              </div>

              <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                {doc.summary}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-3">
                {doc.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedDoc(doc)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 w-full justify-center"
              >
                <Eye className="w-3.5 h-3.5" />
                View & Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Document View Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-5 border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 font-bold p-1 text-base"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                  {selectedDoc.category.replace("_", " ")}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{selectedDoc.title}</h3>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl">
                <div>
                  <span className="text-slate-400 font-semibold block text-[10px]">Doctor / Provider</span>
                  <span className="font-bold text-slate-900">{selectedDoc.doctorName}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block text-[10px]">Date</span>
                  <span className="font-bold text-slate-900">{selectedDoc.date}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">Clinical Summary</h4>
                <p className="bg-slate-50 p-3 rounded-xl leading-relaxed text-slate-700">
                  {selectedDoc.summary}
                </p>
              </div>

              {selectedDoc.decodedMedications && selectedDoc.decodedMedications.length > 0 && (
                <div>
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                    <Pill className="w-4 h-4 text-blue-600" />
                    Decoded Medications
                  </h4>
                  <div className="space-y-2">
                    {selectedDoc.decodedMedications.map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-blue-50/60 border border-blue-100">
                        <div className="font-bold text-slate-900">{m.name} ({m.dosage})</div>
                        <div className="text-[11px] text-slate-600">
                          {m.frequency} • {m.duration} • {m.instructions}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedDoc(null)}
                className="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Document Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 font-bold p-1 text-base"
            >
              ✕
            </button>

            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FolderHeart className="w-5 h-5 text-blue-600" />
              Add Record to Digital Vault
            </h3>

            <form onSubmit={handleCreateDocument} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Document Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Thyroid Panel Test Report"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white"
                  >
                    <option value="consultation">Consultation Slip</option>
                    <option value="prescription">Prescription</option>
                    <option value="lab_report">Lab Report</option>
                    <option value="test">X-Ray / Test</option>
                    <option value="vaccination">Vaccination</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Doctor / Hospital
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Ananya Roy"
                    value={newDoctor}
                    onChange={(e) => setNewDoctor(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Summary / Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Key findings or medication notes..."
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Thyroid, Blood Test, Annual Checkup"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
