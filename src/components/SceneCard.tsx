import { useState } from 'react';
import { Camera, Clapperboard, Lightbulb, Volume2 } from 'lucide-react';
import {
  CREW_NOTES,
  parseSetupNumbers,
  type SceneItem,
} from '../data/shotData';
import { FloorplanSvg } from './FloorplanSvg';

interface SceneCardProps {
  scene: SceneItem;
  showCameras: boolean;
  showLightingSound: boolean;
}

export function SceneCard({
  scene,
  showCameras,
  showLightingSound,
}: SceneCardProps) {
  const [selectedCams, setSelectedCams] = useState<number[]>([]);
  const crewNote = CREW_NOTES[scene.set];

  const handleToggleCamera = (camNum: number) => {
    setSelectedCams((prev) =>
      prev.includes(camNum) ? prev.filter((c) => c !== camNum) : [camNum]
    );
  };

  const handleSelectShot = (setupRef: number | string) => {
    const nums = parseSetupNumbers(setupRef);
    const same =
      nums.length === selectedCams.length &&
      nums.every((n) => selectedCams.includes(n));
    setSelectedCams(same ? [] : nums);
  };

  return (
    <section
      id={`scene-${scene.number}`}
      className="print-break-avoid bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-6 transition-colors"
    >
      {/* Scene Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            Scene {scene.number}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {scene.ie}/{scene.dn}
            </span>
            <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
            <span>{scene.location}</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
            <span>Karakter: {scene.characters}</span>
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
          {scene.cameras.length} setup kamera · {scene.shots.length} shot
        </div>
      </div>

      {/* Main 2-column split on desktop: Floorplan on left, Shot Table on right */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start">
        {/* Left: Floorplan & Notes */}
        <div className="space-y-3">
          <FloorplanSvg
            scene={scene}
            showCameras={showCameras}
            showLightingSound={showLightingSound}
            activeCameras={selectedCams}
            onToggleCamera={handleToggleCamera}
          />

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Klik nomor kamera di denah atau baris shot untuk menyorot</span>
            {selectedCams.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCams([])}
                className="text-amber-700 dark:text-amber-400 hover:underline font-medium cursor-pointer"
              >
                Reset sorotan
              </button>
            )}
          </div>

          {scene.note && (
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Catatan jadwal:{' '}
              </span>
              {scene.note}
            </div>
          )}

          {scene.sbNote && (
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100 mr-1">
                <Clapperboard className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                Storyboard:
              </span>
              {scene.sbNote}
            </div>
          )}

          {showLightingSound && (
            <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-3.5 py-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">Lighting:</strong>{' '}
                  {crewNote.lighting}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Volume2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">Sound:</strong>{' '}
                  {crewNote.sound}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Shot List Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 w-10">#</th>
                <th className="py-2 pr-4 w-36">Ukuran & Setup</th>
                <th className="py-2 pr-3">Deskripsi Aksi & Audio</th>
                <th className="py-2 text-right w-20">SB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {scene.shots.map((shot, idx) => {
                const shotNums = parseSetupNumbers(shot.setupRef);
                const isHighlighted =
                  selectedCams.length > 0 &&
                  shotNums.some((n) => selectedCams.includes(n));
                const isDimmed = selectedCams.length > 0 && !isHighlighted;

                return (
                  <tr
                    key={`${scene.number}-shot-${idx}`}
                    onClick={() => handleSelectShot(shot.setupRef)}
                    className={`cursor-pointer transition-colors duration-150 ${
                      isHighlighted
                        ? 'bg-amber-50/90 dark:bg-amber-950/35'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    } ${isDimmed ? 'opacity-50' : 'opacity-100'}`}
                  >
                    <td className="py-2.5 pr-3 align-top font-mono font-semibold text-amber-700 dark:text-amber-400">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 pr-4 align-top">
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {shot.shotSize}
                      </div>
                      <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <Camera className="w-3 h-3" />
                        <span>Setup {shot.setupRef}</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                      {shot.description}
                    </td>
                    <td className="py-2.5 align-top text-right font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {shot.sbRef || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
