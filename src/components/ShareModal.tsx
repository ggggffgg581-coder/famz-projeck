import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Printer, X } from 'lucide-react';
import { PRODUCTION_INFO } from '../data/shotData';
import { downloadShotDesignerPdf } from '../utils/exportPdf';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShareModal({ open, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!open) return null;

  const currentOrigin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const isDevOrigin = currentOrigin.includes('ais-dev-');
  const shareUrl = isDevOrigin
    ? PRODUCTION_INFO.publicShareUrl
    : currentOrigin || PRODUCTION_INFO.publicShareUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.getElementById('share-url-input') as HTMLInputElement | null;
      if (input) {
        input.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    }
  };

  const handleDownloadPdf = () => {
    setDownloading(true);
    setTimeout(() => {
      try {
        downloadShotDesignerPdf({ dayFilter: 0, includeLightingSound: true });
      } finally {
        setDownloading(false);
      }
    }, 30);
  };

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => window.print(), 150);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="share-modal-title"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Link Publik & Dokumen Offline
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bisa diakses siapa saja lewat browser atau diunduh sebagai PDF untuk kru lapangan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Share URL copy box */}
        <div className="mt-5">
          <label
            htmlFor="share-url-input"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Link Web Publik (bisa dibuka semua kru)
          </label>
          <div className="flex items-center gap-2">
            <input
              id="share-url-input"
              type="text"
              readOnly
              value={shareUrl}
              onClick={(e) => (e.target as HTMLInputElement).select()}
              className="w-full px-3 py-2 text-xs sm:text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Instructions for Google Drive */}
        <div className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-lg p-4">
          <p className="font-medium text-slate-900 dark:text-slate-100">
            Agar diklik dari Google Drive langsung terbuka tanpa aplikasi tambahan:
          </p>
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm leading-relaxed">
            <li>
              Jangan unggah file <code className="font-mono">.html</code> ke Drive (HP sering meminta HTML Viewer).
            </li>
            <li>
              Tempel link di atas ke dalam <strong>Google Docs / Google Sheets</strong> jadwal syuting di Drive, atau di kolom <strong>Deskripsi folder</strong> Google Drive.
            </li>
            <li>
              Untuk akses offline di lokasi syuting atau disimpan di Drive, unduh file <strong>PDF Lengkap</strong> di bawah.
            </li>
          </ol>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Tab baru</span>
            </a>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak</span>
            </button>
          </div>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{downloading ? 'Menyiapkan PDF...' : 'Unduh PDF Lengkap'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
