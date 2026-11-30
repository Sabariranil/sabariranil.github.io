import React, { useState } from 'react';
import { FutureProjectLine } from '../data/futureProjectsData';
import { Building, ChevronDown, ExternalLink, HardHat, History, Train, X } from 'lucide-react';

interface ConstructionLineDetailsPanelProps {
  line: FutureProjectLine;
  onClose: () => void;
}

/**
 * Sağda açılan inşaat hattı detay paneli.
 * Uzatması yapılan mevcut hattın (ör. M1B) bilgileri burada gösterilmez;
 * yalnızca inşaat hattının kendi kaynaklı bilgileri yer alır.
 */
export const ConstructionLineDetailsPanel: React.FC<ConstructionLineDetailsPanelProps> = ({ line, onClose }) => {
  const progress = line.progressPercent;
  const [isChronologyOpen, setIsChronologyOpen] = useState(false);

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        className="sm:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-[490] animate-in fade-in"
      />

      <aside
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        className="fixed inset-x-0 bottom-0 sm:absolute sm:top-4 sm:right-4 sm:bottom-auto sm:left-auto z-[500] w-full sm:max-w-md lg:max-w-[460px] max-h-[85vh] bg-neutral-950/98 backdrop-blur-2xl border-t sm:border border-neutral-800 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden text-neutral-100 select-text pointer-events-auto animate-in slide-in-from-bottom duration-300 sm:animate-slide-in-right"
        aria-label="İnşaat Hattı Detay Paneli"
      >
        {/* Mobile handle */}
        <div onClick={onClose} className="sm:hidden flex items-center justify-center py-2 shrink-0 cursor-pointer">
          <div className="w-12 h-1.5 bg-neutral-700 hover:bg-neutral-600 rounded-full transition-colors" />
        </div>

        {/* Header */}
        <div className="px-4 sm:px-5 pt-1 sm:pt-4 pb-4 border-b border-neutral-800 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span
                style={{ backgroundColor: line.color }}
                className="px-2.5 py-1 rounded-xl text-white text-xs font-black tracking-wider uppercase shadow-lg flex items-center gap-1.5 border border-white/20"
              >
                <Train className="w-3.5 h-3.5" />
                <span>{line.code}</span>
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5">
                <HardHat className="w-3.5 h-3.5" />
                <span>{line.statusText}</span>
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white font-heading leading-tight">{line.name}</h2>
            <p className="text-[11px] text-neutral-400 mt-1 font-mono">
              {line.lengthKm} km • {line.stationCount} istasyon • {line.authority}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-neutral-800/80 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors border border-neutral-700/60 shrink-0 cursor-pointer"
            title="Paneli Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {/* Progress */}
          {progress !== undefined && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-3.5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-neutral-400">Fiziki ilerleme</span>
                <span className="font-mono font-bold text-white">%{progress}</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-950 overflow-hidden border border-neutral-800">
                <div style={{ width: `${progress}%` }} className="h-full rounded-full bg-amber-400" />
              </div>
              {(line.progressAsOf || line.progressSource) && (
                <p className="text-[10px] text-neutral-500 mt-2">
                  {[line.progressAsOf, line.progressSource && `Kaynak: ${line.progressSource}`].filter(Boolean).join(' • ')}
                </p>
              )}
            </div>
          )}

          {/* Progress details link */}
          {line.progressDetailsUrl && (
            <a
              href={line.progressDetailsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 p-3.5 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-amber-200">İlerleme detayları</p>
                <p className="text-[11px] text-neutral-400 truncate">
                  Aylık ilerleme ve şantiye durumu için metrometre.com'a göz atın
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-amber-300 shrink-0" />
            </a>
          )}

          {/* Contractor & tender */}
          {line.contractor && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-1.5">
                <Building className="w-3.5 h-3.5" />
                <span>Yüklenici</span>
              </div>
              <p className="text-sm font-semibold text-white">{line.contractor}</p>
              {(line.tenderDate || line.tenderAmount) && (
                <p className="text-[11px] text-neutral-400 mt-1">
                  İhale: {[line.tenderDate, line.tenderAmount].filter(Boolean).join(' · ')}
                </p>
              )}
            </div>
          )}

          {/* Collapsible line chronology */}
          {line.chronology && line.chronology.length > 0 && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 overflow-hidden">
              <button
                type="button"
                onClick={() => setIsChronologyOpen((v) => !v)}
                aria-expanded={isChronologyOpen}
                className="w-full flex items-center justify-between gap-2 p-3.5 text-left hover:bg-neutral-800/40 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral-200">
                  <History className="w-3.5 h-3.5 text-amber-300" />
                  Hat Kronolojisi
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-400 transition-transform ${isChronologyOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isChronologyOpen && (
                <ol className="px-3.5 pb-3.5 space-y-3 border-t border-neutral-800 pt-3">
                  {line.chronology.map((item, i) => (
                    <li key={i} className="relative pl-4">
                      <span
                        style={{ backgroundColor: line.color }}
                        className="absolute left-0 top-1.5 w-2 h-2 rounded-full"
                      />
                      <p className="text-[11px] font-mono font-bold text-amber-300">{item.date}</p>
                      <p className="text-xs text-neutral-200 leading-snug mt-0.5">{item.text}</p>
                      <p className="text-[10px] text-neutral-500 mt-1 flex flex-wrap gap-x-2 gap-y-0.5">
                        <span>Kaynak:</span>
                        {item.sources.map((s, j) => (
                          <a
                            key={j}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-neutral-600 hover:text-neutral-300"
                          >
                            {s.label}
                          </a>
                        ))}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
