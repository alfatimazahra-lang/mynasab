import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { KinshipPage } from './pages/KinshipPage';
import { QuranPage } from './pages/QuranPage';
import { ToolkitPage } from './pages/ToolkitPage';
import { MatrimonyPage } from './pages/MatrimonyPage';
import { KhumsPage } from './pages/KhumsPage';
import { SubmitShajraPage } from './pages/SubmitShajraPage';
import { ShiaHubPage } from './pages/ShiaHubPage';
import { FloatingGlassDock } from './components/FloatingGlassDock';
import { CertificateModal } from './components/CertificateModal';
import { useAuth } from './lib/auth';

export function App() {
  const [uiLang, setUiLang] = useState<'en' | 'ur' | 'hi'>('ur');
  const [activeTab, setActiveTab] = useState(0);
  const [showCertModal, setShowCertModal] = useState(false);
  const [certPerson, setCertPerson] = useState<any>(null);

  const handleTabChange = (index: number) => {
    setActiveTab(index);
  };

  const handleCertVerify = (certCode: string) => {
    // This would fetch the certificate data from Supabase
    // For now, we'll just show the modal
    setShowCertModal(true);
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-[#0B3B60] text-white border-b-2 border-[#C89B3C] shadow">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-arabic text-xl text-[#F7E39C]">سادات</span>
              <span className="font-bold tracking-wide text-sm sm:text-base">SADAT LINEAGE</span>
            </Link>

            <nav className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium">
              <Link to="/" className="hover:text-[#F7E39C]">Shajra</Link>
              <Link to="/kinship" className="hover:text-[#F7E39C]">Rishta Khojak</Link>
              <Link to="/quran" className="hover:text-[#F7E39C]">Al-Quran</Link>
              <Link to="/toolkit" className="hover:text-[#F7E39C]">Duas & Ziyarat</Link>
              <Link to="/matrimony" className="hover:text-[#F7E39C]">Matrimony</Link>
              <Link to="/khums" className="hover:text-[#F7E39C]">Khums</Link>
            </nav>

            <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1">
              {(['ur', 'hi', 'en'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setUiLang(l)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold ${
                    uiLang === l ? 'bg-[#C89B3C] text-[#0B3B60]' : 'text-white'
                  }`}
                >
                  {l === 'ur' ? 'اردو' : l === 'hi' ? 'हिन्दी' : 'EN'}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage uiLang={uiLang} />} />
            <Route path="/kinship" element={<KinshipPage />} />
            <Route path="/quran" element={<QuranPage />} />
            <Route path="/toolkit" element={<ToolkitPage />} />
            <Route path="/matrimony" element={<MatrimonyPage uiLang={uiLang} />} />
            <Route path="/khums" element={<KhumsPage uiLang={uiLang} />} />
            <Route path="/submit" element={<SubmitShajraPage />} />
            <Route path="/hub" element={<ShiaHubPage />} />
            <Route path="/verify/:certCode" element={<CertificateModalWrapper />} />
          </Routes>
        </main>

        <footer className="bg-[#0B3B60] text-slate-300 text-xs py-6 px-4 border-t border-[#C89B3C]/50 text-center">
          Sadat Lineage Archive • Canonical Public-Domain Genealogy & Shia Toolkit (India & Pakistan)
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;