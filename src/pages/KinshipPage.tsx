import React, { useState } from 'react';
import { GitBranch } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PersonOption {
  id: number;
  person_code: string;
  full_name: string;
  branch_name?: string;
}

interface KinshipResult {
  common_ancestor_code: string;
  common_ancestor_name: string;
  common_ancestor_name_ur?: string;
  generations_from_a: number;
  generations_from_b: number;
  source_book?: string;
  source_page?: string;
}

export function KinshipPage() {
  const [queryA, setQueryA] = useState('');
  const [queryB, setQueryB] = useState('');
  const [listA, setListA] = useState<PersonOption[]>([]);
  const [listB, setListB] = useState<PersonOption[]>([]);
  const [personA, setPersonA] = useState<PersonOption | null>(null);
  const [personB, setPersonB] = useState<PersonOption | null>(null);
  const [match, setMatch] = useState<KinshipResult | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchPerson = async (q: string, setter: (items: PersonOption[]) => void) => {
    if (q.trim().length < 2) return;
    const { data } = await supabase
      .from('public_person_full_view')
      .select('id, person_code, full_name, branch_name')
      .ilike('full_name', `%${q.trim()}%`)
      .limit(6);
    setter((data as PersonOption[]) || []);
  };

  const findRishta = async () => {
    if (!personA || !personB) return;
    setLoading(true);
    setSearched(true);
    const { data } = await supabase.rpc('find_kinship_path', {
      person_a: personA.id,
      person_b: personB.id,
    });
    const rows = (data as KinshipResult[]) || [];
    setMatch(rows[0] || null);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl border-2 border-[#C89B3C]/60 shadow-md p-6">
        <div className="flex items-center gap-2 text-[#0F5C7E] mb-2">
          <GitBranch className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Recursive Kinship Engine</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Rishta Khojak — Find Common Ancestor
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          Select any two verified Sadat records (across India, Pakistan, or historical elders) to discover their exact shared ancestor.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Person A (First Record)</label>
            <input
              type="text"
              value={personA ? personA.full_name : queryA}
              onChange={(e) => {
                setPersonA(null);
                setQueryA(e.target.value);
                searchPerson(e.target.value, setListA);
              }}
              placeholder="Type name to search..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
            {!personA && listA.length > 0 && (
              <div className="mt-1 border rounded-xl bg-white shadow divide-y">
                {listA.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPersonA(item);
                      setListA([]);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-50"
                  >
                    <strong>{item.full_name}</strong> ({item.branch_name || item.person_code})
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Person B (Second Record)</label>
            <input
              type="text"
              value={personB ? personB.full_name : queryB}
              onChange={(e) => {
                setPersonB(null);
                setQueryB(e.target.value);
                searchPerson(e.target.value, setListB);
              }}
              placeholder="Type second name to search..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
            {!personB && listB.length > 0 && (
              <div className="mt-1 border rounded-xl bg-white shadow divide-y">
                {listB.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPersonB(item);
                      setListB([]);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-50"
                  >
                    <strong>{item.full_name}</strong> ({item.branch_name || item.person_code})
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          disabled={!personA || !personB || loading}
          onClick={findRishta}
          className="w-full rounded-xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white py-3 text-sm font-bold disabled:opacity-50"
        >
          {loading ? 'Calculating Lineage Bridge...' : 'Find Shared Ancestor'}
        </button>

        {searched && !loading && (
          <div className="mt-6 rounded-2xl bg-[#FFFDF7] border-2 border-[#C89B3C] p-5 text-center">
            {match ? (
              <>
                <p className="text-xs font-bold uppercase text-emerald-700 mb-1">Verified Lineage Connection Found</p>
                <h2 className="text-xl font-bold text-[#0B3B60]">{match.common_ancestor_name}</h2>
                {match.common_ancestor_name_ur && (
                  <p dir="rtl" className="font-urdu text-lg text-[#0F5C7E]">{match.common_ancestor_name_ur}</p>
                )}
                <p className="text-sm text-slate-700 mt-2">
                  <strong>{personA?.full_name}</strong> is <strong>{match.generations_from_a}</strong> generations away, and{' '}
                  <strong>{personB?.full_name}</strong> is <strong>{match.generations_from_b}</strong> generations away.
                </p>
                {match.source_book && (
                  <p className="text-xs text-amber-800 mt-2">
                    Canonical Source: {match.source_book} (Page {match.source_page || '—'})
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-600">
                No direct paternal link found within 100 recorded generations in the public archive.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
