import React, { useState } from 'react';
import { Calculator, RotateCcw, Info } from 'lucide-react';

type CurrencyCode = 'KWD' | 'INR' | 'PKR';

const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string; decimals: number }> = {
  KWD: { symbol: 'KD', label: 'Kuwaiti Dinar (KWD)', decimals: 3 },
  INR: { symbol: '₹', label: 'Indian Rupee (INR)', decimals: 2 },
  PKR: { symbol: 'Rs', label: 'Pakistani Rupee (PKR)', decimals: 2 },
};

export function KhumsPage({ uiLang }: { uiLang: 'ur' | 'hi' | 'en' }) {
  const [currency, setCurrency] = useState<CurrencyCode>('KWD');
  const [cashSavings, setCashSavings] = useState('');
  const [unusedGoods, setUnusedGoods] = useState('');
  const [goldInvestments, setGoldInvestments] = useState('');
  const [businessStock, setBusinessStock] = useState('');
  const [deductibleDebt, setDeductibleDebt] = useState('');

  const cur = CURRENCIES[currency];

  const parseVal = (v: string) => {
    const n = parseFloat(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  const grossSurplus =
    parseVal(cashSavings) +
    parseVal(unusedGoods) +
    parseVal(goldInvestments) +
    parseVal(businessStock);

  const netKhumsable = Math.max(0, grossSurplus - parseVal(deductibleDebt));
  const totalKhums = netKhumsable * 0.2;
  const sahmImam = totalKhums * 0.5;
  const sahmSadat = totalKhums * 0.5;

  const fmt = (amount: number) =>
    `${cur.symbol} ${amount.toLocaleString(undefined, {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals,
    })}`;

  const resetAll = () => {
    setCashSavings('');
    setUnusedGoods('');
    setGoldInvestments('');
    setBusinessStock('');
    setDeductibleDebt('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#0B3B60] via-[#0F5C7E] to-[#0B3B60] text-white p-6 sm:p-8 border-2 border-[#C89B3C] shadow-lg mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#C89B3C]/20 text-[#F7E39C] border border-[#C89B3C]/50 px-3 py-1 rounded-full mb-3">
          <Calculator className="w-3.5 h-3.5" /> Fiqh-e-Jafari Annual Khums (20% / One-Fifth)
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          {uiLang === 'ur' ? (
            <span className="font-urdu block text-right">خمس کیلکولیٹر — فقہ جعفری کے مطابق سالانہ حساب</span>
          ) : uiLang === 'hi' ? (
            <span className="font-hindi">ख़ुम्स कैलकुलेटर — सह्म-ए-इमाम व सह्म-ए-सादात की गणना</span>
          ) : (
            'Fiqh-e-Jafari Khums Calculator (KWD • INR • PKR)'
          )}
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
          {uiLang === 'hi'
            ? 'साल-ए-ख़ुम्सी (वार्षिक तारीख़) पर बची हुई नक़द राशि, बिना इस्तेमाल सामान और स्टॉक का 20% ख़ुम्स व उसके दोनों हिस्सों का सटीक हिसाब निकालें।'
            : 'Calculate your annual 20% (1/5th) Khums on year-end surplus savings, unused household provisions, gold/investments, and business inventory.'}
        </p>
      </div>

      <div className="bg-white rounded-2xl border-2 border-[#C89B3C]/50 shadow-md p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200 mb-6">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                  currency === code
                    ? 'bg-[#0F5C7E] text-white border-[#0F5C7E]'
                    : 'bg-[#FAF8F2] text-slate-700 border-slate-300 hover:border-[#0F5C7E]'
                }`}
              >
                {CURRENCIES[code].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              1. Cash in Hand & Bank Balance ({cur.symbol})
            </label>
            <p className="text-[11px] text-slate-500 mb-1.5">
              {uiLang === 'hi' ? 'साल के अंत में बैंक या घर में बची हुई नक़द राशि' : 'Surplus cash remaining on your Khums date'}
            </p>
            <input
              type="number"
              min="0"
              step="any"
              value={cashSavings}
              onChange={(e) => setCashSavings(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5C7E]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              2. Unused Provisions & Household Items ({cur.symbol})
            </label>
            <p className="text-[11px] text-slate-500 mb-1.5">
              {uiLang === 'hi' ? 'साल भर से बिना इस्तेमाल पड़ा राशन, कपड़े या सामान' : 'Groceries, clothes, or items bought during the year & unused'}
            </p>
            <input
              type="number"
              min="0"
              step="any"
              value={unusedGoods}
              onChange={(e) => setUnusedGoods(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5C7E]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              3. Business Inventory / Trade Stock ({cur.symbol})
            </label>
            <p className="text-[11px] text-slate-500 mb-1.5">
              {uiLang === 'hi' ? 'दुकान या व्यापार में बचे हुए माल की मौजूदा बाज़ार क़ीमत' : 'Current market value of unsold commercial goods'}
            </p>
            <input
              type="number"
              min="0"
              step="any"
              value={businessStock}
              onChange={(e) => setBusinessStock(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5C7E]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              4. Unused Gold, Silver & Investments ({cur.symbol})
            </label>
            <p className="text-[11px] text-slate-500 mb-1.5">
              {uiLang === 'hi' ? 'बचत के रूप में रखा सोना, चाँदी या शेयर/निवेश' : 'Non-worn gold/silver or investment profit'}
            </p>
            <input
              type="number"
              min="0"
              step="any"
              value={goldInvestments}
              onChange={(e) => setGoldInvestments(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5C7E]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-amber-900 mb-1">
              5. Less: Deductible Living Debts Taken This Year ({cur.symbol})
            </label>
            <p className="text-[11px] text-slate-500 mb-1.5">
              {uiLang === 'hi' ? 'इस साल की ज़रूरी घरेलू ज़रूरतों के लिए लिया गया क़र्ज़ (घटाएं)' : 'Debts incurred during the current year for household living expenses'}
            </p>
            <input
              type="number"
              min="0"
              step="any"
              value={deductibleDebt}
              onChange={(e) => setDeductibleDebt(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-amber-300 bg-amber-50/40 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFDF7] border-2 border-[#C89B3C] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-amber-200">
            <div>
              <p className="text-xs font-semibold text-slate-500">Net Khumsable Surplus (कुल बचत)</p>
              <p className="text-lg font-bold text-slate-900">{fmt(netKhumsable)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold uppercase text-[#0F5C7E]">Total Wajib Khums (20%)</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B3B60]">{fmt(totalKhums)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="rounded-xl bg-white border border-[#0F5C7E]/30 p-4">
              <p className="text-xs font-bold text-[#0F5C7E]">
                Sahm-e-Imam (A.T.F.S.) — 50% (10% of Surplus)
              </p>
              <p className="font-urdu text-sm text-slate-600">سہمِ امام علیہ السلام (نصف خمس)</p>
              <p className="text-xl font-bold text-slate-900 mt-1">{fmt(sahmImam)}</p>
            </div>

            <div className="rounded-xl bg-white border border-[#C89B3C] p-4">
              <p className="text-xs font-bold text-amber-800">
                Sahm-e-Sadat — 50% (10% of Surplus)
              </p>
              <p className="font-urdu text-sm text-slate-600">سہمِ سادات (مستحق سادات کا حصہ)</p>
              <p className="text-xl font-bold text-slate-900 mt-1">{fmt(sahmSadat)}</p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl">
            <Info className="w-4 h-4 text-[#0F5C7E] shrink-0 mt-0.5" />
            <p>
              {uiLang === 'hi'
                ? 'नोट: यह कैलकुलेटर फ़िक़्ह-ए-जाफ़री के सामान्य नियमों पर आधारित है। सह्म-ए-इमाम व सह्म-ए-सादात की अदायगी अपने मरजा-ए-तक़लीद या उनके अधिकृत प्रतिनिधि (वकील) की इजाज़त के अनुसार करें।'
                : 'Note: According to Fiqh-e-Jafari, Khums is distributed with the permission (Ijazah) of your Marja-e-Taqlid or their authorized representative (Wakil).'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
