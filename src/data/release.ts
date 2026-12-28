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
  version: '0.2.0',
  tag: 'v0.2.0',
  publishedDate: '2026-12-28',
  releaseUrl: 'https://github.com/photrez/photrez/releases/tag/v0.2.0',
  checksumFilename: 'sha256.sum',
  checksumsUrl: 'https://github.com/photrez/photrez/releases/download/v0.2.0/sha256.sum',
  checksumCommand: 'sha256sum -c sha256.sum',
  signingNote:
    'Portable archives are unsigned, so Windows SmartScreen or macOS Gatekeeper may ask to confirm on first launch. Verify checksums with sha256.sum before running.',
  platforms: [
    {
      id: 'windows',
      name: 'Windows',
      requirement: 'Windows 10 / 11 (64-bit)',
      installNote:
        'Extract anywhere and run photrez.exe (no installer). If upgrading from v0.1.0, uninstall the v0.1.0 installer first because both share %LOCALAPPDATA%\\photrez.',
      artifacts: [
        {
          label: 'Download for Windows',
          filename: 'photrez-x86_64-pc-windows-msvc.zip',
          size: '9.16 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.0/photrez-x86_64-pc-windows-msvc.zip',
          formatNote: 'Portable x64 .zip archive',
          recommended: true,
        },
      ],
    },
    {
      id: 'macos',
      name: 'macOS',
      requirement: 'macOS 12+ (Apple Silicon)',
      installNote:
        'Extract the portable archive and run photrez. Includes LICENSE, NOTICE, and THIRD_PARTY.md.',
      artifacts: [
        {
          label: 'Download for macOS',
          filename: 'photrez-aarch64-apple-darwin.tar.xz',
          size: '5.10 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.0/photrez-aarch64-apple-darwin.tar.xz',
          formatNote: 'Portable Apple Silicon .tar.xz',
          recommended: true,
        },
      ],
    },
    {
      id: 'linux',
      name: 'Linux',
      requirement: 'Linux x86_64 (X11 or Wayland)',
      installNote:
        'Extract the portable archive and run photrez. Requires fontconfig/freetype and a Vulkan or OpenGL driver.',
      artifacts: [
        {
          label: 'Download for Linux',
          filename: 'photrez-x86_64-unknown-linux-gnu.tar.xz',
          size: '8.60 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.0/photrez-x86_64-unknown-linux-gnu.tar.xz',
          formatNote: 'Portable Linux x64 .tar.xz',
          recommended: true,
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
    note: 'Multi-layer editing in Photrez v0.2.0 with native Rust + GPUI panels, live Properties transform fields, Layers thumbnails, and Navigator.',
  },
  {
    id: 'adjustments',
    label: 'Adjustments',
    image: '/screenshots/workspace-adjustments.png',
    alt: 'Photrez Adjustments panel open on Studio_Study showing active Brightness, Contrast, and Saturation sliders.',
    note: 'Per-layer Brightness, Contrast, and Saturation sliders with single-step undo history and live canvas preview.',
  },
  {
    id: 'export',
    label: 'Export',
    image: '/screenshots/workspace-export.png',
    alt: 'Photrez Export Image dialog open over Alpine_Study with PNG, JPEG, and WebP output options.',
    note: 'Multi-format Save / Save As and Quick Export to PNG, JPEG, lossless WebP, or layered .ptz v3 projects.',
  },
];

export const CORE_FEATURES: FeatureCell[] = [
  {
    title: 'Native Rust + GPUI engine',
    description:
      'Sparse 256 px copy-on-write tiled canvas with a Windows Direct3D 11 GPU viewport, CPU fallback, and Settings -> Performance controls.',
    meta: 'v0.2.0',
  },
  {
    title: 'Text, 10 Shapes, and 12 blend modes',
    description:
      'Re-editable point and area Text with a searchable font picker, 10 parametric Shapes (11 presets), and identical 12-mode compositing across preview, print, and export.',
    meta: 'v0.2.0',
  },
  {
    title: 'Focused tool rail and adjustments',
    description:
      'Move (V), Marquee (M), Crop (C), Eyedropper (I), Brush (B), Eraser (E), Paint Bucket (G), Gradient, Shapes, and Text with non-destructive per-layer adjustments.',
    meta: 'v0.2.0',
  },
  {
    title: 'Multi-format Save and Quick Export',
    description:
      'Save or Save As .ptz v3 (backward-compatible from v0.1.0), PNG, JPEG, or lossless WebP, plus Quick Export and async save progress.',
    meta: 'v0.2.0',
  },
  {
    title: 'Live Print preview on Windows',
    description:
      'Interactive paper preview with drag reposition, 300 PPI physical scale, editable margins, and native Windows Print Settings... (DocumentPropertiesW).',
    meta: 'Windows · v0.2.0',
  },
  {
    title: '15 languages, offline by default',
    description:
      'English, Indonesian, 7 international locales, and 6 Indonesian regional locales with configurable local async autosave. No account, no telemetry.',
    meta: 'AGPL-3.0',
  },
];

export const SUPPORTED_FORMATS: FormatRow[] = [
  {
    format: 'Photrez Project',
    extension: '.ptz',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Format v3, backward-compatible from v0.1.0. Keeps layers, shapes, and re-editable text.',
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
    notes: 'Quality setting on Save and Export.',
  },
  {
    format: 'WebP',
    extension: '.webp',
    importSupport: 'Yes',
    exportSupport: 'Yes',
    notes: 'Uses the lossless export path.',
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
      title: 'Single native Rust + GPUI process + D3D11 GPU viewport',
      detail: 'Window chrome, menus, canvas, and panels run directly alongside photrez-core with a Windows D3D11 GPU viewport and Settings -> Performance controls.',
    },
    {
      title: 'Re-editable Text and 10 parametric Shapes',
      detail: 'Keep font, 9 CSS weights, fill, stroke, and alignment editable inside .ptz v3 projects, alongside 10 parametric shape kinds and 11 option-bar presets.',
    },
    {
      title: 'All 12 blend modes and 15 UI languages',
      detail: 'Identical compositing across preview, print, and export, plus English, Indonesian, 7 international locales, and 6 Indonesian regional locales.',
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
    question: 'What is the difference between Save, Save As, and Export?',
    answer:
      'Save (Ctrl+S) writes back to your .ptz project (or single-layer flat image). Save As supports .ptz, PNG, JPEG, and lossless WebP, while Export / Quick Export writes a flat copy ready to share.',
  },
  {
    question: 'Is there crash recovery for unsaved edits?',
    answer:
      'Yes. Photrez runs async local autosave (configurable in Settings -> Performance: Off, 1, 3, or 5 minutes; default 1 minute) and offers recovery on next launch.',
  },
  {
    question: 'Will v0.1.0 .ptz projects still open in v0.2.0?',
    answer:
      'Yes. The .ptz format is backward-compatible from v0.1.0 onward, and v0.2.0 reads v1 through v3 headers cleanly.',
  },
];
