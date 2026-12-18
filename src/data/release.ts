export interface DownloadArtifact {
  label: string;
  filename: string;
  size: string;
  url: string;
  formatNote: string;
  recommended?: boolean;
}

export interface PlatformDownload {
  id: 'windows' | 'macos' | 'linux';
  name: string;
  requirement: string;
  installNote: string;
  artifacts: DownloadArtifact[];
}

export interface WorkspaceScenario {
  id: string;
  label: string;
  shortLabel: string;
  image: string;
  alt: string;
  availability: 'v0.1.0' | 'v0.2.0-preview';
  availabilityText: string;
  caption: string;
  callout: string;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  summary: string;
  details: string[];
  availability: string;
}

export interface FormatRow {
  format: string;
  extension: string;
  kind: string;
  importSupport: string;
  exportSupport: string;
  notes: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for Photrez landing page releases and facts.
 * To promote v0.2.0 when it publishes, update CURRENT_RELEASE, platforms,
 * and toggle upcomingRelease.visible as needed.
 */
export const SITE_META = {
  name: 'Photrez',
  tagline: 'A native image editor for layered work.',
  siteUrl: 'https://photrez.github.io',
  repoUrl: 'https://github.com/photrez/photrez',
  releasesUrl: 'https://github.com/photrez/photrez/releases',
  changelogUrl: 'https://github.com/photrez/photrez/blob/main/CHANGELOG.md',
  architectureUrl: 'https://github.com/photrez/photrez/blob/main/docs/ARCHITECTURE.md',
  securityUrl: 'https://github.com/photrez/photrez/blob/main/SECURITY.md',
  licenseUrl: 'https://github.com/photrez/photrez/blob/main/LICENSE',
  licenseName: 'AGPL-3.0-or-later',
} as const;

export const CURRENT_RELEASE = {
  version: '0.1.0',
  tag: 'v0.1.0',
  label: 'v0.1.0 Stable',
  publishedDate: '2026-08-06',
  releaseUrl: 'https://github.com/photrez/photrez/releases/tag/v0.1.0',
  checksumsUrl: 'https://github.com/photrez/photrez/releases/download/v0.1.0/SHA256SUMS',
  checksumCommand: 'sha256sum -c SHA256SUMS',
  signingNote:
    'Release binaries are currently unsigned, so Windows SmartScreen or macOS Gatekeeper may ask for confirmation on first launch. Always verify against SHA256SUMS.',
  platforms: [
    {
      id: 'windows',
      name: 'Windows',
      requirement: 'Windows 10 / 11 (64-bit)',
      installNote:
        'NSIS installer with in-place upgrade support and native Windows print pipeline.',
      artifacts: [
        {
          label: 'Download Windows Installer',
          filename: 'Photrez_0.1.0_x64-setup.exe',
          size: '2.89 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_x64-setup.exe',
          formatNote: 'x64 NSIS Setup',
          recommended: true,
        },
      ],
    },
    {
      id: 'macos',
      name: 'macOS',
      requirement: 'macOS 12+ (Apple Silicon)',
      installNote:
        'Drag Photrez into Applications from the disk image, or unpack the app archive.',
      artifacts: [
        {
          label: 'Download macOS Disk Image',
          filename: 'Photrez_0.1.0_aarch64.dmg',
          size: '3.85 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_aarch64.dmg',
          formatNote: 'Apple Silicon DMG',
          recommended: true,
        },
        {
          label: 'Download App Archive',
          filename: 'Photrez_aarch64.app.tar.gz',
          size: '3.76 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_aarch64.app.tar.gz',
          formatNote: 'tar.gz bundle',
        },
      ],
    },
    {
      id: 'linux',
      name: 'Linux',
      requirement: 'Linux x86_64',
      installNote:
        'Choose your native distro package or the standalone AppImage.',
      artifacts: [
        {
          label: 'Download .deb Package',
          filename: 'Photrez_0.1.0_amd64.deb',
          size: '4.07 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_amd64.deb',
          formatNote: 'Debian / Ubuntu',
          recommended: true,
        },
        {
          label: 'Download .rpm Package',
          filename: 'Photrez-0.1.0-1.x86_64.rpm',
          size: '4.07 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez-0.1.0-1.x86_64.rpm',
          formatNote: 'Fedora / RHEL',
        },
        {
          label: 'Download AppImage',
          filename: 'Photrez_0.1.0_amd64.AppImage',
          size: '78.6 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_amd64.AppImage',
          formatNote: 'Portable Linux',
        },
      ],
    },
  ] satisfies PlatformDownload[],
};

export const WORKSPACE_SCENARIOS: WorkspaceScenario[] = [
  {
    id: 'layers',
    label: 'Multi-layer stack',
    shortLabel: 'Layers',
    image: '/screenshots/workspace-layers.png',
    alt: 'Photrez native workspace showing Golden_Hour_Editorial.ptz with multiple raster, shape, and text layers, live Properties transform rows, Layers thumbnails, and Navigator.',
    availability: 'v0.2.0-preview',
    availabilityText: 'Captured from v0.2.0 native GPUI build. Layered .ptz editing ships in v0.1.0; Text and Shape layers arrive in v0.2.0.',
    caption: 'Real multi-layer .ptz composition open in the docked Photrez workspace.',
    callout: 'Zero-tint graphite chrome keeps color judgment neutral while Photon Amber highlights only the active tool and tab.',
  },
  {
    id: 'adjustments',
    label: 'Adjustments and color',
    shortLabel: 'Adjustments',
    image: '/screenshots/workspace-adjustments.png',
    alt: 'Photrez workspace with the Adjustments panel open on Studio_Still_Life.ptz showing Brightness, Contrast, and Saturation sliders alongside the live canvas preview.',
    availability: 'v0.1.0',
    availabilityText: 'Per-layer Basic Adjustments (Brightness, Contrast, Saturation) ship in v0.1.0 and continue in v0.2.0.',
    caption: 'Non-destructive per-layer Brightness, Contrast, and Saturation sliders with single-step undo history.',
    callout: 'Every slider drag commits one clean entry to core history so you can jump back to any point.',
  },
  {
    id: 'export',
    label: 'Export and output',
    shortLabel: 'Export',
    image: '/screenshots/workspace-export.png',
    alt: 'Photrez Export dialog open over Golden_Hour_Editorial.ptz showing PNG, JPEG, and WebP format controls and quality slider.',
    availability: 'v0.1.0',
    availabilityText: 'PNG, JPEG, WebP export and Windows native printing ship in v0.1.0.',
    caption: 'Export flat composites to PNG, JPEG, or lossless WebP, or save full layered projects to .ptz.',
    callout: 'Save (Ctrl+S) writes layered .ptz files; Export (Ctrl+Alt+E) renders flat delivery copies.',
  },
  {
    id: 'native-start',
    label: 'Quick presets and startup',
    shortLabel: 'Presets',
    image: '/screenshots/workspace-newdoc.png',
    alt: 'Photrez New Document dialog with Paper, Social Media, Web and Video, and Photography presets alongside unit-aware dimension inputs.',
    availability: 'v0.2.0-preview',
    availabilityText: 'Captured from v0.2.0 native GPUI build. Preset document creation and unit-aware dimensions.',
    caption: 'Start from Paper, Social Media, Web, or Photography presets with px, in, cm, mm, and pt inputs.',
    callout: 'Zero cloud sign-in gates on launch. Open an image or drop files straight onto the window.',
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Layered editing without the clutter',
    summary:
      'Build compositions with named raster layers, live row thumbnails, opacity, visibility, layer locks, merge down, flatten, and labelled undo/redo history.',
    details: [
      'Non-destructive layer stack backed by photrez-core',
      'Per-layer Brightness, Contrast, and Saturation adjustments',
      'Multi-document workspace with independent tab cameras',
    ],
    availability: 'Available in v0.1.0',
  },
  {
    index: '02',
    title: 'Focused toolkit with real muscle memory',
    summary:
      'Familiar shortcuts and predictable tool options: Move (V), rectangular and elliptical marquees (M), Crop (C), Eyedropper (I), Brush (B), Eraser (E), Paint Bucket (G), and Gradient.',
    details: [
      'Calibrated round brush with size, hardness, flow, and pointer smoothing',
      'Canvas and layer edge snapping with distance guides during drags',
      'Cut, copy, paste, and invert selections across open documents',
    ],
    availability: 'Available in v0.1.0',
  },
  {
    index: '03',
    title: 'Local files, direct print, and fast export',
    summary:
      'Projects stay on your drive in the open .ptz format. Print directly through the Windows spooler at 300 DPI or export flat PNG, JPEG, and WebP files.',
    details: [
      '.ptz projects remain backward-compatible from v0.1.0 onward',
      '60-second local autosave cache with crash recovery on next launch',
      'No account, no subscription, no background telemetry',
    ],
    availability: 'Available in v0.1.0',
  },
];

export const SUPPORTED_FORMATS: FormatRow[] = [
  {
    format: 'Photrez project',
    extension: '.ptz',
    kind: 'Native layered project',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Backward-compatible from v0.1.0 onward. Stores full layer stack and state.',
  },
  {
    format: 'PNG',
    extension: '.png',
    kind: 'Raster',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Full RGBA transparency support.',
  },
  {
    format: 'JPEG',
    extension: '.jpg, .jpeg',
    kind: 'Raster',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Configurable quality slider on export.',
  },
  {
    format: 'WebP',
    extension: '.webp',
    kind: 'Raster',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Exports cleanly; v0.2.0 native build uses the lossless path.',
  },
  {
    format: 'BMP',
    extension: '.bmp',
    kind: 'Raster',
    importSupport: 'Yes',
    exportSupport: 'No',
    notes: 'Import only.',
  },
];

export const UPCOMING_RELEASE = {
  visible: true,
  version: '0.2.0',
  codename: 'The Native Update',
  statusLabel: 'In Development',
  summary:
    'v0.2.0 replaces the webview shell with a single native Rust + GPUI application. One process owns both the pixel engine and the window, removing the embedded browser, JavaScript runtime, and IPC bridge completely.',
  highlights: [
    {
      title: 'One native Rust + GPUI process',
      detail:
        'GPUI renders the window, menus, canvas, and docked panels directly beside photrez-core. Fewer Linux dependencies (no WebKitGTK or appindicator).',
    },
    {
      title: 'Re-editable Text and 10 parametric Shapes',
      detail:
        'Point and area text with fill, stroke, weight, and alignment stay editable in .ptz v3. Ten shape kinds keep fill and stroke controls after drawing.',
    },
    {
      title: 'All 12 blend modes + 3 interface languages',
      detail:
        'Normal, Multiply, Screen, Overlay, Darken, Lighten, Color Dodge/Burn, Soft/Hard Light, Difference, and Exclusion composite identically on screen and export. UI ships in English, Indonesian, and Banjar.',
    },
    {
      title: 'photrez-agent CLI and MCP server',
      detail:
        'Inspect, build, and render .ptz documents headlessly from scripts or AI agents over stdio MCP, with explicit read/write roots and opt-in live editor consent.',
    },
  ],
  mcpSnippet: `{
  "mcp": {
    "servers": {
      "photrez": {
        "type": "local",
        "command": [
          "photrez-agent",
          "mcp",
          "--read-root", "./work",
          "--write-root", "./work"
        ]
      }
    }
  }
}`,
};

export const KEYBOARD_SHORTCUTS = [
  { keys: 'V', action: 'Move and transform' },
  { keys: 'M / Shift+M', action: 'Rectangle or ellipse marquee' },
  { keys: 'C', action: 'Crop' },
  { keys: 'I', action: 'Eyedropper' },
  { keys: 'B / E', action: 'Brush or eraser' },
  { keys: 'G / Shift+G', action: 'Paint bucket or gradient' },
  { keys: 'U / T', action: 'Shape or text (v0.2.0)' },
  { keys: 'Ctrl+Z / Ctrl+Y', action: 'Undo and redo' },
  { keys: 'Ctrl+0 / Ctrl+1', action: 'Fit to screen, actual size' },
  { keys: 'Ctrl+Alt+E', action: 'Export flat image' },
  { keys: 'Ctrl+P', action: 'Print dialog (Windows)' },
] as const;

export const PRODUCT_FAQS: FaqItem[] = [
  {
    question: 'Does Photrez need an internet connection or an account?',
    answer:
      'No. Photrez runs completely offline on your computer. It requires no sign-in, uses no cloud storage, and sends no telemetry.',
  },
  {
    question: 'Does Photrez open PSD files?',
    answer:
      'No. Layered projects use the native .ptz format, and standard raster images (PNG, JPEG, WebP, BMP) open as a single layer. PSD import and export are not implemented.',
  },
  {
    question: 'What is the difference between Save and Export?',
    answer:
      'Save (Ctrl+S) writes a layered .ptz project file so you keep layers and editability. Export (Ctrl+Alt+E) renders a flat PNG, JPEG, or WebP copy ready to share or publish.',
  },
  {
    question: 'Is there crash recovery if the app closes unexpectedly?',
    answer:
      'Yes. While a document has unsaved edits, Photrez writes an autosave copy to your local cache once per minute and offers recovery the next time you launch.',
  },
  {
    question: 'Will my v0.1.0 .ptz projects still open in v0.2.0?',
    answer:
      'Yes. The .ptz project format is backward-compatible from v0.1.0 onward. The v0.2.0 native build reads v1 through v3 headers and upgrades projects cleanly when saved.',
  },
];
