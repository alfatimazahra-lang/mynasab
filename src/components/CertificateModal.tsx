import React from 'react';
import { Award, Printer, X } from 'lucide-react';

interface ChainNode {
  id: number;
  person_code: string;
  full_name: string;
  full_name_ur?: string;
  source_book?: string;
  source_page?: string;
}

export function CertificateModal({
  personName,
  chain,
  onClose,
}: {
  personName: string;
  chain: ChainNode[];
  onClose: () => void;
}) {
  const rootPerson = chain[0];
  const certCode = `SADAT-${rootPerson?.person_code || '2050'}`;
  const verifyUrl = ['https://alfatimazahra-lang.github', '.io/mynasab/#/verify/', certCode].join('');
  const qrEndpoint = ['https://api.qrserver', '.com/v1/create-qr-code/?size=140x140&data='].join('');
  const qrImg = `${qrEndpoint}${encodeURIComponent(verifyUrl)}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFDF7] max-w-3xl w-full rounded-3xl border-4 border-[#C89B3C] shadow-2xl p-6 sm:p-10 relative text-slate-900">
        <div className="flex justify-between items-center mb-4 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-[#0F5C7E] text-white px-4 py-2 rounded-xl text-xs font-bold"
          >
            <Printer className="w-4 h-4" /> Print / Save Official PDF
          </button>
          <button type="button" onClick={onClose} className="p-2 rounded-full bg-slate-200 hover:bg-slate-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="border-2 border-[#0F5C7E] rounded-2xl p-6 text-center">
          <p className="font-arabic text-2xl text-[#0F5C7E] mb-1">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-800 mb-2">
            <Award className="w-4 h-4" /> Canonical Sadat Lineage Verification Seal
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3B60] mb-2">
            OFFICIAL SHAJRA NASAB CERTIFICATE
          </h2>
          <p className="text-xs text-slate-600 mb-4">
            This document certifies the canonical paternal lineage traced across {chain.length} verified generations:
          </p>

          <div className="bg-white border border-[#C89B3C] rounded-xl p-4 mb-4">
            <h3 className="text-xl font-bold text-slate-900">{personName}</h3>
            {rootPerson?.full_name_ur && (
              <p dir="rtl" className="font-urdu text-lg text-[#0F5C7E]">{rootPerson.full_name_ur}</p>
            )}
            <p className="text-xs text-slate-600 mt-1">
              Archive ID: <strong>{certCode}</strong> • Source:{' '}
              <strong>{rootPerson?.source_book || 'Canonical Sadat Archive'}</strong> (Page {rootPerson?.source_page || '—'})
            </p>
          </div>

          <div className="text-left text-xs bg-slate-50 rounded-xl p-3 border border-slate-200 max-h-44 overflow-y-auto mb-5">
            <p className="font-bold text-[#0B3B60] mb-1">Verified Paternal Chain:</p>
            <p className="leading-relaxed text-slate-700">
              {chain.map((n) => n.full_name).join('  ➔  ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-amber-300">
            <div className="text-left text-[11px] text-slate-600">
              <p className="font-bold text-[#0B3B60]">SADAT LINEAGE ARCHIVE (2050 CANONICAL LEDGER)</p>
              <p>Scan QR to verify authenticity online</p>
              <p className="font-mono text-[10px] mt-1">{certCode}</p>
            </div>
            <img src={qrImg} alt="Verification QR" className="w-24 h-24 rounded-lg border border-[#C89B3C] p-1 bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
