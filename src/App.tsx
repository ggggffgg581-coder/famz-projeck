import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Download,
  Moon,
  Search,
  Share2,
  Sun,
  X,
} from 'lucide-react';
import { downloadShotDesignerPdf } from './utils/exportPdf';
import {
  DAY_TABS,
  DAYS,
  PRODUCTION_INFO,
  SCENES,
  type SceneItem,
} from './data/shotData';
import { SceneCard } from './components/SceneCard';
import { ShareModal } from './components/ShareModal';

function getInitialDayFromUrl(): 0 | 1 | 2 | 3 {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const dayParam = Number(params.get('day'));
  if (dayParam === 1 || dayParam === 2 || dayParam === 3) return dayParam;
  return 0;
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState<0 | 1 | 2 | 3>(getInitialDayFromUrl);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCameras, setShowCameras] = useState(true);
  const [showLightingSound, setShowLightingSound] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('ekspektasi-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('ekspektasi-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('ekspektasi-theme', 'light');
    }
  }, [isDark]);

  const handleDayChange = (day: 0 | 1 | 2 | 3) => {
    setSelectedDay(day);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (day === 0) {
        url.searchParams.delete('day');
      } else {
        url.searchParams.set('day', String(day));
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleDownloadPdf = (dayOnly = false) => {
    setPdfGenerating(true);
    setTimeout(() => {
      try {
        downloadShotDesignerPdf({
          dayFilter: dayOnly ? selectedDay : 0,
          includeLightingSound: true,
        });
      } finally {
        setPdfGenerating(false);
      }
    }, 30);
  };

  const filteredScenes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCENES.filter((scene) => {
      if (selectedDay !== 0 && scene.day !== selectedDay) return false;
      if (!q) return true;
      const haystack = [
        `scene ${scene.number}`,
        scene.location,
        scene.characters,
        scene.ie,
        scene.dn,
        scene.note ?? '',
        scene.sbNote,
        ...scene.shots.map((s) => `${s.shotSize} ${s.description} ${s.sbRef}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedDay, searchQuery]);

  const groupedDays = useMemo(() => {
    const groups: Array<{ day: 1 | 2 | 3; title: string; scenes: SceneItem[] }> = [];
    ([1, 2, 3] as const).forEach((dayNum) => {
      const scenesForDay = filteredScenes.filter((s) => s.day === dayNum);
      if (scenesForDay.length > 0) {
        groups.push({
          day: dayNum,
          title: DAYS[dayNum],
          scenes: scenesForDay,
        });
      }
    });
    return groups;
  }, [filteredScenes]);

  const totalShots = useMemo(
    () => filteredScenes.reduce((acc, s) => acc + s.shots.length, 0),
    [filteredScenes]
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar: 3-zone contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            Shot Designer: Ekspektasi
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <a
              href="#jadwal"
              onClick={() => handleDayChange(0)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Semua Scene
            </a>
            <a
              href="#jadwal"
              onClick={() => handleDayChange(1)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Day 1
            </a>
            <a
              href="#jadwal"
              onClick={() => handleDayChange(2)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Day 2
            </a>
            <a
              href="#jadwal"
              onClick={() => handleDayChange(3)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Day 3
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Bagikan Link</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Production Header */}
        <section className="pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
                Shot Designer: “{PRODUCTION_INFO.title}”
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                <span>{PRODUCTION_INFO.genre}</span>
                <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
                <span>{PRODUCTION_INFO.duration}</span>
                <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
                <span className="font-mono">
                  {filteredScenes.length} scene · {totalShots} shot
                </span>
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => handleDownloadPdf(false)}
                disabled={pdfGenerating}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {pdfGenerating ? 'Menyiapkan PDF...' : 'Unduh PDF Lengkap'}
                </span>
              </button>

              {selectedDay !== 0 && (
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(true)}
                  disabled={pdfGenerating}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Day {selectedDay} saja</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {PRODUCTION_INFO.crew.map((member, index) => (
              <span key={member.role}>
                {index > 0 && (
                  <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
                )}
                <span className="text-slate-500 dark:text-slate-400">{member.role}: </span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {member.name}
                </span>
              </span>
            ))}
          </p>

          {/* Collapsible Storyboard Guide */}
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setGuideOpen((prev) => !prev)}
              aria-expanded={guideOpen}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  guideOpen ? 'rotate-180' : ''
                }`}
              />
              <span>Cara memakai storyboard di sini</span>
            </button>

            {guideOpen && (
              <div className="mt-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed max-w-3xl">
                <p>
                  Acuan utama tetap <strong className="text-slate-900 dark:text-slate-100">shooting schedule</strong> (nomor scene, hari, lokasi, karakter). Storyboard dipakai sebagai referensi ukuran shot dan detail aksi; kolom kecil “SB” menunjukkan asalnya.
                </p>
                <p>
                  Perubahan: scene 4 storyboard dipecah ke 4A, 4B, 4C sesuai jadwal. Scene 6 storyboard (eksterior, Naya masuk SUV) digabung ke 5B karena scene 6 di jadwal adalah kabin SUV. Scene 5A, 5, dan 6 tidak ada di storyboard dan tetap mengikuti jadwal. Shot tambahan ditandai tanpa kode SB.
                </p>
                <p>
                  Angka setup kamera di tabel sama dengan nomor setup kamera pada denah. Klik baris shot atau ikon kamera di denah untuk menyorot pasangannya.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Workspace Toolbar: Day Tabs, Search, Layer Toggles */}
        <section id="jadwal" className="no-print py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Day Filter Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Filter hari syuting"
              className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto"
            >
              {DAY_TABS.map((tab) => {
                const active = selectedDay === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handleDayChange(tab.id)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search & Layer Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari scene, lokasi, karakter..."
                  aria-label="Cari scene, lokasi, atau karakter"
                  className="w-full pl-9 pr-8 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <label className="inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 select-none">
                  <input
                    type="checkbox"
                    checked={showCameras}
                    onChange={(e) => setShowCameras(e.target.checked)}
                    className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
                  />
                  <span>Kamera</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 select-none">
                  <input
                    type="checkbox"
                    checked={showLightingSound}
                    onChange={(e) => setShowLightingSound(e.target.checked)}
                    className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
                  />
                  <span>Lighting & Sound</span>
                </label>
              </div>
            </div>
          </div>

          {/* Legend & Quick Scene Jump */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="-12 -10 26 20" width="22" height="16" aria-hidden="true">
                  <rect x="-9" y="-6" width="13" height="12" rx="2" fill="var(--svg-cam)" />
                  <polygon points="4,-4 11,-7 11,7 4,4" fill="var(--svg-cam)" />
                </svg>
                <span>Kamera (nomor = setup, area = bidikan)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 rounded-full bg-[#c2410c]" />
                <span>Niko</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 rounded-full bg-[#2563eb]" />
                <span>Naya</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 rounded-full bg-[#16a34a]" />
                <span>Rania / Reza</span>
              </span>
              {showLightingSound && (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block w-3 h-3 rounded-full bg-[#eab308]" />
                    <span>Key / Fill</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block w-3 h-2 rounded-xs bg-[#0ea5e9]" />
                    <span>Boom</span>
                  </span>
                </>
              )}
            </div>

            {filteredScenes.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-slate-400 dark:text-slate-500">Lompat ke:</span>
                {filteredScenes.map((s, idx) => (
                  <span key={s.number} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-slate-300 dark:text-slate-700">/</span>
                    )}
                    <a
                      href={`#scene-${s.number}`}
                      className="font-mono hover:text-amber-700 dark:hover:text-amber-400 hover:underline"
                    >
                      Sc.{s.number}
                    </a>
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Scenes Grouped by Day */}
        {groupedDays.length === 0 ? (
          <div className="my-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center">
            <p className="text-base font-medium text-slate-900 dark:text-slate-100">
              Tidak ada scene yang cocok dengan “{searchQuery}”
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Coba kata kunci lain seperti nama karakter (Naya, Niko, Rania, Reza) atau lokasi (Kafe, Malioboro, Teras).
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleDayChange(0);
              }}
              className="mt-4 px-4 py-2 text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
            >
              Tampilkan Semua Scene
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedDays.map((group) => (
              <div key={group.day} className="space-y-4">
                <h2 className="font-display text-sm sm:text-base font-bold tracking-wide text-amber-700 dark:text-amber-400 pt-2">
                  {group.title}
                </h2>
                <div className="space-y-5">
                  {group.scenes.map((scene) => (
                    <SceneCard
                      key={scene.number}
                      scene={scene}
                      showCameras={showCameras}
                      showLightingSound={showLightingSound}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="no-print border-t border-slate-200 dark:border-slate-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span>Shot Designer: “EKSPEKTASI” · Jadwal & Denah Produksi</span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleDownloadPdf(false)}
              disabled={pdfGenerating}
              className="font-medium text-slate-700 dark:text-slate-300 hover:underline cursor-pointer disabled:opacity-60"
            >
              Unduh PDF Offline
            </button>
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="font-medium text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              Salin link publik untuk Google Drive
            </button>
          </div>
        </div>
      </footer>

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
}
