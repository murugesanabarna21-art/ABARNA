
import React from 'react';
import { LanguageCode, translations } from '../translations';

interface LayoutProps {
  children: React.ReactNode;
  currentLang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentLang, onLangChange }) => {
  const t = translations[currentLang];

  return (
    <div className="min-h-screen bg-[#f8faf8] text-slate-900 pb-12">
      <header className="bg-emerald-700 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-2xl text-emerald-700 shadow-sm transform hover:rotate-12 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C10.5 14.5 12 15 15 15"/><path d="M12 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight leading-none">{t.title}</h1>
              <p className="text-[10px] md:text-xs opacity-80 font-medium uppercase tracking-widest mt-1">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-emerald-800/50 p-1 rounded-xl border border-white/10">
            <span className="text-xl ml-2">🌍</span>
            <select 
              value={currentLang}
              onChange={(e) => onLangChange(e.target.value as LanguageCode)}
              className="bg-transparent text-white text-sm font-bold focus:outline-none cursor-pointer pr-2"
            >
              <option value="en" className="text-slate-900">English</option>
              <option value="ta" className="text-slate-900">தமிழ் (Tamil)</option>
              <option value="hi" className="text-slate-900">हिन्दी (Hindi)</option>
              <option value="te" className="text-slate-900">తెలుగు (Telugu)</option>
              <option value="kn" className="text-slate-900">ಕನ್ನಡ (Kannada)</option>
              <option value="ml" className="text-slate-900">മലയാളം (Malayalam)</option>
            </select>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-4 md:p-6 pb-24">
        {children}
      </main>
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t p-3 text-center text-[10px] md:text-xs text-slate-500 z-40 font-medium">
        {t.title} v2.0 • Proactive Disease Detection • Global Language Engine
      </footer>
    </div>
  );
};
