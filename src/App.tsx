import React, { useCallback, useEffect, useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { Header } from './components/Header';
import { Workbench, type WorkbenchActionRef } from './components/Workbench';
import { InteractiveSections } from './components/InteractiveSections';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ShortcutsModal } from './components/ShortcutsModal';
import {
  clearRecentScans,
  loadRecentScans,
  saveRecentScan,
  type RecentScanItem,
} from './utils/history';
import type { SampleSpecimenKey } from './utils/samples';
import { resolveRouteConfig } from './routes';

const THEME_STORAGE_KEY = 'pfx_theme_v2';

function readInitialTheme(): 'light' | 'dark' {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return 'light';
  }
  try {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const activePath =
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const route = resolveRouteConfig(activePath);
  const isId = route.lang === 'id';

  const [theme, setTheme] = useState<'light' | 'dark'>(readInitialTheme);
  const [recentScans, setRecentScans] = useState<RecentScanItem[]>(() => loadRecentScans());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const workbenchRef = useRef<WorkbenchActionRef | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore private browsing storage error
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Global hotkeys: 'T' for theme, '?' for shortcuts, Escape to dismiss
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName || '';
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        setIsHistoryOpen(false);
        setIsShortcutsOpen(false);
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key.toLowerCase() === 't') {
          e.preventDefault();
          toggleTheme();
        } else if (e.key === '?') {
          e.preventDefault();
          setIsShortcutsOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTheme]);

  const handleRecordExport = useCallback((entry: RecentScanItem) => {
    setRecentScans((prev) => saveRecentScan(prev, entry));
  }, []);

  const handleClearHistory = useCallback(() => {
    clearRecentScans();
    setRecentScans([]);
  }, []);

  const scrollToWorkbench = () => {
    document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectSpecimen = useCallback((key: SampleSpecimenKey) => {
    workbenchRef.current?.loadSpecimen(key);
    scrollToWorkbench();
  }, []);

  const handleRestoreScan = useCallback((entry: RecentScanItem) => {
    workbenchRef.current?.restoreSavedScan(entry);
    scrollToWorkbench();
  }, []);

  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col antialiased selection:bg-primary/20 selection:text-foreground">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        recentCount={recentScans.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        lang={route.lang}
      />

      <main
        onDragEnter={(event) => {
          if (event.dataTransfer.types.includes('Files')) {
            event.preventDefault();
            setIsDraggingImage(true);
          }
        }}
        onDragOver={(event) => {
          if (event.dataTransfer.types.includes('Files')) {
            event.preventDefault();
            event.dataTransfer.dropEffect = 'copy';
            setIsDraggingImage(true);
          }
        }}
        onDragLeave={(event) => {
          if (
            event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget)
          ) {
            return;
          }
          setIsDraggingImage(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setIsDraggingImage(false);
          const file = event.dataTransfer.files[0];
          if (file) workbenchRef.current?.loadFile(file);
        }}
        className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 flex-1 py-4 sm:py-6"
      >
        <div className="mx-auto mb-5 max-w-4xl text-center sm:mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {route.eyebrow}
          </p>
          <h1 className="mx-auto max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {route.h1}
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
            {route.heroLead}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            aria-label={isId ? 'Pilih gambar untuk diluruskan' : 'Choose an image to straighten'}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) workbenchRef.current?.loadFile(file);
              event.target.value = '';
            }}
          />
          <div
            role="button"
            tabIndex={0}
            aria-label={
              isId
                ? 'Letakkan gambar di sini atau klik untuk memilih file'
                : 'Drop an image here or choose a file to upload'
            }
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`mx-auto mt-4 flex w-full max-w-3xl cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-3 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-row sm:gap-3 sm:px-5 sm:py-3 sm:text-left ${
              isDraggingImage
                ? 'border-primary bg-primary/5 shadow-md ring-4 ring-primary/10'
                : 'border-border/80 bg-surface hover:border-primary/60 hover:bg-well hover:shadow-xs'
            }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UploadCloud className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-foreground">
                {isId
                  ? 'Letakkan foto di sini atau klik untuk unggah'
                  : 'Drop your image here or click to upload'}
              </span>
              <span className="block text-xs text-muted">
                {isId
                  ? 'Mendukung JPG, PNG, WebP · Tempel dari clipboard (Ctrl+V)'
                  : 'Supports JPG, PNG, WebP · Paste from clipboard (Ctrl+V)'}
              </span>
              {isDraggingImage && (
                <span className="mt-1 block text-xs font-semibold text-primary" aria-live="polite">
                  {isId ? 'Lepaskan gambar untuk membuka' : 'Drop the image to open it'}
                </span>
              )}
            </span>
          </div>
        </div>
        <Workbench
          actionRef={workbenchRef}
          onRecordExport={handleRecordExport}
          initialSpecimen={route.sampleKey}
          initialMode={route.initialMode ?? 'corners'}
        />

        <InteractiveSections onSelectSpecimen={handleSelectSpecimen} route={route} />
      </main>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        scans={recentScans}
        onRestore={handleRestoreScan}
        onClear={handleClearHistory}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}
