import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Printer, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  ChevronRight, 
  Bookmark,
  Share2,
  BookOpen,
  ArrowLeft
} from 'lucide-react';
import { PRD_SECTIONS, PRDSection } from '../data/prdContent';

interface PRDViewerProps {
  onBack?: () => void;
}

export const PRDViewer: React.FC<PRDViewerProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeSectionId, setActiveSectionId] = useState<string>(PRD_SECTIONS[0].id);

  const categories = [
    'ALL',
    'Core Vision & Context',
    'User & Scope',
    'Product Modules',
    'Architecture & Engineering',
    'Roadmap & Governance',
  ];

  const filteredSections = PRD_SECTIONS.filter((sec) => {
    const matchesSearch =
      sec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sec.contentMarkdown.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sec.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || sec.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeSection = PRD_SECTIONS.find((s) => s.id === activeSectionId) || PRD_SECTIONS[0];

  const handleDownloadFullPRD = () => {
    const fullMarkdown = PRD_SECTIONS.map(
      (s) => `## Section ${s.number}: ${s.title}\n\n*Category: ${s.category}*\n\n${s.contentMarkdown}\n\n---\n`
    ).join('\n');

    const header = `# PRODUCT REQUIREMENTS DOCUMENT — REVORA
**AI-Powered Smart Hotel Revenue Optimization**
*Version: 1.0.0 Production Release*

==================================================

`;

    const blob = new Blob([header + fullMarkdown], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `REVORA_Full_Product_Requirements_Document_v1.0.0.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-[#8B7CFF]/20 border border-[#8B7CFF]/40 text-[#8B7CFF]">
                  <FileText className="w-5 h-5" />
                </span>
                Product Requirements Document (PRD)
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#32D7FF]/15 text-[#32D7FF] text-xs font-semibold border border-[#32D7FF]/30">
                41 Industry Sections
              </span>
            </div>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Official B2B SaaS Specification for <strong className="text-white">REVORA: AI-Powered Smart Hotel Revenue Optimization</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadFullPRD}
            className="btn-ghost px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer border-[#8B7CFF]/40 text-[#8B7CFF]"
          >
            <Download className="w-4 h-4" />
            <span>Export Markdown (.md)</span>
          </button>
          <button
            onClick={handlePrint}
            className="btn-primary px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(50,215,255,0.4)] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print PRD</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#869398] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search PRD requirements (e.g. AUTH-001, MPI, ADR, Gemini, Nashik)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-xs text-white focus:outline-none focus:border-[#32D7FF] transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#8B7CFF] text-[#070A12] font-bold shadow-[0_0_10px_rgba(139,124,255,0.4)]'
                  : 'bg-[#181b24] text-[#bbc9ce] hover:text-white border border-[#3c494d]/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Split: Section Directory & Active Reading Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Section Navigation (4 cols) */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-4 max-h-[700px] overflow-y-auto space-y-1.5">
          <div className="text-xs uppercase font-mono font-bold text-[#869398] px-2 py-1 mb-2">
            Section Index ({filteredSections.length} of 41)
          </div>
          {filteredSections.map((sec) => {
            const isActive = sec.id === activeSectionId;

            return (
              <button
                key={sec.id}
                onClick={() => setActiveSectionId(sec.id)}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-start justify-between gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#8B7CFF]/20 border border-[#8B7CFF]/50 text-white shadow-lg'
                    : 'text-[#bbc9ce] hover:bg-[#181b24]/60 hover:text-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-black/40 text-[#8B7CFF]">
                      § {sec.number}
                    </span>
                    <span className="text-xs font-bold truncate text-white">
                      {sec.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#869398] truncate mt-1">
                    {sec.summary}
                  </p>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 mt-1 ${isActive ? 'text-[#8B7CFF]' : 'text-[#869398]'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Section Content Reader (8 cols) */}
        <div className="lg:col-span-8 glass-panel rounded-2xl p-6 md:p-8 space-y-6">
          <div className="border-b border-[#3c494d]/30 pb-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8B7CFF] font-bold">
                § Section {activeSection.number} • {activeSection.category}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#61fbd8]/10 text-[#61fbd8] border border-[#61fbd8]/30 font-semibold">
                Status: Production Verified
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 tracking-tight">
              {activeSection.title}
            </h2>
            <p className="text-xs text-[#bbc9ce] mt-1 italic">
              {activeSection.summary}
            </p>
          </div>

          {/* Render Markdown Content */}
          <div className="text-xs md:text-sm text-[#e0e2ee] leading-relaxed space-y-4 prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap font-sans">
              {activeSection.contentMarkdown}
            </div>
          </div>

          {/* Section Navigation Footer */}
          <div className="pt-6 border-t border-[#3c494d]/30 flex justify-between items-center text-xs">
            <button
              onClick={() => {
                const prevIdx = PRD_SECTIONS.findIndex((s) => s.id === activeSectionId) - 1;
                if (prevIdx >= 0) setActiveSectionId(PRD_SECTIONS[prevIdx].id);
              }}
              disabled={activeSection.number === 1}
              className="btn-ghost px-3 py-1.5 rounded-lg disabled:opacity-30 cursor-pointer"
            >
              ← Previous Section
            </button>
            <span className="text-[11px] font-mono text-[#869398]">
              {activeSection.number} of {PRD_SECTIONS.length}
            </span>
            <button
              onClick={() => {
                const nextIdx = PRD_SECTIONS.findIndex((s) => s.id === activeSectionId) + 1;
                if (nextIdx < PRD_SECTIONS.length) setActiveSectionId(PRD_SECTIONS[nextIdx].id);
              }}
              disabled={activeSection.number === PRD_SECTIONS.length}
              className="btn-primary px-3 py-1.5 rounded-lg disabled:opacity-30 cursor-pointer"
            >
              Next Section →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
