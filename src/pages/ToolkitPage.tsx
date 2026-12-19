import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { MushafFrame } from '../components/MushafFrame';

interface SacredItem {
  id: string;
  title_ar: string;
  title_en: string;
  title_ur?: string;
  category?: string;
  location?: string;
  arabic: string;
  transliteration?: string;
  translation_en?: string;
  translation_ur?: string;
  translation_hi?: string;
  reference?: string;
}

const SHRINES = ['All', 'Makkah', 'Madinah', 'Najaf', 'Kufa', 'Karbala', 'Kazmain', 'Samarrah', 'Mashhad', 'Qom', 'Damascus'];

export function ToolkitPage() {
  const [tab, setTab] = useState<'ziyarats' | 'duas'>('ziyarats');
  const [items, setItems] = useState<SacredItem[]>([]);
  const [selected, setSelected] = useState<SacredItem | null>(null);
  const [city, setCity] = useState('All');
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState<'ur' | 'hi' | 'en'>('ur');
  const [fontSize, setFontSize] = useState(26);
  const [tasbih, setTasbih] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setSelected(null);
    supabase
      .from(tab)
      .select('*')
      .order('title_en', { ascending: true })
      .then(({ data }) => {
        setItems((data as SacredItem[]) || []);
        setLoading(false);
      });
  }, [tab]);

  const filtered = items.filter((item) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      item.title_en?.toLowerCase().includes(q) ||
      item.title_ar?.includes(search) ||
      item.location?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q);
    const matchesCity =
      tab === 'duas' || city === 'All' || item.location?.toLowerCase().includes(city.toLowerCase());
    return matchesSearch && matchesCity;
  });

  if (selected) {
    const translation =
      lang === 'ur'
        ? selected.translation_ur || selected.translation_en
        : lang === 'hi'
        ? selected.translation_hi || selected.translation_en
        : selected.translation_en;

    return (
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#C89B3C]/50 mb-4">
          <button type="button" onClick={() => setSelected(null)} className="text-sm font-semibold text-[#0F5C7E] hover:underline">
            ← Back to Directory
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTasbih((c) => c + 1)}
              className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300"
            >
              Counter: {tasbih} / 100
            </button>
            <button type="button" onClick={() => setTasbih(0)} className="text-xs text-slate-500 underline">
              Reset
            </button>
            <button type="button" onClick={() => setFontSize((s) => Math.max(20, s - 2))} className="px-2 py-1 text-xs rounded border">
              A-
            </button>
            <button type="button" onClick={() => setFontSize((s) => Math.min(42, s + 2))} className="px-2 py-1 text-xs rounded border">
              A+
            </button>
            {(['ur', 'hi', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs rounded font-semibold ${
                  lang === l ? 'bg-[#0F5C7E] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {l === 'ur' ? 'اردو' : l === 'hi' ? 'हिन्दी' : 'EN'}
              </button>
            ))}
          </div>
        </div>

        <MushafFrame
          titleAr={selected.title_ar || selected.title_en}
          subtitle={selected.location || selected.category || selected.title_en}
          footerLeft={
            <div>
              <h3 className="font-bold text-slate-900">{selected.title_en}</h3>
              {selected.title_ur && <p dir="rtl" className="font-urdu text-sm text-[#0F5C7E]">{selected.title_ur}</p>}
              {selected.location && <p className="text-xs text-amber-800 mt-1">Shrine: {selected.location}</p>}
              <p className="text-xs text-slate-500 mt-2">Source: {selected.reference || 'Mafatih al-Jinan'}</p>
            </div>
          }
          footerRight={
            <p
              dir={lang === 'ur' ? 'rtl' : 'ltr'}
              className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                lang === 'ur' ? 'font-urdu text-right' : lang === 'hi' ? 'font-hindi' : ''
              }`}
            >
              {translation || 'Translation loaded from Mafatih al-Jinan archive.'}
            </p>
          }
        >
          <p
            dir="rtl"
            className="font-arabic text-center leading-loose text-slate-900 whitespace-pre-line"
            style={{ fontSize: `${fontSize}px` }}
          >
            {selected.arabic}
          </p>
          {selected.transliteration && (
            <p className="text-center text-sm italic text-slate-600 whitespace-pre-line border-t border-amber-200 pt-4">
              {selected.transliteration}
            </p>
          )}
        </MushafFrame>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0B3B60]">Duas & Holy Shrines Directory</h1>
          <p className="text-sm text-slate-600">Authentic Mafatih al-Jinan & Sahifa al-Sajjadiyya texts — 100% in-app</p>
        </div>
        <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setTab('ziyarats')}
            className={`px-4 py-2 rounded-lg text-xs font-bold ${
              tab === 'ziyarats' ? 'bg-[#0F5C7E] text-white' : 'text-slate-700'
            }`}
          >
            Holy Places & Ziyarat
          </button>
          <button
            type="button"
            onClick={() => setTab('duas')}
            className={`px-4 py-2 rounded-lg text-xs font-bold ${
              tab === 'duas' ? 'bg-[#0F5C7E] text-white' : 'text-slate-700'
            }`}
          >
            Duas & Munajat (69+)
          </button>
        </div>
      </div>

      {tab === 'ziyarats' && (
        <div className="flex flex-wrap gap-2 mb-4">
          {SHRINES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setCity(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                city === s ? 'bg-[#0F5C7E] text-white border-[#0F5C7E]' : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search Ziyarat Ashura, Dua Kumayl, Tawassul, Karbala, Najaf, Mashhad..."
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm mb-6"
      />

      {loading ? (
        <p className="text-sm text-slate-500">Loading canonical texts...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTasbih(0);
                setSelected(item);
              }}
              className="text-left rounded-2xl border border-[#C89B3C]/50 bg-white hover:border-[#0F5C7E] p-4 shadow-sm transition"
            >
              <p dir="rtl" className="font-arabic text-lg font-bold text-[#0F5C7E] mb-1">
                {item.title_ar}
              </p>
              <p className="font-bold text-sm text-slate-900">{item.title_en}</p>
              <p className="text-xs text-amber-800 mt-1">{item.location || item.category || 'Mafatih al-Jinan'}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
