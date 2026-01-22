
import React from 'react';
import { AnalysisResult } from '../types';
import { translations, LanguageCode } from '../translations';

interface ResultCardProps {
  result: AnalysisResult;
  currentLang: LanguageCode;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, currentLang }) => {
  const t = translations[currentLang];

  const getSeverityStyle = (level: string) => {
    const l = level.toLowerCase();
    if (l.includes('high')) return {
      bg: 'bg-red-500',
      text: 'text-red-700',
      light: 'bg-red-50',
      border: 'border-red-100',
      icon: '🔴'
    };
    if (l.includes('medium')) return {
      bg: 'bg-orange-500',
      text: 'text-orange-700',
      light: 'bg-orange-50',
      border: 'border-orange-100',
      icon: '🟠'
    };
    return {
      bg: 'bg-emerald-500',
      text: 'text-emerald-700',
      light: 'bg-emerald-50',
      border: 'border-emerald-100',
      icon: '🟢'
    };
  };

  const severity = getSeverityStyle(result.severity_level);

  return (
    <div className="space-y-6 mt-8 animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both">
      <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 border border-emerald-100 overflow-hidden transition-all hover:shadow-emerald-900/20">
        {/* Header Section - HIGH VISIBILITY */}
        <div className={`p-8 text-white relative overflow-hidden ${severity.bg}`}>
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
             <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>
          </div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-white/80 text-xs font-black uppercase tracking-widest mb-2">{t.detectedCrop}</p>
                <h2 className="text-4xl md:text-5xl font-black mb-1 drop-shadow-sm">{result.crop_name}</h2>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30 text-lg font-bold">
                  {result.disease_name}
                </div>
              </div>
              <div className="bg-white p-1 rounded-3xl shadow-xl flex items-center">
                 <div className={`px-6 py-3 rounded-2xl text-white font-black text-xl flex items-center gap-2 ${severity.bg}`}>
                   <span className="text-2xl">{severity.icon}</span>
                   {result.severity_level.toUpperCase()} {t.severityRisk}
                 </div>
              </div>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-3">
               <div className="bg-black/10 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10">
                 <span className="text-xl">📊</span>
                 <span className="font-bold text-sm">{t.damage}: {result.risk_percentage}</span>
               </div>
               <div className="bg-black/10 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10">
                 <span className="text-xl">🗣️</span>
                 <span className="font-bold text-sm">{result.language}</span>
               </div>
            </div>
          </div>
        </div>

        {/* Detailed Insights Section */}
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
              <h3 className="text-emerald-900 font-black text-lg mb-3 flex items-center gap-3">
                <span className="bg-emerald-100 p-2 rounded-xl text-xl">🔍</span> 
                {t.whatHappening}
              </h3>
              <p className="text-slate-700 text-base leading-relaxed font-medium">{result.cause}</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100 shadow-sm transition-transform hover:-translate-y-1">
              <h3 className="text-blue-900 font-black text-lg mb-3 flex items-center gap-3">
                <span className="bg-blue-100 p-2 rounded-xl text-xl">⛈️</span> 
                {t.weatherImpact}
              </h3>
              <p className="text-slate-700 text-base leading-relaxed font-medium">{result.weather_factor}</p>
            </div>
          </div>

          {/* TREATMENT SECTIONS - HIGH VISIBILITY */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-emerald-900 flex items-center gap-3 px-2">
              <span className="w-10 h-1 h-full bg-emerald-500 rounded-full"></span>
              {t.stepsTitle}
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              {/* Step 1: Natural */}
              <div className="group flex gap-4 p-6 bg-emerald-50/50 rounded-[2rem] border border-emerald-100 hover:bg-emerald-50 transition-colors">
                <div className="flex-shrink-0 w-16 h-16 bg-emerald-500 text-white rounded-3xl flex items-center justify-center text-3xl font-black shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                  🍃
                </div>
                <div>
                  <h4 className="font-black text-xl text-emerald-800">{t.naturalTitle}</h4>
                  <p className="text-slate-700 text-lg mt-2 leading-relaxed font-medium">{result.natural_treatment}</p>
                </div>
              </div>

              {/* Step 2: Fertilizer */}
              <div className="group flex gap-4 p-6 bg-amber-50/50 rounded-[2rem] border border-amber-100 hover:bg-amber-50 transition-colors">
                <div className="flex-shrink-0 w-16 h-16 bg-amber-500 text-white rounded-3xl flex items-center justify-center text-3xl font-black shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                  📦
                </div>
                <div>
                  <h4 className="font-black text-xl text-amber-800">{t.fertilizerTitle}</h4>
                  <p className="text-slate-700 text-lg mt-2 leading-relaxed font-medium">{result.fertilizer_solution}</p>
                </div>
              </div>

              {/* Step 3: Chemical (Conditional) */}
              {result.chemical_solution && result.severity_level.toLowerCase().includes('high') && (
                <div className="group flex gap-4 p-6 bg-red-50/50 rounded-[2rem] border border-red-100 hover:bg-red-50 transition-colors">
                  <div className="flex-shrink-0 w-16 h-16 bg-red-500 text-white rounded-3xl flex items-center justify-center text-3xl font-black shadow-lg shadow-red-500/30 group-hover:scale-110 transition-transform">
                    ⚠️
                  </div>
                  <div>
                    <h4 className="font-black text-xl text-red-800">{t.chemicalTitle}</h4>
                    <p className="text-slate-700 text-lg mt-2 leading-relaxed font-medium">{result.chemical_solution}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pb-12">
        <button 
          onClick={() => window.location.reload()}
          className="bg-emerald-700 text-white px-10 py-5 rounded-[2rem] font-black text-xl shadow-2xl shadow-emerald-900/30 hover:bg-emerald-800 hover:-translate-y-1 transition-all flex items-center gap-3 active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          {t.checkAnother}
        </button>
      </div>
    </div>
  );
};
