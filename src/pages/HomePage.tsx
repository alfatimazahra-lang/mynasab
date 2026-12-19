import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, GitBranch, BookOpen, Compass, ShieldCheck, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { AncestralCommandBar } from '../components/AncestralCommandBar';
import { ShiaPrayerBar } from '../components/ShiaPrayerBar';
import { CertificateModal } from '../components/CertificateModal';

interface Person {
  id: number;
  person_code: string;
  full_name: string;
  full_name_ur?: string;
  branch_name?: string;
  global_generation?: number;
  source_book?: string;
  source_page?: string;
}

const REGIONS = ['All', 'Barha', 'Amroha', 'Nanauta', 'Lucknow', 'Bilgram', 'Lahore', 'Karachi', 'Multan'];

export function HomePage({ uiLang }: { uiLang: 'en' | 'ur' | 'hi' }) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');
  const [people, setPeople] = useState<Person[]>([]);
  const [totalCount, setTotalCount] = useState<number>(5266);
  const [chain, setChain] = useState<Person[]>([]);
  const [selectedName, setSelectedName] = useState('');
  const [showCert, setShowCert] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase
      .from('public_people_view')
      .select('*', { count: 'exact', head: true })
      .then(({ count }) => {
        if (count) setTotalCount(count);
      });
    fetchPeople('', 'All');
  }, []);

  const fetchPeople = async (q: string, reg: string) => {
    setLoading(true);
    let req = supabase
      .from('public_person_full_view')
      .select('id, person_code, full_name, full_name_ur, branch_name, global_generation, source_book, source_page')
      .limit(12);

    if (q.trim()) {
      req = req.or(`full_name.ilike.%${q.trim()}%,person_code.ilike.%${q.trim()}%`);
    }
    if (reg !== 'All') {
      req = req.ilike('branch_name', `%${reg}%`);
    }

    const { data } = await req;
    setPeople((data as Person[]) || []);
    setLoading(false);
  };

  const traceLineageById = async (id: number, name: string) => {
    setLoading(true);
    setSelectedName(name);
    const { data } = await supabase.rpc('get_ancestry_chain', { target_person_id: id });
    setChain((data as Person[]) || []);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-br from-[#0B3B60] via-[#0F5C7E] to-[#0B3B60] text-white p-6 sm:p-10 border-2 border-[#C89B3C] shadow-xl mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#C89B3C]/20 text-[#F7E39C] border border-[#C89B3C]/50 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> {totalCount.toLocaleString()}+ Verified Canonical Records
          </span>
          <span className="font-arabic text-lg text-[#F7E39C]">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3">
          {uiLang === 'ur' ? (
            <span className="font-urdu block text-right">سادات لینیج — ۲۰۵۰ عالمی شجرہ نسب و شیعہ پورٹل</span>
          ) : uiLang === 'hi' ? (
            <span className="font-hindi">सादात लीनेज — 70+ पीढ़ियों का AI शजरा और इबादत पोर्टल</span>
          ) : (
            'Sadat Lineage 2050 — Canonical Shajra & AI Heritage Portal'
          )}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <Link to="/kinship" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-[#C89B3C]/40 rounded-2xl p-4 transition">
            <GitBranch className="w-6 h-6 text-[#F7E39C] shrink-0" />
            <div>
              <p className="font-bold text-sm">Rishta Khojak (Kinship)</p>
              <p className="text-xs text-slate-200">Find shared ancestor between 2 people</p>
            </div>
          </Link>
          <Link to="/quran" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-[#C89B3C]/40 rounded-2xl p-4 transition">
            <BookOpen className="w-6 h-6 text-[#F7E39C] shrink-0" />
            <div>
              <p className="font-bold text-sm">Al-Quran Mushaf (6,236)</p>
              <p className="text-xs text-slate-200">Arabic + Urdu + Hindi + English</p>
            </div>
          </Link>
          <Link to="/toolkit" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-[#C89B3C]/40 rounded-2xl p-4 transition">
            <Compass className="w-6 h-6 text-[#F7E39C] shrink-0" />
            <div>
              <p className="font-bold text-sm">Duas & Holy Shrines</p>
              <p className="text-xs text-slate-200">Karbala, Najaf, Mashhad, Qom & Duas</p>
            </div>
          </Link>
        </div>
      </div>

      <ShiaPrayerBar uiLang={uiLang} />

      <AncestralCommandBar uiLang={uiLang} onSelectPerson={traceLineageById} />

      <div className="bg-white rounded-2xl border border-[#C89B3C]/40 shadow-sm p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#0B3B60] mb-3">
          {uiLang === 'hi' ? 'सादात शजरा खोजें (भारत व पाकिस्तान)' : 'Search Verified Sadat Shajra (India & Pakistan)'}
        </h2>

        <div className="flex flex-wrap gap-2 mb-4">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRegion(r);
                fetchPeople(query, r);
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                region === r
                  ? 'bg-[#0F5C7E] text-white border-[#0F5C7E]'
                  : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-[#0F5C7E]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchPeople(query, region);
          }}
          className="flex gap-2 mb-6"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or code (e.g. Syed Ahmad, Barha, Amroha, SDL-...)"
            className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5C7E]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white px-5 py-2.5 text-sm font-medium"
          >
            <Search className="w-4 h-4" /> Search
          </button>
        </form>

        {chain.length > 0 && (
          <div className="mb-6 rounded-2xl bg-[#FFFDF7] border-2 border-[#C89B3C] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-bold text-sm sm:text-base text-[#0B3B60]">
                70-Generation Paternal Lineage: {selectedName} ({chain.length} Steps)
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowCert(true)}
                  className="inline-flex items-center gap-1.5 bg-[#C89B3C] text-[#0B3B60] px-3 py-1.5 rounded-lg text-xs font-bold"
                >
                  <Award className="w-3.5 h-3.5" /> Official QR Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setChain([])}
                  className="text-xs text-red-600 hover:underline px-2"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {chain.map((node, i) => (
                <div key={`${node.id}-${i}`} className="flex flex-wrap items-center justify-between gap-2 text-xs p-2.5 rounded-lg bg-white border border-amber-200">
                  <span>
                    <strong className="text-[#0F5C7E]">#{i + 1}</strong> {node.full_name}{' '}
                    {node.full_name_ur && <span className="font-urdu text-slate-600">({node.full_name_ur})</span>}
                  </span>
                  <span className="text-slate-500">
                    {node.source_book ? `${node.source_book} • p.${node.source_page || '—'}` : node.person_code}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <p className="text-sm text-slate-500">Loading canonical records...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {people.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-200 hover:border-[#C89B3C] p-4 bg-[#FAF8F2]/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span className="font-mono">{p.person_code}</span>
                    <span>Gen {p.global_generation ?? '—'}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{p.full_name}</h3>
                  {p.full_name_ur && <p dir="rtl" className="font-urdu text-sm text-[#0F5C7E]">{p.full_name_ur}</p>}
                  <p className="text-xs text-slate-600 mt-1">{p.branch_name || 'Sadat Lineage'}</p>
                  {p.source_book && (
                    <p className="text-[11px] text-amber-800 mt-1">
                      Ref: {p.source_book} (p. {p.source_page || '—'})
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => traceLineageById(p.id, p.full_name)}
                  className="mt-3 w-full rounded-lg bg-[#0F5C7E] hover:bg-[#0B3B60] text-white py-1.5 text-xs font-medium"
                >
                  Trace 70+ Generations
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showCert && chain.length > 0 && (
        <CertificateModal personName={selectedName} chain={chain} onClose={() => setShowCert(false)} />
      )}
    </div>
  );
}
