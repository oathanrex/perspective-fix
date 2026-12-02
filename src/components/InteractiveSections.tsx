import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Codepen,
  Coffee,
  ExternalLink,
  Github,
  Globe,
  Heart,
  Lock,
  Rss,
  SlidersHorizontal,
  Sparkles,
  Youtube,
} from 'lucide-react';
import {
  PERSPECTIVE_ROUTES,
  getRouteHref,
  type PerspectiveRouteConfig,
} from '../routes';
import { SAMPLE_SPECIMENS, type SampleSpecimenKey } from '../utils/samples';

interface InteractiveSectionsProps {
  onSelectSpecimen: (key: SampleSpecimenKey) => void;
  route: PerspectiveRouteConfig;
}

export const InteractiveSections: React.FC<InteractiveSectionsProps> = ({
  onSelectSpecimen,
  route,
}) => {
  const defaultFaqId = route.faqs[0]?.id ?? '';
  const [openFaqId, setOpenFaqId] = useState<string>(defaultFaqId);

  useEffect(() => {
    setOpenFaqId(route.faqs[0]?.id ?? '');
  }, [route.routePath, route.faqs]);

  const isId = route.lang === 'id';
  const baseUrl = import.meta.env.BASE_URL;

  const pillars = isId
    ? [
        {
          icon: Sparkles,
          title: 'Homografi Sub-Piksel',
          body: 'Mengoreksi distorsi perspektif trapesium dengan transformasi projektif 8 derajat kebebasan agar tepi dokumen kembali sejajar.',
        },
        {
          icon: SlidersHorizontal,
          title: 'Pencahayaan Adaptif',
          body: 'Menyeimbangkan bayangan meja dan lampu ruangan sambil menjaga tulisan pena, stabilo, serta tanda tangan tetap kontras.',
        },
        {
          icon: Lock,
          title: '100% Lokal di Browser',
          body: 'Seluruh proses berjalan langsung di browser perangkat Anda. Kontrak, KTP, dan struk rahasia tidak pernah meninggalkan perangkat.',
        },
      ]
    : [
        {
          icon: Sparkles,
          title: 'Sub-Pixel Homography',
          body: 'Corrects trapezoidal keystone distortion with an 8-degree-of-freedom projective warp, restoring true parallel lines and razor-sharp text.',
        },
        {
          icon: SlidersHorizontal,
          title: 'Adaptive Illumination',
          body: 'Balances uneven desk shadows and dim room lighting while keeping signatures, highlighter marks, and handwritten ink clear.',
        },
        {
          icon: Lock,
          title: '100% Local in Your Browser',
          body: 'All image processing runs inside local browser memory—never uploaded to servers. Ideal for receipts, IDs, and private contracts.',
        },
      ];

  return (
    <div className="mt-14 space-y-16 max-w-7xl mx-auto pb-12">
      {/* 3 Pillars */}
      <section id="features" aria-labelledby="features-heading" className="pt-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            id="features-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            {isId
              ? 'Dirancang untuk Presisi & Privasi Total'
              : 'Built for precision, engineered for privacy'}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {isId
              ? 'Kemampuan pemindaian dokumen setara scanner langsung dari browser Anda.'
              : 'Dedicated document-scanning geometry right inside your web browser.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 rounded-2xl border border-border/70 bg-surface shadow-xs flex flex-col"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <pillar.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Specimen Loader */}
      <section aria-labelledby="examples-heading" className="pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2
            id="examples-heading"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {isId ? 'Coba Contoh Gambar Langsung' : 'Explore live specimens'}
          </h2>
          <span className="text-xs text-muted">
            {isId
              ? 'Klik skenario untuk langsung memuat ke editor'
              : 'Click any scenario to load into editor'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SAMPLE_SPECIMENS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectSpecimen(item.key)}
              className="p-3.5 rounded-xl border border-border/70 bg-surface hover:bg-well hover:border-primary/50 text-left transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <span className="text-xs font-semibold text-foreground block group-hover:text-primary transition-colors">
                  {item.label}
                </span>
                <span className="text-[11px] text-muted line-clamp-1 mt-0.5">
                  {item.recommendedFilter} preset
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1 text-[11px] text-primary font-medium">
                <span>{isId ? 'Muat' : 'Load'}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Scenario-Specific 4-Step Workflow */}
      <section aria-labelledby="how-it-works-heading" className="pt-2">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2
            id="how-it-works-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground"
          >
            {route.howItWorksHeading}
          </h2>
          {route.howItWorksSubheading && (
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {route.howItWorksSubheading}
            </p>
          )}
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {route.steps.map((step, index) => (
            <li
              key={step.title}
              className="p-5 rounded-2xl border border-border/70 bg-surface"
            >
              <span className="text-xs font-semibold tracking-widest text-primary">
                {isId ? `LANGKAH 0${index + 1}` : `STEP 0${index + 1}`}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Consolidated Deep Guide (Unique per route — no repetitive blocks) */}
      <section aria-labelledby="perspective-heading" className="max-w-4xl mx-auto space-y-6">
        <div>
          <h2
            id="perspective-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground"
          >
            {route.guideHeading}
          </h2>
          {route.guideParagraphs.map((para) => (
            <p
              key={para}
              className="mt-3 text-sm text-muted leading-relaxed"
            >
              {para}
            </p>
          ))}
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {route.guideBullets.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-2.5 p-4 rounded-xl border border-border/70 bg-surface text-sm text-foreground"
            >
              <img
                src={`${baseUrl}check-circle.svg`}
                alt=""
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>
                <strong className="font-semibold block">{item.title}</strong>
                <span className="mt-1 block text-xs text-muted leading-relaxed">
                  {item.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Specialized Static Tool Spokes & Language Links (Internal Link Graph) */}
      <section aria-labelledby="workflows-heading" className="pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2
              id="workflows-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              {isId
                ? 'Preset Khusus & Versi Bahasa'
                : 'Dedicated Straightening Workflows & Languages'}
            </h2>
            <p className="mt-1 text-xs text-muted">
              {isId
                ? 'Halaman khusus dengan rasio dan filter otomatis untuk tiap jenis foto.'
                : 'Pre-configured routes with optimal aspect ratio and contrast presets built in.'}
            </p>
          </div>
          <a
            href={getRouteHref(route.lang === 'id' ? '' : 'id', baseUrl)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
          >
            <Globe className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>
              {route.lang === 'id' ? 'Open English Edition' : 'Buka Versi Bahasa Indonesia'}
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PERSPECTIVE_ROUTES.map((item) => {
            const isActive = item.routePath === route.routePath;
            return (
              <a
                key={item.routePath}
                href={getRouteHref(item.slug, baseUrl)}
                aria-current={isActive ? 'page' : undefined}
                className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                  isActive
                    ? 'border-primary/60 bg-primary/5'
                    : 'border-border/70 bg-surface hover:border-primary/50 hover:bg-well'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground truncate">
                      {item.navLabel}
                    </span>
                    {item.navBadge && (
                      <span className="rounded-full bg-well px-2 py-0.5 text-[10px] font-mono font-medium text-muted shrink-0">
                        {item.navBadge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted line-clamp-2">
                    {item.cardSummary}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-primary shrink-0"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* Clean FAQ Accordion — ALL answers stay mounted in DOM for static HTML crawlers */}
      <section id="faq" aria-labelledby="faq-heading" className="max-w-3xl mx-auto pt-4">
        <div className="text-center mb-6">
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground"
          >
            {route.faqHeading}
          </h2>
        </div>

        <div className="rounded-2xl border border-border/70 bg-surface divide-y divide-border/60 overflow-hidden shadow-xs">
          {route.faqs.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-btn-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-well/50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className={
                    isOpen
                      ? 'px-5 pb-4 text-xs sm:text-sm text-muted leading-relaxed'
                      : 'hidden px-5 pb-4 text-xs sm:text-sm text-muted leading-relaxed'
                  }
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-border/70 py-8 text-xs text-muted">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <img
              src={`${baseUrl}perspectivefix-mark.svg`}
              alt=""
              aria-hidden="true"
              className="h-8 w-8"
            />
            <span className="text-sm font-semibold text-foreground">
              PerspectiveFix
            </span>
          </div>

          <p className="mt-3 max-w-lg leading-relaxed">
            {isId
              ? 'Alat pelurus foto & scan dokumen online gratis. Gambar diproses 100% lokal di browser Anda.'
              : 'Free online perspective correction tool. Your images never leave your browser.'}
          </p>

          <nav
            aria-label="Social links"
            className="mt-5 flex items-center justify-center gap-3"
          >
            <a
              href="https://github.com/oathanrex"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Oathan Rex on GitHub"
              title="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Github className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href="https://youtube.com/@oathanrex"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Oathan Rex on YouTube"
              title="YouTube"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Youtube className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href="https://codepen.io/OathanRex"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Oathan Rex on CodePen"
              title="CodePen"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Codepen className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href="https://oathanrex.blogspot.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Oathan Rex Blog"
              title="Blog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Rss className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </nav>

          <a
            href="https://www.buymeacoffee.com/oathanrex"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#ffdd00] px-4 font-semibold text-black transition-transform hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Coffee className="h-[18px] w-[18px]" aria-hidden="true" />
            Support this project
          </a>

          <p className="mt-5">
            Looking for more tools? Visit{' '}
            <a
              href="https://perspectivefix.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              perspectivefix.app
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            {' · Made with '}
            <Heart
              className="inline h-3 w-3 fill-current text-rose-500"
              aria-label="love"
            />
            {' by '}
            <a
              href="https://oathanrex.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary"
            >
              OathanRex
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};
