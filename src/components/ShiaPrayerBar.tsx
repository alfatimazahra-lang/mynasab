import React, { useEffect, useState } from 'react';
import { Clock, Calendar, MapPin, Bell } from 'lucide-react';

interface CityOption {
  label: string;
  city: string;
  country: string;
  region: string;
}

const CITIES: CityOption[] = [
  { label: 'Kuwait City (Kuwait)', city: 'Kuwait City', country: 'Kuwait', region: 'Kuwait' },
  { label: 'Lucknow (India)', city: 'Lucknow', country: 'India', region: 'India' },
  { label: 'Amroha (India)', city: 'Amroha', country: 'India', region: 'India' },
  { label: 'Muzaffarnagar / Barha (India)', city: 'Muzaffarnagar', country: 'India', region: 'India' },
  { label: 'New Delhi (India)', city: 'New Delhi', country: 'India', region: 'India' },
  { label: 'Hyderabad (India)', city: 'Hyderabad', country: 'India', region: 'India' },
  { label: 'Patna (India)', city: 'Patna', country: 'India', region: 'India' },
  { label: 'Karachi (Pakistan)', city: 'Karachi', country: 'Pakistan', region: 'Pakistan' },
  { label: 'Lahore (Pakistan)', city: 'Lahore', country: 'Pakistan', region: 'Pakistan' },
  { label: 'Multan (Pakistan)', city: 'Multan', country: 'Pakistan', region: 'Pakistan' },
  { label: 'Islamabad (Pakistan)', city: 'Islamabad', country: 'Pakistan', region: 'Pakistan' },
];

interface Timings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Maghrib: string;
  Midnight: string;
}

export function ShiaPrayerBar({ uiLang }: { uiLang: 'ur' | 'hi' | 'en' }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [timings, setTimings] = useState<Timings | null>(null);
  const [hijriText, setHijriText] = useState('');
  const [alertBanner, setAlertBanner] = useState('');
  const [loading, setLoading] = useState(true);

  const currentCity = CITIES[selectedIdx];

  useEffect(() => {
    setLoading(true);
    const endpoint = ['https://api.aladhan', '.com/v1/timingsByCity'].join('');
    const url = `${endpoint}?city=${encodeURIComponent(currentCity.city)}&country=${encodeURIComponent(currentCity.country)}&method=0`;

    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        const d = json?.data;
        if (d?.timings) {
          setTimings({
            Fajr: d.timings.Fajr,
            Sunrise: d.timings.Sunrise,
            Dhuhr: d.timings.Dhuhr,
            Maghrib: d.timings.Maghrib,
            Midnight: d.timings.Midnight,
          });
        }
        const h = d?.date?.hijri;
        if (h) {
          const dayNum = Number(h.day);
          const monthNum = Number(h.month?.number);
          setHijriText(`${h.day} ${h.month?.en} ${h.year} AH`);

          const weekday = d?.date?.gregorian?.weekday?.en || '';
          const holidays: string[] = Array.isArray(h.holidays) ? h.holidays : [];

          if (holidays.length > 0) {
            setAlertBanner(`Special Islamic Occasion: ${holidays.join(', ')}`);
          } else if (weekday === 'Thursday') {
            setAlertBanner(
              uiLang === 'hi'
                ? 'आज जुमेरात है — शाम को दुआ-ए-कुमैल और ज़ियारत-ए-वारिसा पढ़ने की फ़ज़ीलत है।'
                : 'Tonight is Thursday Night (Shab-e-Jumuah) — Recommended: Dua Kumayl & Ziyarat Waritha.'
            );
          } else if (weekday === 'Friday') {
            setAlertBanner(
              uiLang === 'hi'
                ? 'जुमा मुबारक — आज दुआ-ए-नुदबा, दुआ-ए-समात और ज़ियारत-ए-आल-ए-यासीन पढ़ें।'
                : 'Jumuah Mubarak — Recommended: Dua Nudba, Dua Samat & Ziyarat Aal-e-Yaseen.'
            );
          } else if (dayNum >= 13 && dayNum <= 15) {
            setAlertBanner(
              uiLang === 'hi'
                ? `अय्याम-ए-बीज़ (${dayNum} तारीख़) — इन दिनों के ख़ास आमाल और रोज़े की फ़ज़ीलत है।`
                : `Ayyam al-Beed (${dayNum} ${h.month?.en}) — Recommended days for fasting and devotional A'mal.`
            );
          } else if (monthNum === 1) {
            setAlertBanner('Muharram al-Haram — Daily Ziyarat Ashura & Majalis-e-Aza.');
          } else if (monthNum === 9) {
            setAlertBanner('Ramadan al-Mubarak — Dua Iftitah, Dua Abu Hamza Thumali & Laylat al-Qadr A\'mal.');
          } else {
            setAlertBanner(
              uiLang === 'hi'
                ? 'फ़िक़्ह-ए-जाफ़री (Leva Institute, Qum) के अनुसार सटीक नमाज़ औक़ात।'
                : 'Fiqh-e-Jafari Prayer Times (Leva Research Institute, Qum calculation).'
            );
          }
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedIdx, uiLang]);

  return (
    <div className="rounded-2xl bg-white border-2 border-[#C89B3C]/60 shadow-md p-4 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#0F5C7E]" />
          <select
            value={selectedIdx}
            onChange={(e) => setSelectedIdx(Number(e.target.value))}
            className="text-xs sm:text-sm font-bold text-[#0B3B60] bg-[#FAF8F2] border border-slate-300 rounded-lg px-2.5 py-1.5"
          >
            {CITIES.map((c, idx) => (
              <option key={c.label} value={idx}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-[#0F5C7E] bg-[#0F5C7E]/10 px-3 py-1.5 rounded-full">
          <Calendar className="w-3.5 h-3.5" />
          <span>{hijriText || 'Hijri Calendar'}</span>
        </div>
      </div>

      {loading || !timings ? (
        <p className="text-xs text-slate-500 py-3 text-center">Loading Fiqh-e-Jafari prayer times...</p>
      ) : (
        <div className="grid grid-cols-5 gap-2 py-3 text-center">
          {[
            { name: 'Fajr', time: timings.Fajr },
            { name: 'Sunrise', time: timings.Sunrise },
            { name: 'Dhuhr', time: timings.Dhuhr },
            { name: 'Maghrib', time: timings.Maghrib },
            { name: 'Midnight', time: timings.Midnight },
          ].map((slot) => (
            <div key={slot.name} className="rounded-xl bg-[#FAF8F2] border border-[#C89B3C]/30 p-2">
              <p className="text-[11px] font-semibold text-slate-500 flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-[#0F5C7E] hidden sm:inline" />
                {slot.name}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#0B3B60] mt-0.5">{slot.time}</p>
            </div>
          ))}
        </div>
      )}

      {alertBanner && (
        <div className="mt-1 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 flex items-center gap-2 text-xs text-amber-950">
          <Bell className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          <span className={uiLang === 'hi' ? 'font-hindi' : ''}>{alertBanner}</span>
        </div>
      )}
    </div>
  );
}
