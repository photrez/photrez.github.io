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
  version: '0.2.1',
  tag: 'v0.2.1',
  publishedDate: '2026-12-30',
  releaseUrl: 'https://github.com/photrez/photrez/releases/tag/v0.2.1',
  checksumFilename: 'SHA256SUMS',
  checksumsUrl: 'https://github.com/photrez/photrez/releases/download/v0.2.1/SHA256SUMS',
  checksumCommand: 'sha256sum -c SHA256SUMS',
  signingNote:
    'Windows installers and archives are unsigned and macOS bundles are ad-hoc signed for Apple Silicon, so SmartScreen or Gatekeeper may ask to confirm on first launch. Verify downloads with SHA256SUMS or GitHub Build Provenance (gh attestation verify).',
  platforms: [
    {
      id: 'windows',
      name: 'Windows',
      requirement: 'Windows 10 / 11 (64-bit)',
      installNote:
        'Per-user NSIS installer into %LOCALAPPDATA%\\Programs\\Photrez (no administrator rights needed, registers .ptz file associations and Open with). Upgrading in place updates shortcuts cleanly without touching %APPDATA%\\photrez or %LOCALAPPDATA%\\photrez; existing .ptz projects remain compatible.',
      artifacts: [
        {
          label: 'Download Installer',
          filename: 'Photrez-0.2.1-x64-setup.exe',
          size: '6.10 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-x64-setup.exe',
          formatNote: 'Recommended · x64 NSIS installer',
          recommended: true,
        },
        {
          label: 'Portable .zip',
          filename: 'Photrez-0.2.1-windows-x64-portable.zip',
          size: '8.83 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-windows-x64-portable.zip',
          formatNote: 'Portable x64 archive',
        },
      ],
    },
    {
      id: 'macos',
      name: 'macOS',
      requirement: 'macOS 12+ (Apple Silicon)',
      installNote:
        'Open the .dmg and drag Photrez.app into Applications. Ad-hoc signed for Apple Silicon with .ptz Finder open support, LICENSE, NOTICE, and THIRD_PARTY.md.',
      artifacts: [
        {
          label: 'Download .dmg',
          filename: 'Photrez-0.2.1-macos-arm64.dmg',
          size: '8.21 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-macos-arm64.dmg',
          formatNote: 'Recommended · Apple Silicon .dmg',
          recommended: true,
        },
        {
          label: 'Portable .tar.gz',
          filename: 'Photrez-0.2.1-macos-arm64-portable.tar.gz',
          size: '7.48 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-macos-arm64-portable.tar.gz',
          formatNote: 'Photrez.app archive',
        },
      ],
    },
    {
      id: 'linux',
      name: 'Linux',
      requirement: 'Linux x86_64 (X11 or Wayland)',
      installNote:
        'Built on Ubuntu 22.04 (glibc 2.35 baseline) with freedesktop desktop, MIME (.ptz), and hicolor icon integration. Requires fontconfig/freetype and a Vulkan or OpenGL driver.',
      artifacts: [
        {
          label: 'Download .deb',
          filename: 'Photrez-0.2.1-linux-amd64.deb',
          size: '9.51 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-linux-amd64.deb',
          formatNote: 'Recommended · Debian / Ubuntu',
          recommended: true,
        },
        {
          label: 'Download .rpm',
          filename: 'Photrez-0.2.1-linux-x86_64.rpm',
          size: '12.19 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-linux-x86_64.rpm',
          formatNote: 'Fedora / RHEL',
        },
        {
          label: 'Download AppImage',
          filename: 'Photrez-0.2.1-linux-x86_64.AppImage',
          size: '12.13 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-linux-x86_64.AppImage',
          formatNote: 'Portable Linux AppImage',
        },
        {
          label: 'Portable .tar.xz',
          filename: 'Photrez-0.2.1-linux-x64-portable.tar.xz',
          size: '8.69 MB',
          url: 'https://github.com/photrez/photrez/releases/download/v0.2.1/Photrez-0.2.1-linux-x64-portable.tar.xz',
          formatNote: 'Portable Linux x64 archive',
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
    alt: 'Photrez desktop workspace editing a multi-layer poster with live Properties transform fields, Layers thumbnails, and Navigator.',
    note: 'Layered editing with live transform properties, layer thumbnails, blend modes, and an always-in-sync Navigator.',
  },
  {
    id: 'adjustments',
    label: 'Adjustments',
    image: '/screenshots/workspace-adjustments.png',
    alt: 'Photrez Adjustments panel showing active Brightness, Contrast, and Saturation sliders over a layered composition.',
    note: 'Per-layer Brightness, Contrast, and Saturation sliders with single-step undo history and live canvas preview.',
  },
  {
    id: 'export',
    label: 'Export',
    image: '/screenshots/workspace-export.png',
    alt: 'Photrez Export Image dialog with PNG, JPEG, and WebP output options.',
    note: 'Multi-format Save, Save As, and Quick Export to PNG, JPEG, lossless WebP, or layered .ptz projects.',
  },
];

export const CORE_FEATURES: FeatureCell[] = [
  {
    title: 'GPU-accelerated canvas',
    description:
      'Hardware-accelerated viewport rendering on Windows (Direct3D 11), macOS (Metal), and Linux (wgpu Vulkan / OpenGL ES 3.0) with a startup self-test, crash sentinel, and automatic CPU fallback.',
    meta: 'Windows · macOS · Linux',
  },
  {
    title: 'Text, 10 Shapes, and 12 blend modes',
    description:
      'Re-editable point and area Text with a searchable font picker, 10 parametric Shapes (11 presets), and identical 12-mode compositing across preview, print, and export.',
    meta: 'Non-destructive',
  },
  {
    title: 'Focused tool rail and adjustments',
    description:
      'Move (V), Marquee (M), Crop (C), Eyedropper (I), Brush (B), Eraser (E), Paint Bucket (G), Gradient, Shapes, and Text with selection-clipped painting and per-layer adjustments.',
    meta: '10 tools',
  },
  {
    title: 'Multi-format Save and Quick Export',
    description:
      'Save or Save As .ptz projects (backward-compatible from v0.1.0), PNG, JPEG, or lossless WebP, plus Quick Export and background save progress.',
    meta: '.ptz · PNG · JPEG · WebP',
  },
  {
    title: 'Live Print preview on Windows',
    description:
      'Interactive paper preview with drag reposition, 300 PPI physical scale, editable margins, and native Windows Print Settings... (DocumentPropertiesW).',
    meta: 'Windows · 300 PPI',
  },
  {
    title: '15 languages, offline by default',
    description:
      'English, Indonesian, 7 international locales, and 6 Indonesian regional locales with configurable local async autosave. No account, no telemetry.',
    meta: 'Offline · AGPL-3.0',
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

export const PERFORMANCE_OVERVIEW = {
  visible: true,
  eyebrow: 'Built for daily work',
  heading: 'Light on your machine, ready when you are',
  summary:
    'Photrez opens quickly, keeps memory bounded with sparse 256 px copy-on-write tiles, accelerates your canvas on Windows, macOS, and Linux, and keeps every .ptz project on your own disk.',
  highlights: [
    {
      title: 'GPU-accelerated canvas with built-in safeguards',
      detail:
        'Direct3D 11 (Windows), Metal (macOS), and wgpu Vulkan/OpenGL ES 3.0 (Linux) default to Auto (GPU) with a 16x16 startup self-test, crash sentinel, automatic CPU fallback, and a live CPU Only toggle in Settings -> Performance.',
    },
    {
      title: 'Crisp 3-OS custom cursors and responsive workspace',
      detail:
        'DPI-aware Windows, Retina macOS, and Wayland/X11 Linux tool cursors follow GPUI hit-testing cleanly alongside a smooth brush ring overlay and selection-clipped painting.',
    },
    {
      title: 'Text, 10 Shapes, 12 blend modes, and 15 languages',
      detail:
        'Keep Text and parametric Shapes re-editable inside .ptz projects, composite identically across preview, print, and export, and work in 15 shipped UI locales.',
    },
    {
      title: 'photrez-agent CLI and MCP automation',
      detail:
        'Automate layered .ptz creation and PNG rendering headlessly over stdio MCP with explicit read/write root limits.',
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
    question: 'Are .ptz project files compatible across versions?',
    answer:
      'Yes. The .ptz format is backward-compatible from v0.1.0 onward, and Photrez reads v1 through v3 headers cleanly.',
  },
];
