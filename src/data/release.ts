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

export interface WorkspaceView {
  id: string;
  label: string;
  image: string;
  alt: string;
  note: string;
}

export interface FeatureCell {
  title: string;
  description: string;
  meta: string;
}

export interface FormatRow {
  format: string;
  extension: string;
  importSupport: string;
  exportSupport: string;
  notes: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for Photrez releases and site facts.
 * When promoting v0.2.0 to stable, update CURRENT_RELEASE and set
 * UPCOMING_RELEASE.visible = false.
 */
export const SITE_META = {
  name: 'Photrez',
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
  publishedDate: '2026-08-06',
  releaseUrl: 'https://github.com/photrez/photrez/releases/tag/v0.1.0',
  checksumsUrl: 'https://github.com/photrez/photrez/releases/download/v0.1.0/SHA256SUMS',
  checksumCommand: 'sha256sum -c SHA256SUMS',
  signingNote:
    'Release installers are unsigned, so Windows SmartScreen or macOS Gatekeeper may ask to confirm on first launch. Verify checksums with SHA256SUMS before running.',
  platforms: [
    {
      id: 'windows',
      name: 'Windows',
      requirement: 'Windows 10 / 11 (64-bit)',
      installNote: 'NSIS setup installer with in-place upgrades and native Windows printing.',
      artifacts: [
        {
          label: 'Download for Windows',
          filename: 'Photrez_0.1.0_x64-setup.exe',
          size: '2.89 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_x64-setup.exe',
          formatNote: 'x64 NSIS installer',
          recommended: true,
        },
      ],
    },
    {
      id: 'macos',
      name: 'macOS',
      requirement: 'macOS 12+ (Apple Silicon)',
      installNote: 'Open the disk image and drag Photrez to Applications, or unpack the tar.gz archive.',
      artifacts: [
        {
          label: 'Download DMG',
          filename: 'Photrez_0.1.0_aarch64.dmg',
          size: '3.85 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_aarch64.dmg',
          formatNote: 'Apple Silicon',
          recommended: true,
        },
        {
          label: 'Download tar.gz',
          filename: 'Photrez_aarch64.app.tar.gz',
          size: '3.76 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_aarch64.app.tar.gz',
          formatNote: 'App bundle archive',
        },
      ],
    },
    {
      id: 'linux',
      name: 'Linux',
      requirement: 'Linux x86_64',
      installNote: 'Install via native distro package or run the standalone AppImage.',
      artifacts: [
        {
          label: 'Download .deb',
          filename: 'Photrez_0.1.0_amd64.deb',
          size: '4.07 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.1.0/Photrez_0.1.0_amd64.deb',
          formatNote: 'Debian / Ubuntu',
          recommended: true,
        },
        {
          label: 'Download .rpm',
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

export const WORKSPACE_VIEWS: WorkspaceView[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    image: '/screenshots/workspace-layers.png',
    alt: 'Photrez native desktop workspace editing Alpine_Study with multiple raster layers, live Properties transform fields, Layers thumbnails, and Navigator.',
    note: 'Multi-layer editing in Photrez (captured from the v0.2.0 native GPUI build; v0.1.0 stable is available to download today).',
  },
  {
    id: 'adjustments',
    label: 'Adjustments',
    image: '/screenshots/workspace-adjustments.png',
    alt: 'Photrez Adjustments panel open on Studio_Study showing active Brightness, Contrast, and Saturation sliders.',
    note: 'Per-layer Brightness, Contrast, and Saturation sliders with single-step undo history (available in v0.1.0 and v0.2.0).',
  },
  {
    id: 'export',
    label: 'Export',
    image: '/screenshots/workspace-export.png',
    alt: 'Photrez Export Image dialog open over Alpine_Study with PNG, JPEG, and WebP output options.',
    note: 'Export flat composites as PNG, JPEG, or WebP, or save layered projects as .ptz (available in v0.1.0 and v0.2.0).',
  },
];

export const CORE_FEATURES: FeatureCell[] = [
  {
    title: 'Layered editing',
    description:
      'Add, duplicate, rename, lock, reorder, merge, and flatten layers with live thumbnails, blend modes, opacity, and labelled undo/redo history.',
    meta: 'v0.1.0',
  },
  {
    title: 'Focused tool rail',
    description:
      'Move (V), rectangular and elliptical marquees (M), Crop (C), Eyedropper (I), Brush (B), Eraser (E), Paint Bucket (G), and Gradient with snapping guides.',
    meta: 'v0.1.0',
  },
  {
    title: 'Color adjustments',
    description:
      'Adjust per-layer Brightness, Contrast, and Saturation non-destructively. Each slider drag commits one clean step to history.',
    meta: 'v0.1.0',
  },
  {
    title: 'Open .ptz projects',
    description:
      'Save full layered work to .ptz files (backward-compatible from v0.1.0 onward) and export flat PNG, JPEG, or WebP copies. PSD is not supported.',
    meta: 'v0.1.0',
  },
  {
    title: 'Direct print pipeline',
    description:
      'Print directly on Windows at 300 DPI with paper-size presets, orientation, scale, and copy controls built into the print dialog.',
    meta: 'Windows · v0.1.0',
  },
  {
    title: 'Offline by default',
    description:
      'Your files stay on disk with 60-second local crash autosave recovery. No account creation, no subscription, and no telemetry.',
    meta: 'AGPL-3.0',
  },
];

export const SUPPORTED_FORMATS: FormatRow[] = [
  {
    format: 'Photrez Project',
    extension: '.ptz',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Native layered project format, backward-compatible from v0.1.0 onward.',
  },
  {
    format: 'PNG',
    extension: '.png',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Full RGBA transparency.',
  },
  {
    format: 'JPEG',
    extension: '.jpg, .jpeg',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Quality slider on export.',
  },
  {
    format: 'WebP',
    extension: '.webp',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Flat export supported.',
  },
  {
    format: 'BMP',
    extension: '.bmp',
    importSupport: 'Yes',
    exportSupport: 'No',
    notes: 'Import only.',
  },
];

export const UPCOMING_RELEASE = {
  visible: true,
  version: '0.2.0',
  codename: 'The Native Update',
  summary:
    'v0.2.0 rebuilds Photrez into a single native Rust + GPUI process. No embedded browser engine, no JavaScript runtime, and no IPC bridge between the UI and photrez-core.',
  highlights: [
    {
      title: 'Single native Rust + GPUI process',
      detail: 'Window chrome, menus, canvas, and panels run directly alongside photrez-core with fewer Linux runtime dependencies.',
    },
    {
      title: 'Re-editable Text and 10 parametric Shapes',
      detail: 'Keep font, fill, stroke, and alignment editable inside .ptz v3 projects, alongside ten parametric vector shape kinds.',
    },
    {
      title: 'All 12 blend modes and 3 UI languages',
      detail: 'Identical compositing across preview, print, and export, plus English, Indonesian, and Banjar interface catalogs.',
    },
    {
      title: 'photrez-agent CLI and MCP server',
      detail: 'Automate layered .ptz creation and PNG rendering headlessly over stdio MCP with explicit read/write root limits.',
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

export const PRODUCT_FAQS: FaqItem[] = [
  {
    question: 'Does Photrez require an internet connection or account?',
    answer:
      'No. Photrez runs locally on your computer with no account, cloud storage, or background telemetry.',
  },
  {
    question: 'Can Photrez open PSD files?',
    answer:
      'No. Layered documents use the open .ptz project format, and PNG, JPEG, WebP, and BMP images open as raster layers. PSD is not implemented.',
  },
  {
    question: 'What is the difference between Save and Export?',
    answer:
      'Save (Ctrl+S) keeps your layers inside a .ptz project file. Export (Ctrl+Alt+E) writes a flat PNG, JPEG, or WebP file ready to share.',
  },
  {
    question: 'Is there crash recovery for unsaved edits?',
    answer:
      'Yes. While a document has unsaved changes, Photrez writes a local autosave copy every 60 seconds and offers recovery on next launch.',
  },
  {
    question: 'Will v0.1.0 .ptz projects still open in v0.2.0?',
    answer:
      'Yes. The .ptz format is backward-compatible from v0.1.0 onward, and v0.2.0 reads v1 through v3 headers cleanly.',
  },
];
