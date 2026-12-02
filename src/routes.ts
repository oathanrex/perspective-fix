import type { SampleSpecimenKey } from './utils/samples';

export interface RouteFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RouteStepItem {
  title: string;
  description: string;
}

export interface PerspectiveRouteConfig {
  slug: string;
  routePath: string;
  lang: 'en' | 'id';
  navLabel: string;
  navBadge?: string;
  cardSummary: string;
  title: string;
  description: string;
  appName: string;
  appCategory: string;
  eyebrow: string;
  h1: string;
  heroLead: string;
  sampleKey: SampleSpecimenKey;
  initialMode?: 'corners' | 'horizon';
  howItWorksHeading: string;
  howItWorksSubheading?: string;
  steps: readonly RouteStepItem[];
  guideHeading: string;
  guideParagraphs: readonly string[];
  guideBullets: readonly { title: string; detail: string }[];
  faqHeading: string;
  faqs: readonly RouteFaqItem[];
  isLanguageAlternate?: boolean;
}

export const SITE_ORIGIN = 'https://oathanrex.github.io/perspective-fix';

export const PERSPECTIVE_ROUTES: readonly PerspectiveRouteConfig[] = [
  {
    slug: '',
    routePath: '/',
    lang: 'en',
    navLabel: 'Image Straightener',
    cardSummary: 'Auto-level tilted photos or flatten skewed scans in 1 click.',
    title: 'Straighten Image Online Free – Auto-Level & Flatten Photos',
    description:
      'Straighten tilted photos, level crooked horizons, and flatten skewed scans in 1 click. Use the Auto-Level angle slider or 4-corner tool in your browser—no uploads.',
    appName: 'PerspectiveFix Online Image Straightener',
    appCategory: 'MultimediaApplication',
    eyebrow: 'Free · Private · Horizon & 4-Corner Straightener',
    h1: 'Straighten Tilted Photos & Images Online Free',
    heroLead:
      'Level crooked horizons with a -45° to +45° slider or flatten skewed documents with 4-corner warp directly in your browser—1 click, zero uploads, no watermarks.',
    sampleKey: 'receipt',
    initialMode: 'corners',
    howItWorksHeading: 'How Image Straightening Works',
    howItWorksSubheading:
      'Choose Horizon Tilt for simple rotation leveling or 4-Corner Warp to remove trapezoidal skew on documents.',
    steps: [
      { title: 'Upload or Paste', description: 'Drop a JPG, PNG, or WebP photo, paste screenshots with Ctrl+V, or open a sample.' },
      { title: 'Auto-Level or Snap Corners', description: 'Click Auto-Level / drag the Horizon angle slider, or snap 4 corners onto document edges.' },
      { title: 'Pick Filter & Ratio', description: 'Apply Photo, Document, B&W Ink, or Whiteboard clarity with Free, A4, or 16:9 ratios.' },
      { title: 'Save at Full Quality', description: 'Copy to clipboard or export a clean, watermark-free PNG, JPG, or WebP file.' },
    ],
    guideHeading: 'Why Tilt & Keystone Distortion Happen—and How Flattening Fixes Them',
    guideParagraphs: [
      'Whenever your phone or camera is not held parallel to a desk, wall, or book page, rectangular objects deform into trapezoids. Near edges look wider while far edges pinch inward, leaving printed text skewed and lines hard to read.',
      'Simple cropping trims outer edges without changing the underlying geometry. PerspectiveFix computes an 8-degree-of-freedom projective homography from your four corner markers, warping slanted pixels back onto a crisp rectangular grid locally in browser memory.',
    ],
    guideBullets: [
      {
        title: 'Auto-Snap & Micro Loupe Handles',
        detail: 'Detect bright document boundaries in one click, then refine TL/TR/BR/BL placement smoothly down to individual pixels.',
      },
      {
        title: 'Scanner-Grade Output Modes',
        detail: 'Adaptive contrast options boost faint receipt ink, clear whiteboard glare, or preserve natural color for architectural shots.',
      },
      {
        title: 'Split Curtain & Quick Peek',
        detail: 'Compare before/after alignment side-by-side, via interactive curtain slider, or by holding Spacebar to peek at the original.',
      },
    ],
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        id: 'free',
        question: 'Is this online image straightener really free?',
        answer:
          'Yes, PerspectiveFix is 100% free with no sign-ups, daily scan limits, or watermarks added to your downloaded images.',
      },
      {
        id: 'privacy',
        question: 'Do I need to upload my private photos to a server?',
        answer:
          'No. All image decoding, perspective warping, and filtering happen locally inside your browser. Your contracts, receipts, and personal notes never leave your device.',
      },
      {
        id: 'mobile',
        question: 'Can I straighten photos on my mobile phone?',
        answer:
          'Yes. PerspectiveFix works directly in modern Android and iOS browsers with touch-friendly corner handles and full-resolution export.',
      },
      {
        id: 'formats',
        question: 'Which image formats are supported?',
        answer:
          'You can open JPG, PNG, WebP, and common browser image formats—or paste screenshots directly from clipboard (Ctrl+V / Cmd+V)—and export as PNG, JPG, or WebP.',
      },
      {
        id: 'homography',
        question: 'How does straightening and flattening actually work?',
        answer:
          'From your four corner handles (TL, TR, BR, BL), PerspectiveFix builds a projective transformation matrix that maps the skewed quadrilateral onto a flat rectangle with parallel edges.',
      },
      {
        id: 'crop',
        question: 'Why is this better than normal photo cropping?',
        answer:
          'Cropping only slices a rectangular box around a tilted object. Geometric warping stretches and aligns slanted lines so text rows sit level and natural proportions are restored.',
      },
      {
        id: 'limits',
        question: 'Is there a limit to how many photos I can flatten?',
        answer:
          'No. Because your device processes every pixel directly instead of queueing on remote servers, you can straighten as many photos and scans as you need.',
      },
    ],
  },
  {
    slug: 'id',
    routePath: '/id/',
    lang: 'id',
    navLabel: 'Bahasa Indonesia',
    navBadge: 'ID',
    cardSummary: 'Meluruskan foto yang miring, KTP, struk, dan scan dokumen dalam Bahasa Indonesia.',
    isLanguageAlternate: true,
    title: 'Cara Meluruskan Foto yang Miring di HP Online Gratis | PerspectiveFix',
    description:
      'Cara meluruskan foto yang miring di HP dan laptop tanpa aplikasi. Luruskan foto KTP, tugas kuliah, struk, dan scan dokumen 100% gratis & privat di browser.',
    appName: 'PerspectiveFix – Pelurus Foto & Dokumen Online',
    appCategory: 'MultimediaApplication',
    eyebrow: 'Gratis · Privat · Tanpa Aplikasi di HP & PC',
    h1: 'Cara Meluruskan Foto yang Miring Online Gratis (KTP, Dokumen & Foto)',
    heroLead:
      'Memotret KTP, tugas kuliah, struk, atau horizon yang miring dari HP? Luruskan gambar otomatis memakai slider Horizon Tilt atau 4 titik sudut langsung di browser—tanpa install aplikasi & tanpa upload server.',
    sampleKey: 'contract',
    initialMode: 'corners',
    howItWorksHeading: 'Cara Meluruskan Foto yang Miring di HP Tanpa Aplikasi',
    howItWorksSubheading:
      'Pilih Horizon Tilt untuk putar derajat presisi, atau 4-Corner untuk meratakan dokumen miring dari samping.',
    steps: [
      { title: 'Pilih atau Tempel Foto', description: 'Unggah JPG, PNG, WebP dari galeri HP, tempel (Ctrl+V), atau uji dengan contoh gambar.' },
      { title: 'Auto-Level atau Atur 4 Sudut', description: 'Tekan Auto-Level untuk foto miring, atau geser titik TL, TR, BR, BL ke pojok KTP/kertas.' },
      { title: 'Pilih Filter & Rasio', description: 'Gunakan mode Document, B&W Ink, Whiteboard, atau Photo dengan rasio A4, Letter, maupun Free Aspect.' },
      { title: 'Unduh Hasil Jernih', description: 'Salin atau simpan gambar PNG, JPG, dan WebP beresolusi penuh tanpa watermark.' },
    ],
    guideHeading: 'Cara Meluruskan Foto KTP, Tugas & Dokumen Miring Secara Privat',
    guideParagraphs: [
      'Banyak pengguna mencari cara meluruskan foto yang miring di HP untuk merapikan foto KTP, kartu keluarga, catatan kuliah, atau lembar kerja agar mudah dibaca dan lolos unggahan portal online. Aplikasi scanner pihak ketiga sering memaksa login atau mengunggah berkas sensitif ke cloud.',
      'PerspectiveFix menghitung transformasi homografi dan rotasi anti-potong langsung di memori browser HP Android, iPhone, maupun laptop Anda—sehingga garis kertas yang tadinya berbentuk trapesium kembali sejajar rapi dengan privasi 100% terjaga.',
    ],
    guideBullets: [
      {
        title: '100% Privat di Browser',
        detail: 'Semua proses berlangsung di perangkat Anda sendiri. Foto KTP, kontrak, struk bank, atau catatan pribadi tidak pernah dikirim ke server.',
      },
      {
        title: 'Tajamkan Tinta & Hilangkan Bayangan',
        detail: 'Mode Document dan B&W Ink membersihkan bayangan lampu ruangan agar teks tetap jelas dan mudah dibaca OCR.',
      },
      {
        title: 'Cepat di HP & Desktop',
        detail: 'Berjalan ringan di browser Chrome/Safari HP Android, iPhone, maupun laptop dengan pratinjau langsung.',
      },
    ],
    faqHeading: 'Pertanyaan Umum (FAQ)',
    faqs: [
      {
        id: 'free-id',
        question: 'Apakah alat meluruskan foto online ini benar-benar gratis?',
        answer:
          'Ya, PerspectiveFix 100% gratis tanpa langganan, tanpa batas harian, dan hasil unduhan bebas dari watermark.',
      },
      {
        id: 'privacy-id',
        question: 'Apakah foto dokumen pribadi saya diupload ke server?',
        answer:
          'Tidak. Seluruh pemrosesan gambar dijalankan secara lokal di browser perangkat Anda. File Anda tidak pernah dikirim atau disimpan di server eksternal.',
      },
      {
        id: 'how-id',
        question: 'Bagaimana cara meluruskan foto yang miring di HP Android atau iPhone?',
        answer:
          'Buka halaman ini di browser HP, unggah foto yang ingin diratakan, geser keempat pegangan sudut (TL, TR, BR, BL) memakai jari Anda, lalu tekan Download.',
      },
      {
        id: 'format-id',
        question: 'Format gambar apa saja yang didukung?',
        answer:
          'Anda bisa memasukkan file JPG, PNG, maupun WebP, serta menyalin-tempel tangkapan layar via Ctrl+V, lalu mengekspor hasilnya sebagai PNG, JPG, atau WebP.',
      },
      {
        id: 'crop-id',
        question: 'Apa bedanya pelurusan perspektif dengan fitur crop biasa?',
        answer:
          'Crop hanya memotong area persegi tanpa mengubah kemiringan isi gambar. Pelurusan perspektif menarik setiap sudut bidang miring sehingga baris tulisan menjadi rata dan sejajar kembali.',
      },
      {
        id: 'usecase-id',
        question: 'Cocok untuk meluruskan gambar apa saja?',
        answer:
          'Sangat cocok untuk foto KTP, kartu identitas, scan dokumen A4, struk belanja, halaman buku kuliah, papan tulis rapat (whiteboard), poster, hingga horizon foto pemandangan.',
      },
      {
        id: 'ktp-id',
        question: 'Apakah aman meluruskan foto KTP atau kartu identitas di sini?',
        answer:
          'Aman. Tidak ada gambar yang dikirim ke server atau cloud; semua pemrosesan terjadi 100% lokal di perangkat Anda sehingga data sensitif tetap berada di browser Anda sendiri.',
      },
    ],
  },
  {
    slug: 'horizon-straightener',
    routePath: '/horizon-straightener/',
    lang: 'en',
    navLabel: 'Horizon & Angle',
    navBadge: '-45°..+45°',
    cardSummary: 'Level tilted horizons and crooked photos in 1 click with an exact degree slider.',
    title: 'Horizon & Photo Angle Straightener Online Free | PerspectiveFix',
    description:
      'Straighten crooked horizons and tilted photos online for free with Auto-Level or a precision -45° to +45° slider. Auto-crops clean edges locally in your browser.',
    appName: 'PerspectiveFix Horizon Straightener',
    appCategory: 'MultimediaApplication',
    eyebrow: 'Horizon Tilt Mode · 1-Click Auto-Level · Natural Photo',
    h1: 'Level Crooked Horizons & Straighten Tilted Photos in 1 Click',
    heroLead:
      'Shot a landscape, portrait, or building photo slightly crooked? Click Auto-Level or drag the -45° to +45° precision angle slider to straighten your image without empty border triangles.',
    sampleKey: 'architecture',
    initialMode: 'horizon',
    howItWorksHeading: 'How to Level a Crooked Photo in Seconds',
    steps: [
      { title: 'Open Any Photo', description: 'Drop a JPG, PNG, or WebP shot or paste an image directly from clipboard (Ctrl+V).' },
      { title: 'Click Auto-Level', description: 'Detect the dominant horizon line automatically in milliseconds, ready for fine adjustments.' },
      { title: 'Fine-Tune Angle Slider', description: 'Dial in -45.0° to +45.0° in 0.1° increments while auto-inscribed cropping avoids blank margins.' },
      { title: 'Save Full Quality', description: 'Compare before and after with Split Curtain and download clean PNG, JPG, or WebP.' },
    ],
    guideHeading: 'Why Auto-Inscribed Rotation Beats Manual Guessing',
    guideParagraphs: [
      'Rotating a tilted photo by 3° or 5° normally leaves ugly triangular gaps along every edge—forcing you into a second manual crop step that cuts off more framing than necessary.',
      'PerspectiveFix computes the largest aspect-preserving rectangle strictly inside your rotated frame automatically, keeping original natural color in Photo mode while straightening the horizon cleanly.',
    ],
    guideBullets: [
      {
        title: '0.1° Sub-Degree Control',
        detail: 'Fine-tune subtle ocean horizons, tabletop shots, and street photography tilt cleanly down to tenths of a degree.',
      },
      {
        title: 'Automatic Zero-Gap Crop',
        detail: 'Every rotation step continuously inscribes cleanly inside image boundaries so no white or black edge wedges appear.',
      },
      {
        title: 'Switch to 4-Corner Anytime',
        detail: 'Need to fix both horizon slant and upward lens convergence? Switch to 4-Corner mode in one click.',
      },
    ],
    faqHeading: 'Horizon & rotation straightening FAQ',
    faqs: [
      {
        id: 'hz-auto',
        question: 'How does 1-click Auto-Level detect tilt automatically?',
        answer:
          'Auto-Level analyzes edge orientation projections across the photo to identify the dominant horizontal or vertical tilt angle and levels it cleanly.',
      },
      {
        id: 'hz-borders',
        question: 'Will rotating a photo leave black or transparent corner gaps?',
        answer:
          'No. PerspectiveFix automatically inscribes the rotated crop strictly inside your image boundaries so exported files have full-bleed corners.',
      },
      {
        id: 'hz-range',
        question: 'What angle range does the Horizon Tilt slider support?',
        answer:
          'You can fine-tune angles continuously from -45.0° to +45.0° in 0.1° steps, plus use the 90° rotate button for sideways photos.',
      },
      {
        id: 'hz-privacy',
        question: 'Are personal photos uploaded to rotate them?',
        answer:
          'No. Every rotation and export happens locally in your browser with zero file uploads.',
      },
    ],
  },
  {
    slug: 'straighten-id-card',
    routePath: '/straighten-id-card/',
    lang: 'en',
    navLabel: 'ID Cards & Passports',
    navBadge: '100% Local',
    cardSummary: 'Straighten driver licenses, passports, and KTP scans with zero server uploads.',
    title: 'Straighten ID Card, Passport & License Photo Free | PerspectiveFix',
    description:
      'Straighten angled ID cards, passports, driver licenses, and KTP photos online for free. 100% private local browser processing—sensitive IDs never leave your device.',
    appName: 'PerspectiveFix ID Card & Passport Straightener',
    appCategory: 'UtilitiesApplication',
    eyebrow: 'ID & Passport Preset · 100% Offline Browser Privacy',
    h1: 'Straighten ID Cards, Passports & Licenses Privately in Your Browser',
    heroLead:
      'Need a crisp, flat front/back photo of a passport, driver license, or national ID for a verification form without trusting random servers? Deskew cards locally in seconds.',
    sampleKey: 'contract',
    initialMode: 'corners',
    howItWorksHeading: 'How to Straighten an ID Card Photo Safely',
    steps: [
      { title: 'Drop Your Card Photo', description: 'Place your ID on a plain darker desk surface and open the JPG, PNG, or WebP photo here.' },
      { title: 'Snap Card Corners', description: 'Drag TL, TR, BR, and BL handles tightly onto the four corners of the ID card or passport page.' },
      { title: 'Choose Photo or Document', description: 'Use Photo mode to preserve holograms and portrait colors, or Document mode for crisp card text.' },
      { title: 'Export Clean Scan', description: 'Save clean PNG or JPG ready for KYC verification, banking apps, or travel portals.' },
    ],
    guideHeading: 'Why Local-Only Processing Matters for Passports & ID Cards',
    guideParagraphs: [
      'Uploading government IDs, driver licenses, or tax cards to cloud image converters exposes sensitive identity numbers and biometric photos to third-party servers.',
      'PerspectiveFix executes all corner alignment and pixel rectification strictly inside your browser tab—meaning your ID card photo never travels over the internet, making it safe for sensitive verification uploads.',
    ],
    guideBullets: [
      {
        title: 'Zero Server Transmission',
        detail: 'Inspect your browser network tab anytime: zero image bytes are ever sent to remote backends.',
      },
      {
        title: 'Preserve Holograms & Portraits',
        detail: 'Use Natural Photo filter for color IDs or Document mode when portals ask for high-contrast legible serial numbers.',
      },
      {
        title: 'No Watermarks or Distortion',
        detail: 'Keep Free Aspect or 1:1 / Card proportions cleanly without adding stamps over barcode zones.',
      },
    ],
    faqHeading: 'ID card & passport straightening FAQ',
    faqs: [
      {
        id: 'id-safe',
        question: 'Is it safe to straighten sensitive passports and IDs here?',
        answer:
          'Yes. PerspectiveFix runs entirely inside your local browser memory with no backend servers, accounts, or file uploads.',
      },
      {
        id: 'id-glare',
        question: 'How do I reduce plastic lamination glare when photographing an ID?',
        answer:
          'Turn off camera flash and shoot slightly from the side where overhead glare disappears—PerspectiveFix will flatten the angled shot cleanly afterward.',
      },
      {
        id: 'id-mode',
        question: 'Should I use Photo mode or Document mode for an ID card?',
        answer:
          'Choose Photo mode if the verification portal requires natural skin tones and security holograms, or Document mode for high-contrast black-and-white scans.',
      },
      {
        id: 'id-aspect',
        question: 'Which aspect ratio works best for ID cards and credit cards?',
        answer:
          'Select Free Aspect after placing the four corner handles cleanly on the outer border of the card to retain natural rectangular card proportions.',
      },
    ],
  },
  {
    slug: 'straighten-document',
    routePath: '/straighten-document/',
    lang: 'en',
    navLabel: 'Document Scans',
    navBadge: 'A4 / ID',
    cardSummary: 'Flatten A4 & US Letter contracts, IDs, and printed forms cleanly for portal uploads.',
    title: 'Straighten Document Image Online Free | PerspectiveFix',
    description:
      'Straighten tilted document photos, contracts, and forms into crisp flat A4 or US Letter scans in seconds. 100% local in-browser processing with zero file uploads.',
    appName: 'PerspectiveFix Document Straightener',
    appCategory: 'BusinessApplication',
    eyebrow: 'Document Preset · A4 & Letter · No Uploads',
    h1: 'Straighten Document Images & Deskew Tilted Scans Online',
    heroLead:
      'Turn angled smartphone snapshots of contracts, forms, and printed sheets into clean, scanner-flat A4 or US Letter files right in your browser—without uploading sensitive pages.',
    sampleKey: 'contract',
    howItWorksHeading: 'How to Deskew a Document Photo in 4 Steps',
    steps: [
      { title: 'Load Contract or Page', description: 'Drop your document snapshot, paste via Ctrl+V, or inspect the pre-loaded A4 specimen.' },
      { title: 'Snap Four Corners', description: 'Click Auto-Snap or drag TL, TR, BR, and BL handles tightly onto the paper corners.' },
      { title: 'Lock Document & A4 Mode', description: 'Keep Document or B&W Ink filter with A4 Portrait or US Letter proportions.' },
      { title: 'Export Clean Scan', description: 'Download crisp PNG/JPG at full resolution ready for portals, HR, or email.' },
    ],
    guideHeading: 'Turn Hand-Held Paper Photos into Portal-Ready Scans',
    guideParagraphs: [
      'Official forms, signed agreements, and tax paperwork often need clean edges and even contrast before accounting or government portals accept them. Shooting over a desk creates converging verticals and warm shadow gradients across the sheet.',
      'PerspectiveFix opens this route with A4 Portrait geometry and Document contrast pre-selected so skewed pages flatten cleanly while keeping handwritten signatures and fine legal print sharp.',
    ],
    guideBullets: [
      {
        title: 'Safe for Confidential Paperwork',
        detail: 'Zero cloud storage or uploads: sensitive client retainers, signed PDFs, and identification scans never leave local browser memory.',
      },
      {
        title: 'Auto-Snap Edge Detection',
        detail: 'Place light paper on a darker desk and trigger Auto-Snap to locate outer page borders before fine-tuning with keyboard nudges.',
      },
      {
        title: 'Balanced Paper Lighting',
        detail: 'Adaptive Document enhancement evens out overhead lamp shadows without washing out blue ink signatures or stamps.',
      },
    ],
    faqHeading: 'Document straightening FAQ',
    faqs: [
      {
        id: 'doc-aspect',
        question: 'Should I choose A4 Portrait, US Letter, or Free Aspect for documents?',
        answer:
          'Choose A4 Portrait for standard international documents, US Letter for North American forms, or Free Aspect when straightening non-standard cards and slips.',
      },
      {
        id: 'doc-privacy',
        question: 'Are signed contracts and IDs safe to process here?',
        answer:
          'Yes. PerspectiveFix does not transmit images to any backend server; every pixel transformation executes strictly inside your local browser session.',
      },
      {
        id: 'doc-ocr',
        question: 'Does flattening crooked paper improve OCR text extraction?',
        answer:
          'Yes. Aligning skewed rows horizontally and removing trapezoidal stretch prevents OCR engines from skipping lines or misreading characters.',
      },
      {
        id: 'doc-ink',
        question: 'When should I use Document vs B&W Ink mode?',
        answer:
          'Use Document mode when you want to keep colored stamps, highlighters, or blue ink signatures crisp; switch to B&W Ink for high-contrast black-and-white print.',
      },
    ],
  },
  {
    slug: 'straighten-receipt',
    routePath: '/straighten-receipt/',
    lang: 'en',
    navLabel: 'Receipts & Invoices',
    navBadge: 'Thermal',
    cardSummary: 'Preserve narrow thermal receipt proportions and sharpen faded ink for expenses.',
    title: 'Straighten Receipt Photo Online Free | PerspectiveFix',
    description:
      'Deskew angled restaurant receipts, crumpled thermal slips, and retail invoices into flat, readable scans inside your browser. Zero uploads and zero watermarks.',
    appName: 'PerspectiveFix Receipt Straightener',
    appCategory: 'BusinessApplication',
    eyebrow: 'Receipt Preset · Long Receipt Aspect · Private',
    h1: 'Straighten Crooked Receipt Photos into Flat Expense Scans',
    heroLead:
      'Snapped a thermal store receipt at an angle on a table or dashboard? Straighten narrow slips cleanly without stretching totals or uploading financial details.',
    sampleKey: 'receipt',
    howItWorksHeading: 'How to Flatten a Thermal Receipt in 4 Steps',
    steps: [
      { title: 'Add Receipt Photo', description: 'Upload a JPG/PNG/WebP slip or practice with the pre-loaded Expense receipt sample.' },
      { title: 'Align Four Corners', description: 'Position TL, TR, BR, and BL corners on the paper slip to remove tilt and perspective slant.' },
      { title: 'Use Long Receipt Aspect', description: 'Keep Long Receipt or Free Aspect selected so tall thermal paper retains true line spacing.' },
      { title: 'Save for Bookkeeping', description: 'Export PNG or JPG cleanly for reimbursement portals, expense trackers, or tax folders.' },
    ],
    guideHeading: 'Why Angled Thermal Receipts Fail Expense & OCR Parsers',
    guideParagraphs: [
      'Tall, narrow store receipts curve easily in wallets and are rarely photographed dead-on overhead. Because thermal paper shows faint gray printing under warm café lighting, perspective slant blurs prices and totals near the narrow top edge.',
      'By combining Long Receipt aspect scaling with Document or B&W Ink clarity, PerspectiveFix restores proportional vertical margins and darkens faded printed ink directly in your browser.',
    ],
    guideBullets: [
      {
        title: 'Zero Financial Data Exposure',
        detail: 'Receipts contain partial card digits, merchant addresses, and client notes—local browser processing keeps every byte on your machine.',
      },
      {
        title: 'True Narrow Slips Proportion',
        detail: 'Forced 16:9 or square croppers squish tall receipts; the built-in Long Receipt ratio preserves natural receipt dimensions.',
      },
      {
        title: 'Better Reimbursements',
        detail: 'Dark background contrast + straightened numeric columns make expense auditors and automated receipt scanners read every line.',
      },
    ],
    faqHeading: 'Receipt straightening FAQ',
    faqs: [
      {
        id: 'rec-stretch',
        question: 'How do I straighten a long narrow receipt without stretching text sideways?',
        answer:
          'Keep Long Receipt or Free Aspect active after marking the four paper corners so PerspectiveFix preserves tall thermal paper proportions.',
      },
      {
        id: 'rec-faded',
        question: 'Which filter makes faded thermal receipt ink easiest to read?',
        answer:
          'Use Document mode for warm paper cleanup, or switch to B&W Ink when faint gray ink needs maximum black-and-white contrast.',
      },
      {
        id: 'rec-privacy',
        question: 'Are my credit card digits or tax invoices sent anywhere?',
        answer:
          'Never. PerspectiveFix operates 100% locally in your browser memory with zero external uploads or cloud storage.',
      },
      {
        id: 'rec-tips',
        question: 'Any quick tip before photographing a crumpled receipt?',
        answer:
          'Smooth wallet creases flat on a darker table surface without camera flash glare—even a slight side angle is then trivial to straighten cleanly.',
      },
    ],
  },
  {
    slug: 'deskew-whiteboard',
    routePath: '/deskew-whiteboard/',
    lang: 'en',
    navLabel: 'Whiteboards',
    navBadge: '16:9',
    cardSummary: 'Fix side-seat board angles, reduce room glare, and export clean 16:9 diagrams.',
    title: 'Straighten Whiteboard Photos Online Free | PerspectiveFix',
    description:
      'Straighten side-angle classroom or sprint whiteboard photos, balance marker contrast, and export clean 16:9 diagrams locally in your browser with zero uploads.',
    appName: 'PerspectiveFix Whiteboard Straightener',
    appCategory: 'MultimediaApplication',
    eyebrow: 'Whiteboard Preset · Anti-Glare · No Uploads',
    h1: 'Straighten Angled Whiteboard Photos into Clean Team Notes',
    heroLead:
      'Captured a lecture board or architecture diagram from a corner seat? Fix heavy side keystone tilt, brighten dull marker strokes, and share flat 16:9 notes locally.',
    sampleKey: 'whiteboard',
    howItWorksHeading: 'How to Deskew a Whiteboard Photo in 4 Steps',
    steps: [
      { title: 'Open Board Photo', description: 'Drop your meeting room photo or inspect the pre-loaded Sprint whiteboard scene.' },
      { title: 'Mark Board Frame Corners', description: 'Drag TL, TR, BR, and BL handles onto the four outer corners of the board surface.' },
      { title: 'Select Whiteboard + 16:9', description: 'Pair Whiteboard contrast mode with 16:9 Presentation or Free Aspect for slides and wikis.' },
      { title: 'Copy or Export PNG', description: 'Paste straight into Slack, Notion, or Docs, or save a high-resolution PNG scan.' },
    ],
    guideHeading: 'Making Side-Angle Meeting Boards Legible Again',
    guideParagraphs: [
      'Conference rooms and classrooms rarely let you stand squarely centered in front of a wide whiteboard. Side photos compress far columns into unreadable slivers while overhead fluorescent lights leave uneven gray glare across the center.',
      'PerspectiveFix opens with the Whiteboard filter and 16:9 Presentation ratio ready—flattening diagram connectors back to true right angles while keeping red, blue, and green dry-erase markers crisp.',
    ],
    guideBullets: [
      {
        title: 'Confidential Roadmaps Stay Local',
        detail: 'Internal sprint architectures and unreleased client workflows stay on your laptop instead of third-party image servers.',
      },
      {
        title: 'Multi-Color Dry-Erase Clarity',
        detail: 'Whiteboard mode cleans dull gray board reflections without turning colored flowchart ink monochrome.',
      },
      {
        title: 'Instant Slide & Wiki Fit',
        detail: 'Export cleanly to 16:9 Presentation frames so straightened boards drop right into team decks and retrospectives.',
      },
    ],
    faqHeading: 'Whiteboard deskew FAQ',
    faqs: [
      {
        id: 'wb-mode',
        question: 'Which preset works best for office and lecture whiteboards?',
        answer:
          'Whiteboard mode paired with 16:9 Presentation or Free Aspect preserves colored dry-erase markers while brightening shaded board backgrounds.',
      },
      {
        id: 'wb-privacy',
        question: 'Are confidential sprint diagrams uploaded anywhere?',
        answer:
          'No. All geometric warping and lighting adjustment happens locally inside your browser with zero server communication.',
      },
      {
        id: 'wb-faint',
        question: 'How can I make thin marker text clearer after straightening?',
        answer:
          'Ensure corner handles hug the board frame tightly, select Whiteboard mode, and export as lossless PNG to avoid JPEG compression artifacts around thin lines.',
      },
      {
        id: 'wb-peek',
        question: 'How do I verify my corners match the original board?',
        answer:
          'Use Split Curtain mode or hold Spacebar to peek back at the original angled board photo at any time.',
      },
    ],
  },
  {
    slug: 'flatten-book-page',
    routePath: '/flatten-book-page/',
    lang: 'en',
    navLabel: 'Book Pages',
    navBadge: 'B&W Ink',
    cardSummary: 'Square up tilted textbook pages and lecture handouts with high-contrast B&W Ink.',
    title: 'Flatten Book & Textbook Pages Online Free | PerspectiveFix',
    description:
      'Straighten angled book pages, study handouts, and handwritten notebook photos online for free. High-contrast B&W Ink mode with 100% browser privacy.',
    appName: 'PerspectiveFix Book Page Flattener',
    appCategory: 'EducationApplication',
    eyebrow: 'Study Preset · B&W Ink · Zero Uploads',
    h1: 'Flatten Tilted Book Pages & Study Notes for Crisp Reading',
    heroLead:
      'Photographed library textbooks or handwritten lecture handouts at an angle? Square up margins and sharpen dark ink directly in your browser—fast, free, and private.',
    sampleKey: 'book',
    howItWorksHeading: 'How to Flatten a Textbook Page in 4 Steps',
    steps: [
      { title: 'Load Page Snapshot', description: 'Upload a book or notebook photo or test right away with the loaded Textbook page sample.' },
      { title: 'Target Page Margins', description: 'Set TL, TR, BR, and BL corners around the inner page borders—skipping the outer desk or book spine.' },
      { title: 'Choose B&W Ink or Document', description: 'Apply B&W Ink for crisp print or Document mode to keep colored highlighters intact.' },
      { title: 'Export Print-Ready File', description: 'Save high-resolution PNG/JPG ready for tablets, Notion notes, or clean printing.' },
    ],
    guideHeading: 'Cleaner Study Notes Without Carrying a Flatbed Scanner',
    guideParagraphs: [
      'Library lighting casts harsh shadows across angled pages, making printed paragraphs slant across the screen and straining your eyes during revision. Standard phone crops still leave diagonal baselines.',
      'Pre-loaded with B&W Ink contrast and US Letter geometry, this preset squares up textbook columns cleanly and eliminates yellow desk color casts for distraction-free reading.',
    ],
    guideBullets: [
      {
        title: 'Clean Print & Ink Separation',
        detail: 'B&W Ink mode darkens faint pencil or pen strokes against bright, clean page backgrounds for ink-saving prints.',
      },
      {
        title: 'Keep Highlighters When Needed',
        detail: 'Switch between B&W Ink (monochrome clarity) and Document (preserves colored markers and annotations) in one click.',
      },
      {
        title: 'Works Offline Once Loaded',
        detail: 'Installable PWA shell caches static assets so you can straighten study sheets even on spotty campus Wi-Fi.',
      },
    ],
    faqHeading: 'Book & notes flattening FAQ',
    faqs: [
      {
        id: 'bk-filter',
        question: 'Should I use B&W Ink or Document mode for study notes?',
        answer:
          'Use B&W Ink for pure printed text and ink-saving monochrome pages; switch to Document mode if your notebook includes colored highlighters or diagrams.',
      },
      {
        id: 'bk-aspect',
        question: 'What aspect preset keeps textbook text proportional?',
        answer:
          'Try US Letter, A4 Portrait, or Free Aspect depending on your book proportions so paragraphs do not look squeezed vertically or horizontally.',
      },
      {
        id: 'bk-privacy',
        question: 'Are my research notes uploaded to cloud storage?',
        answer:
          'No. Everything processes locally in your browser without file uploads or user accounts.',
      },
      {
        id: 'bk-gutter',
        question: 'Where should I place corners near a thick book spine?',
        answer:
          'Align the inner corners along the flattest edge of the text block margin rather than deep inside the curved gutter crease for cleaner alignment.',
      },
    ],
  },
  {
    slug: 'architecture-perspective',
    routePath: '/architecture-perspective/',
    lang: 'en',
    navLabel: 'Architecture',
    navBadge: 'Photo Mode',
    cardSummary: 'Correct upward camera tilt and converging verticals while keeping natural colors.',
    title: 'Straighten Building & Real Estate Photos | PerspectiveFix',
    description:
      'Fix leaning building facades, converging vertical walls, and interior room tilt online for free. Natural Photo mode with full-color local browser warping.',
    appName: 'PerspectiveFix Architectural Straightener',
    appCategory: 'MultimediaApplication',
    eyebrow: 'Architecture Preset · Natural Photo Mode · Local',
    h1: 'Straighten Building Facades & Converging Vertical Lines Online',
    heroLead:
      'Tilted your camera upward from street level and ended up with leaning walls? Restore true vertical and horizontal architectural lines in natural color right in your browser.',
    sampleKey: 'architecture',
    howItWorksHeading: 'How to Fix Leaning Architectural Lines in 4 Steps',
    steps: [
      { title: 'Load Photo or Facade', description: 'Upload a JPG/PNG/WebP exterior or room photo—or test with the Building facade specimen.' },
      { title: 'Track Structural Edges', description: 'Drag TL, TR, BR, and BL corners along symmetrical window frames, pillars, or wall edges.' },
      { title: 'Use Photo Mode & Aspect', description: 'Keep Photo mode selected to preserve natural skies, brick textures, and balanced color tone.' },
      { title: 'Export True Verticals', description: 'Compare before/after with Split Curtain and download full-resolution JPG, PNG, or WebP.' },
    ],
    guideHeading: 'How Projective Rectification Replaces Expensive Tilt-Shift Lenses',
    guideParagraphs: [
      'Whenever you shoot tall facades or compact interiors with a wide-angle phone lens tilted upward, vertical pillars converge toward the sky—making sturdy buildings appear to lean backward.',
      'Unlike paper filters that over-sharpen contrast, this route starts in Natural Photo mode so sky gradients, stone masonry, and interior lighting stay untouched while four-point homography pulls leaning walls strictly parallel.',
    ],
    guideBullets: [
      {
        title: 'Natural Colors & Exposure Kept Intact',
        detail: 'Photo mode bypasses aggressive document thresholding so photography tones, skies, and wood finishes render naturally.',
      },
      {
        title: 'Real Estate & Product Packaging Ready',
        detail: 'Ideal for Airbnb interiors, exterior elevations, signage, posters, and square box product photography.',
      },
      {
        title: 'Split Curtain Visual Verification',
        detail: 'Slide the interactive Split Curtain bar across straightened masonry lines to confirm true 90-degree vertical alignment.',
      },
    ],
    faqHeading: 'Architecture & real estate straightening FAQ',
    faqs: [
      {
        id: 'arch-mode',
        question: 'Why does this preset use Photo mode instead of Document mode?',
        answer:
          'Photo mode preserves natural photography colors, skies, and smooth tonal shadows, whereas Document and B&W Ink modes are tuned for high-contrast paper scans.',
      },
      {
        id: 'arch-align',
        question: 'How do I align corners on a building photo without paper edges?',
        answer:
          'Align the four handles along strong vertical window mullions, facade corners, or horizontal lintels—anywhere two parallel lines converge.',
      },
      {
        id: 'arch-free',
        question: 'Which aspect ratio works best for street-level architecture shots?',
        answer:
          'Start with Free Aspect or 1:1 Square depending on how tall the facade is so windows and brickwork keep realistic proportions without stretching.',
      },
      {
        id: 'arch-privacy',
        question: 'Are client real estate listing photos uploaded anywhere?',
        answer:
          'No. All geometric warping stays strictly local on your own device in browser memory.',
      },
    ],
  },
];

export function normalizeRoutePath(rawPath: string): string {
  const basePrefix = '/perspective-fix';
  let path = (rawPath || '/').split('?')[0].split('#')[0];
  if (path === basePrefix || path.startsWith(`${basePrefix}/`)) {
    path = path.slice(basePrefix.length) || '/';
  }
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function resolveRouteConfig(rawPath: string): PerspectiveRouteConfig {
  const norm = normalizeRoutePath(rawPath);
  return PERSPECTIVE_ROUTES.find((r) => r.routePath === norm) ?? PERSPECTIVE_ROUTES[0];
}

export function getRouteHref(slug: string, baseUrl = '/perspective-fix/'): string {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return slug ? `${cleanBase}${slug}/` : cleanBase;
}
