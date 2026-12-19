import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { MushafFrame } from '../components/MushafFrame';

interface Chapter {
  surah: number;
  name_ar: string;
  name_en: string;
  verses_count: number;
  revelation_type?: string;
}

interface Verse {
  id: number;
  surah: number;
  ayah: number;
  arabic: string;
  translation_en?: string;
  translation_ur?: string;
  translation_hi?: string;
}

export function QuranPage() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [surah, setSurah] = useState(1);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [lang, setLang] = useState<'ur' | 'hi' | 'en'>('ur');
  const [fontSize, setFontSize] = useState(28);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('quran_chapters')
      .select('surah, name_ar, name_en, verses_count, revelation_type')
      .order('surah', { ascending: true })
      .then(({ data }) => {
        setChapters((data as Chapter[]) || []);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    supabase
      .from('quran_verses')
      .select('id, surah, ayah, arabic, translation_en, translation_ur, translation_hi')
      .eq('surah', surah)
      .order('ayah', { ascending: true })
      .then(({ data }) => {
        setVerses((data as Verse[]) || []);
        setLoading(false);
      });
  }, [surah]);

  const currentChapter = chapters.find((c) => c.surah === surah);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#C89B3C]/50 shadow-sm mb-4">
        <select
          value={surah}
          onChange={(e) => setSurah(Number(e.target.value))}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold bg-white"
        >
          {chapters.length > 0 ? (
            chapters.map((c) => (
              <option key={c.surah} value={c.surah}>
                {c.surah}. {c.name_en} ({c.name_ar})
              </option>
            ))
          ) : (
            <option value={1}>1. Al-Fatihah</option>
          )}
        </select>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setFontSize((s) => Math.max(20, s - 2))} className="px-2.5 py-1 text-xs rounded border">
            A-
          </button>
          <button type="button" onClick={() => setFontSize((s) => Math.min(44, s + 2))} className="px-2.5 py-1 text-xs rounded border">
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

      {loading ? (
        <p className="text-center text-sm text-slate-500 py-10">Loading Sacred Mushaf...</p>
      ) : (
        <MushafFrame
          titleAr={currentChapter?.name_ar || 'سُورَةُ الْفَاتِحَةِ'}
          subtitle={`${surah}. ${currentChapter?.name_en || 'Al-Fatihah'}`}
          pageNumber={surah}
          footerLeft={
            <div>
              <span className="inline-block bg-[#0F5C7E] text-white text-xs font-bold px-3 py-1 rounded-md mb-2">
                {surah}. {currentChapter?.name_en || 'Surah'}
              </span>
              <p className="text-xs text-slate-600">
                Ayat: {currentChapter?.verses_count || verses.length} | {currentChapter?.revelation_type || 'Makkiyyah'}
              </p>
            </div>
          }
          footerRight={
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {verses.map((v) => {
                const text =
                  lang === 'ur'
                    ? v.translation_ur || v.translation_en
                    : lang === 'hi'
                    ? v.translation_hi || v.translation_en
                    : v.translation_en;
                return (
                  <p
                    key={v.id}
                    dir={lang === 'ur' ? 'rtl' : 'ltr'}
                    className={`text-sm leading-relaxed ${lang === 'ur' ? 'font-urdu text-right' : lang === 'hi' ? 'font-hindi' : ''}`}
                  >
                    <strong className="text-[#0F5C7E]">{v.ayah}.</strong> {text}
                  </p>
                );
              })}
            </div>
          }
        >
          <div dir="rtl" className="text-center leading-loose">
            {verses.map((v) => (
              <span
                key={v.id}
                className="font-arabic text-slate-900 mx-1"
                style={{ fontSize: `${fontSize}px` }}
              >
                {v.arabic}{' '}
                <span className="inline-flex items-center justify-center text-sm text-[#0F5C7E] font-bold mx-1">
                  ﴿{v.ayah}﴾
                </span>
              </span>
            ))}
          </div>
        </MushafFrame>
      )}
    </div>
  );
}
