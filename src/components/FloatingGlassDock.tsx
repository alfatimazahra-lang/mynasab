import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Users, Heart, Mosque, Home, Zap, Menu, X, Plus, Users as UsersIcon } from 'lucide-react';

interface FloatingGlassDockProps {
  activeTab: number;
  onTabChange: (index: number) => void;
  uiLang: 'en' | 'ur' | 'hi';
  setUiLang: (lang: 'en' | 'ur' | 'hi') => void;
}

const tabs = [
  { 
    id: 0, 
    label: { en: 'Lineage & Kinship', ur: 'نسب اور رشتہ', hi: 'वंशावली और रिश्ता' },
    icon: Users,
    path: '/'
  },
  { 
    id: 1, 
    label: { en: 'Al-Quran Mushaf', ur: 'القرآن مصحف', hi: 'अल-क़ुरआन मुसहफ़' },
    icon: BookOpen,
    path: '/quran'
  },
  { 
    id: 2, 
    label: { en: 'Sanctuary: Duas & Ziyarat', ur: 'دُعا اور زیارت', hi: 'दुआ और ज़ियारत' },
    icon: Mosque,
    path: '/toolkit'
  },
  { 
    id: 3, 
    label: { en: 'Community', ur: 'کمیونٹی', hi: 'समुदाय' },
    icon: Users,
    path: '/community',
    children: [
      { label: { en: 'Matrimony', ur: 'شادی', hi: 'विवाह' }, path: '/matrimony', icon: 'Heart' },
      { label: { en: 'Khums', ur: 'خمس', hi: 'ख़ुम्स' }, path: '/khums', icon: 'Zap' },
      { label: { en: 'Submit Shajra', ur: 'شجرہ جمع کروں', hi: 'शजरा जमा करें' }, path: '/submit', icon: 'Plus' },
      { label: { en: 'Shia Hub', ur: 'شِیعہ ہب', hi: 'शिया हब' }, path: '/hub', icon: 'Home' },
    ]
  }
];

const langLabels = {
  en: { code: 'en', label: 'EN', native: 'EN' },
  ur: { code: 'ur', label: 'UR', native: 'اردو' },
  hi: { code: 'hi', label: 'HI', native: 'हिन्दी' }
};

export function FloatingGlassDock({ activeTab, onTabChange, uiLang, setUiLang }: FloatingGlassDockProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showCommunityMenu, setShowCommunityMenu] = useState(false);
  
  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];
  const currentLang = langLabels[uiLang];
  
  const handleTabClick = (index: number) => {
    const tab = tabs[index];
    if (tab.children) {
      // For community tab, show dropdown
      setShowCommunityMenu(!showCommunityMenu);
    } else {
      onTabChange(index);
      setShowCommunityMenu(false);
    }
  }

  const handleCommunityItemClick = (path: string) => {
    window.location.href = path;
    setShowCommunityMenu(false);
  }

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4 pb-4">
      {/* Language Selector - Top Right of Dock */}
      <div className="absolute top-[-48px] right-0 flex items-center gap-2">
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-2 px-3 py-2 bg-white/80 backdrop-blur-xl rounded-full border border-slate-200/50 shadow-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all duration-200"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-500 to-amber-300 flex items-center justify-center text-white text-xs font-bold">
              {currentLang.label}
            </span>
            <span className="hidden sm:inline-block text-xs font-medium text-slate-600">{currentLang.native}</span>
          </button>
          
          {showLangMenu && (
            <div className="absolute right-0 top-full mt-2 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 z-10 animate-in fade-in-200">
              {(['en', 'ur', 'hi'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => { setUiLang(lang); setShowLangMenu(false); }}
                  className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    uiLang === lang 
                      ? 'bg-amber-50 text-amber-800' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-6 h-5 rounded-full bg-gradient-to-br from-amber-500 to-amber-300 flex items-center justify-center text-white text-[10px] font-bold">
                      {langLabels[lang].label}
                    </span>
                    <span>{langLabels[lang].native}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Dock */}
      <div className="relative w-full max-w-5xl mx-auto">
        {/* Main Tab Bar */}
        <div className="relative bg-white/80 backdrop-blur-2xl rounded-2xl border border-slate-200/60 shadow-2xl p-1.5 shadow-2xl shadow-slate-900/10">
          <div className="flex items-center justify-center gap-1 p-1">
            {tabs.slice(0, 3).map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`relative flex flex-col items-center gap-1.5 px-5 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-br from-amber-600 via-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30'
                    : 'text-slate-500 hover:text-amber-700 hover:bg-amber-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="text-xs font-semibold leading-tight">
                  {tab.label[uiLang as keyof typeof tabs[0].label]}
                </span>
              </button>
            ))}
            
            {/* Community Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setShowCommunityMenu(!showCommunityMenu)}
                className={`relative flex flex-col items-center gap-1.5 px-5 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 3
                    ? 'bg-gradient-to-br from-amber-600 via-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30'
                    : 'text-slate-500 hover:text-amber-700 hover:bg-amber-50'
                }`}
              >
                <Users className="w-5 h-5" />
                <span className="text-xs font-semibold leading-tight">
                  {tabs[3].label[uiLang as keyof typeof tabs[0].label]}
                </span>
                <span className="absolute -top-1 -right-1 w-3 h-3 text-amber-500">▼</span>
              </button>
              
              {/* Community Dropdown Menu */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 group">
                {tabs[3].children?.map((child, idx) => (
                  <button
                    key={child.path}
                    onClick={() => { window.location.href = child.path; }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-right text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                  >
                    {child.icon === 'Heart' && <Heart className="w-4 h-4" />}
                    {child.icon === 'Zap' && <Zap className="w-4 h-4" />}
                    {child.icon === 'Plus' && <Plus className="w-4 h-4" />}
                    {child.icon === 'Home' && <Home className="w-4 h-4" />}
                    <span className="font-medium text-slate-700">{child.label[uiLang as keyof typeof tabs[0].label]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Active Indicator */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-amber-500 to-amber-400 rounded-t-full shadow-lg shadow-amber-500/50"
            style={{ left: `${25 + activeTab * 78}%` }}
          />
        </div>
        
        {/* Language Selector - Bottom Center */}
        <div className="mt-3 flex items-center justify-center">
          <div className="flex items-center gap-1 bg-white/90 backdrop-blur-xl rounded-full border border-slate-200/50 shadow-lg p-1">
            {(['en', 'ur', 'hi'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setUiLang(lang)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  uiLang === lang 
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/30'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {langLabels[lang].native}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Community Dropdown Menu - Outside main dock */}
      {showCommunityMenu && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 animate-in fade-in-200">
          {tabs[3].children?.map((child, idx) => (
            <button
              key={child.path}
              onClick={() => { window.location.href = child.path; }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-right text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-colors"
            >
              {child.icon === 'Heart' && <Heart className="w-4 h-4" />}
              {child.icon === 'Zap' && <Zap className="w-4 h-4" />}
              {child.icon === 'Plus' && <Plus className="w-4 h-4" />}
              {child.icon === 'Home' && <Home className="w-4 h-4" />}
              <span className="font-medium text-slate-700">{child.label[uiLang as keyof typeof tabs[0].label]}</span>
            </button>
          ))}
        </div>
      )}
      
      {/* Language Selector - Top Right of Dock */}
      <div className="absolute top-[-48px] right-0 flex items-center gap-2">
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-2 px-3 py-2 bg-white/80 backdrop-blur-xl rounded-full border border-slate-200/50 shadow-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all duration-200"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-500 to-amber-300 flex items-center justify-center text-white text-xs font-bold">
              {currentLang.label}
            </span>
            <span className="hidden sm:inline-block text-xs font-medium text-slate-600">{currentLang.native}</span>
          </button>
          
          {showLangMenu && (
            <div className="absolute right-0 top-full mt-2 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 z-10 animate-in fade-in-200">
              {(['en', 'ur', 'hi'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => { setUiLang(lang); setShowLangMenu(false); }}
                  className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    uiLang === lang 
                      ? 'bg-amber-50 text-amber-800' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}>
                  <span className="flex items-center gap-2">
                    <span className="w-6 h-5 rounded-full bg-gradient-to-br from-amber-500 to-amber-300 flex items-center justify-center text-white text-[10px] font-bold">
                      {langLabels[lang].label}
                    </span>
                    <span>{langLabels[lang].native}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}