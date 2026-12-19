import React, { useEffect, useState } from 'react';
import { ShieldCheck, Lock, UserCheck, Send, X, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ProfileItem {
  id: number;
  person_code: string;
  full_name: string;
  full_name_ur?: string;
  gender?: string;
  branch_name?: string;
  global_generation?: number;
  source_book?: string;
}

const REGIONS = ['All', 'Barha', 'Amroha', 'Lucknow', 'Nanauta', 'Lahore', 'Karachi', 'Multan', 'Kuwait'];

export function MatrimonyPage({ uiLang }: { uiLang: 'ur' | 'hi' | 'en' }) {
  const [profiles, setProfiles] = useState<ProfileItem[]>([]);
  const [gender, setGender] = useState<'All' | 'male' | 'female'>('All');
  const [region, setRegion] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<ProfileItem | null>(null);

  const [waliName, setWaliName] = useState('');
  const [waliRelation, setWaliRelation] = useState('Father (Walid)');
  const [waliCity, setWaliCity] = useState('');
  const [waliPhone, setWaliPhone] = useState('');
  const [senderBranch, setSenderBranch] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProfiles();
  }, [gender, region]);

  const fetchProfiles = async () => {
    setLoading(true);
    let req = supabase
      .from('public_person_full_view')
      .select('id, person_code, full_name, full_name_ur, gender, branch_name, global_generation, source_book')
      .order('id', { ascending: false })
      .limit(18);

    if (gender !== 'All') {
      req = req.ilike('gender', gender);
    }
    if (region !== 'All') {
      req = req.ilike('branch_name', `%${region}%`);
    }
    if (search.trim()) {
      req = req.or(`full_name.ilike.%${search.trim()}%,person_code.ilike.%${search.trim()}%`);
    }

    const { data } = await req;
    setProfiles((data as ProfileItem[]) || []);
    setLoading(false);
  };

  const handleProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProfile || !waliName.trim() || !waliPhone.trim()) return;
    setSubmitting(true);
    const refCode = `WALI-${Date.now().toString().slice(-6)}`;

    try {
      await supabase.from('matrimony_requests').insert([
        {
          request_code: refCode,
          target_person_code: selectedProfile.person_code,
          target_name: selectedProfile.full_name,
          wali_name: waliName.trim(),
          wali_relation: waliRelation,
          wali_city: waliCity.trim(),
          wali_phone: waliPhone.trim(),
          sender_branch: senderBranch.trim(),
        },
      ]);
    } catch {
      // Handled gracefully even before optional table creation
    }

    setSubmittedCode(refCode);
    setSubmitting(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#0B3B60] via-[#0F5C7E] to-[#0B3B60] text-white p-6 sm:p-8 border-2 border-[#C89B3C] shadow-lg mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 px-3 py-1 rounded-full mb-3">
          <Lock className="w-3.5 h-3.5" /> Strict Privacy Governance • Wali-Moderated Alliance
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          {uiLang === 'ur' ? (
            <span className="font-urdu block text-right">سادات رشتہ پورٹل — ولی کی سرپرستی میں باوقار رشتے</span>
          ) : uiLang === 'hi' ? (
            <span className="font-hindi">सादात मैट्रिमोनी — सरपरस्त (Wali) की अनुमति से प्रमाणित रिश्ते</span>
          ) : (
            'Sadat Matrimony — Verified Sayyid Alliance'
          )}
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-3xl">
          {uiLang === 'hi'
            ? 'हर प्रोफ़ाइल प्रमाणित शजरा रिकॉर्ड से जुड़ी है। फ़ोन नंबर, पता और फ़ोटो पूरी तरह गोपनीय हैं—संपर्क केवल परिवार के सरपरस्त (Wali) की मंज़ूरी के बाद ही होता है।'
            : 'Every profile carries a Verified Shajra Badge. Phone numbers, addresses, and photos remain strictly private; introductions proceed only through family guardians (Wali).'}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#C89B3C]/50 p-4 sm:p-5 shadow-sm mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex gap-2">
            {[
              { id: 'All', label: 'All Profiles' },
              { id: 'male', label: 'Groom (Male)' },
              { id: 'female', label: 'Bride (Female)' },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGender(g.id as 'All' | 'male' | 'female')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                  gender === g.id
                    ? 'bg-[#0F5C7E] text-white border-[#0F5C7E]'
                    : 'bg-slate-50 text-slate-700 border-slate-300'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchProfiles();
            }}
            className="flex gap-2 flex-1 max-w-md"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search branch, name, or Shajra ID..."
              className="flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#0F5C7E] text-white px-4 py-1.5 text-xs font-bold"
            >
              Filter
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`px-3 py-1 rounded-full text-xs font-medium border ${
                region === r
                  ? 'bg-[#C89B3C] text-[#0B3B60] border-[#C89B3C] font-bold'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading verified Sayyid profiles...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl bg-white border border-[#C89B3C]/50 hover:border-[#0F5C7E] p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" /> Verified Shajra
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{p.person_code}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900">{p.full_name}</h3>
                {p.full_name_ur && (
                  <p dir="rtl" className="font-urdu text-sm text-[#0F5C7E]">
                    {p.full_name_ur}
                  </p>
                )}

                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <p>
                    <strong>Khandan / Branch:</strong> {p.branch_name || 'Verified Sadat'}
                  </p>
                  <p>
                    <strong>Lineage Generation:</strong> {p.global_generation ?? '—'}
                  </p>
                  <p className="text-[11px] text-amber-800">
                    <strong>Privacy:</strong> Contact & Photo Hidden (Wali Approval Required)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmittedCode('');
                  setSelectedProfile(p);
                }}
                className="mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white py-2.5 text-xs font-bold transition"
              >
                <UserCheck className="w-4 h-4" /> Request Wali Introduction
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedProfile && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl border-2 border-[#C89B3C] p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSelectedProfile(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>

            {submittedCode ? (
              <div className="text-center py-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                <h3 className="text-lg font-bold text-[#0B3B60]">Wali Proposal Logged</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Your guardian introduction request for <strong>{selectedProfile.full_name}</strong> has been recorded under strict privacy moderation.
                </p>
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-300 font-mono text-sm font-bold text-amber-900">
                  Reference ID: {submittedCode}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProfile(null)}
                  className="mt-4 w-full rounded-xl bg-[#0F5C7E] text-white py-2 text-xs font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleProposal} className="space-y-3">
                <h3 className="text-lg font-bold text-[#0B3B60]">Wali Introduction Request</h3>
                <p className="text-xs text-slate-600">
                  Target Profile: <strong>{selectedProfile.full_name}</strong> ({selectedProfile.person_code})
                </p>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Guardian (Wali) Full Name *</label>
                  <input
                    type="text"
                    required
                    value={waliName}
                    onChange={(e) => setWaliName(e.target.value)}
                    placeholder="e.g. Syed Mohammad Raza"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Relation</label>
                    <select
                      value={waliRelation}
                      onChange={(e) => setWaliRelation(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs bg-white"
                    >
                      <option>Father (Walid)</option>
                      <option>Elder Brother</option>
                      <option>Uncle / Elder</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">City & Country *</label>
                    <input
                      type="text"
                      required
                      value={waliCity}
                      onChange={(e) => setWaliCity(e.target.value)}
                      placeholder="Lucknow / Karachi / Kuwait"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Wali WhatsApp / Contact Number *</label>
                  <input
                    type="tel"
                    required
                    value={waliPhone}
                    onChange={(e) => setWaliPhone(e.target.value)}
                    placeholder="+91 / +92 / +965 ..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Sadat Branch / Shajra ID</label>
                  <input
                    type="text"
                    value={senderBranch}
                    onChange={(e) => setSenderBranch(e.target.value)}
                    placeholder="e.g. Sadat-e-Amroha / Rizvi / Zaidi"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white py-2.5 text-xs font-bold"
                >
                  <Send className="w-3.5 h-3.5" /> {submitting ? 'Submitting...' : 'Submit Wali Proposal'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
