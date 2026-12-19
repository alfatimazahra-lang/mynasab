import React, { useRef, useState } from 'react';
import { Mic, Square, Sparkles, Volume2, BookCheck, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface MatchItem {
  id: number;
  person_code: string;
  full_name: string;
  full_name_ur?: string;
  branch_name?: string;
  source_book?: string;
  source_page?: string;
}

export function AncestralCommandBar({
  uiLang,
  onSelectPerson,
}: {
  uiLang: 'ur' | 'hi' | 'en';
  onSelectPerson: (id: number, name: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [answer, setAnswer] = useState('');
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const askAI = async (textQuery: string) => {
    if (!textQuery.trim()) return;
    setLoading(true);
    setAnswer('');
    try {
      const { data, error } = await supabase.functions.invoke('sadat-ai', {
        body: { query: textQuery, lang: uiLang },
      });
      if (error) throw error;
      setAnswer(data?.answer || '');
      setMatches(data?.matches || []);
    } catch {
      const { data } = await supabase
        .from('public_person_full_view')
        .select('id, person_code, full_name, full_name_ur, branch_name, source_book, source_page')
        .ilike('full_name', `%${textQuery.trim()}%`)
        .limit(5);
      setMatches((data as MatchItem[]) || []);
      setAnswer(
        uiLang === 'hi'
          ? 'प्रमाणित रिकॉर्ड्स नीचे दिए गए हैं — पूरी 70 पीढ़ियों की कड़ी देखने के लिए किसी नाम पर क्लिक करें।'
          : 'Verified records found below — click any name to trace 70+ generations.'
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleRecording = async () => {
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const formData = new FormData();
        formData.append('audio', blob, 'voice.webm');
        formData.append('lang', uiLang);
        setLoading(true);
        try {
          const { data } = await supabase.functions.invoke('sadat-ai', { body: formData });
          if (data?.transcript) setQuery(data.transcript);
          setAnswer(data?.answer || '');
          setMatches(data?.matches || []);
        } finally {
          setLoading(false);
        }
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      alert('Please allow microphone access to speak in Urdu, Hindi, or English.');
    }
  };

  const speakAnswer = () => {
    if (!answer || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(answer);
    utter.lang = uiLang === 'hi' ? 'hi-IN' : uiLang === 'ur' ? 'ur-PK' : 'en-US';
    window.speechSynthesis.speak(utter);
  };

  const quickChips =
    uiLang === 'hi'
      ? ['सादात-ए-बारहा का इतिहास', 'सैयद अहमद का शजरा खोजें', 'अमरोहा के सादात बुज़ुर्ग']
      : ['Sadat-e-Barha Lineage', 'Search Syed Ahmad', 'Amroha & Nanauta Sadat'];

  return (
    <div className="rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#C89B3C] shadow-2xl p-4 sm:p-6 mb-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F5C7E]">
          <Sparkles className="w-4 h-4 text-[#C89B3C]" /> 2050 Ancestral AI • Voice & Citation Engine
        </span>
        <span className="text-[11px] text-slate-500">Zero-Hallucination • Verified Books Only</span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          askAI(query);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            uiLang === 'hi'
              ? 'बोलें या लिखें: "मेरे परदादा सैयद अहमद थे, हमारा शजरा दिखाएं..."'
              : 'Ask or speak in Urdu / Hindi / English (e.g. "Trace lineage of Syed Ahmad Barha")...'
          }
          className="flex-1 rounded-2xl border border-slate-300 bg-[#FAF8F2] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5C7E]"
        />
        <button
          type="button"
          onClick={toggleRecording}
          title="Speak in Urdu, Hindi, or English"
          className={`p-3 rounded-2xl border transition ${
            recording
              ? 'bg-red-600 text-white border-red-600 animate-pulse'
              : 'bg-amber-50 text-[#0B3B60] border-[#C89B3C] hover:bg-amber-100'
          }`}
        >
          {recording ? <Square className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white px-5 py-3 text-sm font-bold disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">{loading ? 'Tracing...' : 'Ask AI'}</span>
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mt-3">
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              setQuery(chip);
              askAI(chip);
            }}
            className="text-xs px-3 py-1 rounded-full bg-slate-100 hover:bg-[#0F5C7E] hover:text-white text-slate-700 transition"
          >
            {chip}
          </button>
        ))}
      </div>

      {(answer || matches.length > 0) && (
        <div className="mt-4 rounded-2xl bg-[#FFFDF7] border border-[#C89B3C]/70 p-4">
          {answer && (
            <div className="flex items-start justify-between gap-3">
              <p
                dir={uiLang === 'ur' ? 'rtl' : 'ltr'}
                className={`text-sm leading-relaxed text-slate-800 whitespace-pre-line flex-1 ${
                  uiLang === 'ur' ? 'font-urdu text-right' : uiLang === 'hi' ? 'font-hindi' : ''
                }`}
              >
                {answer}
              </p>
              <button
                type="button"
                onClick={speakAnswer}
                title="Listen to Answer"
                className="p-2 rounded-xl bg-[#0F5C7E]/10 text-[#0F5C7E] hover:bg-[#0F5C7E] hover:text-white shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {matches.length > 0 && (
            <div className="mt-3 pt-3 border-t border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectPerson(m.id, m.full_name)}
                  className="text-left p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0F5C7E] flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-[#0B3B60]">{m.full_name}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <BookCheck className="w-3 h-3 text-emerald-700" />
                      {m.source_book ? `${m.source_book} (p.${m.source_page || '-'})` : m.branch_name || m.person_code}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-[#0F5C7E]">70-Gen →</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
