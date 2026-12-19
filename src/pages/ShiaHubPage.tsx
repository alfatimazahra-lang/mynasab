import React, { useState } from 'react';
import { Compass, RotateCcw, BookOpenCheck, Users, Feather, Scale } from 'lucide-react';

const MASOOMEEN = [
  { num: 1, name: 'Prophet Muhammad Mustafa (S.A.W.W.)', title: 'Khatam-un-Nabiyyin', birth: '17 Rabi al-Awwal', shrine: 'Madinah al-Munawwarah' },
  { num: 2, name: 'Bibi Fatimah al-Zahra (S.A.)', title: 'Sayyidat Nisa al-Alamin', birth: '20 Jumada al-Thani', shrine: 'Madinah (Jannat al-Baqi)' },
  { num: 3, name: 'Imam Ali ibn Abi Talib (A.S.)', title: 'Amir al-Mu\'minin', birth: '13 Rajab', shrine: 'Najaf al-Ashraf' },
  { num: 4, name: 'Imam Hasan al-Mujtaba (A.S.)', title: 'Sibt al-Akbar', birth: '15 Ramadan', shrine: 'Madinah (Jannat al-Baqi)' },
  { num: 5, name: 'Imam Husayn Sayyid al-Shuhada (A.S.)', title: 'Sayyid al-Shuhada', birth: '3 Shaban', shrine: 'Karbala al-Mualla' },
  { num: 6, name: 'Imam Ali Zayn al-Abidin (A.S.)', title: 'Sayyid al-Sajidin', birth: '5 Shaban', shrine: 'Madinah (Jannat al-Baqi)' },
  { num: 7, name: 'Imam Muhammad al-Baqir (A.S.)', title: 'Baqir al-Ulum', birth: '1 Rajab', shrine: 'Madinah (Jannat al-Baqi)' },
  { num: 8, name: 'Imam Jafar al-Sadiq (A.S.)', title: 'Al-Sadiq', birth: '17 Rabi al-Awwal', shrine: 'Madinah (Jannat al-Baqi)' },
  { num: 9, name: 'Imam Musa al-Kadhim (A.S.)', title: 'Bab al-Hawaij', birth: '7 Safar', shrine: 'Kazmain, Baghdad' },
  { num: 10, name: 'Imam Ali al-Ridha (A.S.)', title: 'Gharib al-Ghuraba', birth: '11 Dhul Qadah', shrine: 'Mashhad al-Muqaddas' },
  { num: 11, name: 'Imam Muhammad al-Taqi (A.S.)', title: 'Al-Jawad', birth: '10 Rajab', shrine: 'Kazmain, Baghdad' },
  { num: 12, name: 'Imam Ali al-Naqi (A.S.)', title: 'Al-Hadi', birth: '15 Dhul Hijjah', shrine: 'Samarrah, Iraq' },
  { num: 13, name: 'Imam Hasan al-Askari (A.S.)', title: 'Al-Zaki', birth: '8 Rabi al-Thani', shrine: 'Samarrah, Iraq' },
  { num: 14, name: 'Imam Muhammad al-Mahdi (A.T.F.S.)', title: 'Sahib al-Zaman', birth: '15 Shaban', shrine: 'In Occultation (Al-Ghaybah)' },
];

const KALAM_LIST = [
  {
    title: 'Salam-e-Akhir (Mir Anis)',
    poet: 'Mir Babar Ali Anis',
    urdu: 'سلام اس پر کہ جس نے بے کسوں کی دستگیری کی\nسلام اس پر کہ جس نے بادشاہی میں فقیری کی',
    hindi: 'सलाम उस पर कि जिसने बेकसों की दस्तगीरी की\nसलाम उस पर कि जिसने बादशाही में फ़क़ीरी की',
  },
  {
    title: 'Qatl-e-Husayn Asl Mein Marg-e-Yazid Hai',
    poet: 'Maulana Muhammad Ali Jauhar',
    urdu: 'قتلِ حسین اصل میں مرگِ یزید ہے\nاسلام زندہ ہوتا ہے ہر کربلا کے بعد',
    hindi: 'क़त्ल-ए-हुसैन अस्ल में मर्ग-ए-यज़ीद है\nइस्लाम ज़िंदा होता है हर करबला के बाद',
  },
  {
    title: 'Ya Abbas Ya Alamdar (Noha & Salam)',
    poet: 'Traditional Azadari Salam',
    urdu: 'سلام یا ابوالفضل العباس علمدارِ حسینی\nوفا کے پیکر و سقائے سکینہ سلام علیک',
    hindi: 'सलाम या अबुल फ़ज़्लिल अब्बास अलमदार-ए-हुसैनी\nवफ़ा के पैकर ओ सक़्क़ा-ए-सकीना सलाम अलैक',
  },
];

const AHKAM_TOPICS = [
  {
    q: 'Niyyat & Essentials of Daily Wajib Salat (Fiqh-e-Jafari)',
    a: 'Five daily prayers (Fajr 2 rakat, Dhuhr 4, Asr 4, Maghrib 3, Isha 4) performed with Turbah (Sajdahgah of pure earth/Karbala clay), Wudu with wiping (Masah) of head and feet, and Qibla orientation.',
  },
  {
    q: 'Maghrib Time in Fiqh-e-Jafari',
    a: 'According to Shia Ithna-Ashari jurisprudence, Maghrib begins when the eastern redness (Humrah Mashriqiyyah) passes overhead—approximately 12 to 15 minutes after sunset.',
  },
  {
    q: 'Sajdahgah (Turbah al-Husayniyyah)',
    a: 'Prostration (Sajdah) is valid only on pure earth, stone, wood, or leaves—most meritorious on the sacred soil of Karbala.',
  },
  {
    q: 'Ayyam-e-Aza & Commemoration of Karbala',
    a: 'Observing Muharram and Safar with Majalis-e-Aza, recitation of Ziyarat Ashura, charity (Sadaqah), and upholding the message of justice and sacrifice of Imam Husayn (A.S.).',
  },
];

export function ShiaHubPage({ uiLang }: { uiLang: 'ur' | 'hi' | 'en' }) {
  const [section, setSection] = useState<'qibla' | 'masoomeen' | 'azadari' | 'ahkam'>('qibla');
  const [tasbihCount, setTasbihCount] = useState(0);
  const [qiblaBearing, setQiblaBearing] = useState<number | null>(null);
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [gpsStatus, setGpsStatus] = useState('');

  const calculateQibla = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('GPS not supported on this browser.');
      return;
    }
    setGpsStatus('Detecting your location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat1 = (pos.coords.latitude * Math.PI) / 180;
        const lon1 = (pos.coords.longitude * Math.PI) / 180;
        const lat2 = (21.4225 * Math.PI) / 180;
        const lon2 = (39.8262 * Math.PI) / 180;
        const dLon = lon2 - lon1;

        const y = Math.sin(dLon) * Math.cos(lat2);
        const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
        const brng = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;

        const R = 6371;
        const dLat = lat2 - lat1;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const dist = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        setQiblaBearing(Math.round(brng * 10) / 10);
        setDistanceKm(Math.round(dist));
        setGpsStatus('Exact Kaaba direction calculated.');
      },
      () => {
        setGpsStatus('Location access denied. Kuwait Qibla is ~224.8° SW; Lucknow/Delhi is ~266° W.');
      }
    );
  };

  const tasbihPhase =
    tasbihCount < 34
      ? `Allahu Akbar (${tasbihCount} / 34)`
      : tasbihCount < 67
      ? `Alhamdulillah (${tasbihCount - 34} / 33)`
      : tasbihCount < 100
      ? `SubhanAllah (${tasbihCount - 67} / 33)`
      : 'Tasbih-e-Fatimah (S.A.) Complete (100 / 100)';

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#0B3B60] via-[#0F5C7E] to-[#0B3B60] text-white p-6 sm:p-8 border-2 border-[#C89B3C] shadow-lg mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          {uiLang === 'ur' ? (
            <span className="font-urdu block text-right">جامع شیعہ پورٹل — قبلہ، تسبیح، چہاردہ معصومینؑ و سلام</span>
          ) : uiLang === 'hi' ? (
            <span className="font-hindi">सम्पूर्ण शिया हब — क़िबला, तस्बीह, 14 मासूमीन (अ.स.) व सलाम</span>
          ) : (
            'Complete Shia Community Hub — Qibla, Tasbih, 14 Masoomeen & Azadari'
          )}
        </h1>
        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { id: 'qibla', label: 'GPS Qibla & Tasbih', icon: Compass },
            { id: 'masoomeen', label: '14 Masoomeen (A.S.)', icon: Users },
            { id: 'azadari', label: 'Marsiya, Noha & Salam', icon: Feather },
            { id: 'ahkam', label: 'Fiqh-e-Jafari Ahkam', icon: Scale },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id as 'qibla' | 'masoomeen' | 'azadari' | 'ahkam')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition ${
                  section === t.id
                    ? 'bg-[#C89B3C] text-[#0B3B60] border-[#C89B3C]'
                    : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {section === 'qibla' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border-2 border-[#C89B3C]/50 p-6 shadow-sm text-center">
            <Compass className="w-10 h-10 text-[#0F5C7E] mx-auto mb-2" />
            <h2 className="text-lg font-bold text-[#0B3B60] mb-1">GPS Qibla Finder (Kaaba Direction)</h2>
            <p className="text-xs text-slate-600 mb-4">
              Find the exact bearing angle to Holy Kaaba (Makkah) from Kuwait, India, Pakistan, or anywhere.
            </p>
            <button
              type="button"
              onClick={calculateQibla}
              className="rounded-xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white px-5 py-2.5 text-xs font-bold"
            >
              Detect Qibla Angle via GPS
            </button>

            {qiblaBearing !== null && (
              <div className="mt-5 p-4 rounded-2xl bg-[#FFFDF7] border border-[#C89B3C]">
                <p className="text-xs text-slate-500">Qibla Direction from True North</p>
                <p className="text-3xl font-extrabold text-[#0B3B60] my-1">{qiblaBearing}°</p>
                {distanceKm !== null && (
                  <p className="text-xs font-semibold text-amber-800">
                    Distance to Kaaba: {distanceKm.toLocaleString()} km
                  </p>
                )}
              </div>
            )}
            {gpsStatus && <p className="text-xs text-slate-500 mt-3">{gpsStatus}</p>}
          </div>

          <div className="bg-white rounded-2xl border-2 border-[#C89B3C]/50 p-6 shadow-sm text-center">
            <h2 className="text-lg font-bold text-[#0B3B60] mb-1">Tasbih-e-Fatimah al-Zahra (S.A.)</h2>
            <p className="font-urdu text-sm text-[#0F5C7E] mb-3">تسبیح حضرت فاطمہ زہرا سلام اللہ علیہا</p>
            <div className="rounded-2xl bg-[#FAF8F2] border border-[#C89B3C] p-5 mb-4">
              <p className="text-xs font-bold text-amber-800 mb-1">{tasbihPhase}</p>
              <p className="text-4xl font-extrabold text-[#0B3B60]">{tasbihCount}</p>
            </div>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setTasbihCount((c) => (c < 100 ? c + 1 : 100))}
                className="flex-1 max-w-xs rounded-2xl bg-[#0F5C7E] hover:bg-[#0B3B60] text-white py-3.5 text-sm font-bold shadow"
              >
                Count (+1)
              </button>
              <button
                type="button"
                onClick={() => setTasbihCount(0)}
                className="px-4 rounded-2xl border border-slate-300 text-slate-600 hover:text-red-600"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {section === 'masoomeen' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MASOOMEEN.map((m) => (
            <div key={m.num} className="bg-white rounded-2xl border border-[#C89B3C]/50 p-4 shadow-sm">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-[#0F5C7E]">#{m.num}</span>
                <span className="text-amber-800 font-semibold">{m.birth}</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900">{m.name}</h3>
              <p className="text-xs text-slate-600 mt-1">Title: {m.title}</p>
              <p className="text-xs text-[#0F5C7E] mt-1">Holy Shrine: {m.shrine}</p>
            </div>
          ))}
        </div>
      )}

      {section === 'azadari' && (
        <div className="space-y-4">
          {KALAM_LIST.map((k) => (
            <div key={k.title} className="bg-white rounded-2xl border border-[#C89B3C]/50 p-5 shadow-sm">
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <h3 className="font-bold text-base text-[#0B3B60]">{k.title}</h3>
                <span className="text-xs text-amber-800 font-semibold">{k.poet}</span>
              </div>
              <p dir="rtl" className="font-urdu text-base text-slate-900 whitespace-pre-line mb-3">
                {k.urdu}
              </p>
              <p className="font-hindi text-sm text-slate-600 whitespace-pre-line border-t pt-2">
                {k.hindi}
              </p>
            </div>
          ))}
        </div>
      )}

      {section === 'ahkam' && (
        <div className="space-y-4">
          {AHKAM_TOPICS.map((item) => (
            <div key={item.q} className="bg-white rounded-2xl border border-[#C89B3C]/50 p-5 shadow-sm">
              <h3 className="font-bold text-sm sm:text-base text-[#0B3B60] flex items-center gap-2 mb-1.5">
                <BookOpenCheck className="w-4 h-4 text-[#0F5C7E]" /> {item.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
