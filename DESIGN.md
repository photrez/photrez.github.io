# DESIGN.md: Photrez Landing Page

## 1. Identity and Design Read

**Reading this as:** desktop creative-tool landing page for photographers, indie designers, and developers, in a crisp monochrome-studio utility language, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

**Brand Soul ("Quiet Studio Utility"):**
A great photo editor website gets out of the way so the actual application and real photography carry the page. Following the restraint of respected desktop utility sites (clean pure-white light ground, monochrome typography, zero decorative chrome above screenshots, one unmistakable domain motif), Photrez presents itself with calm confidence.

Light Mode is the default (`#FFFFFF`), letting Photrez's dark native desktop window float cleanly with maximum visual pop. A working Dark Mode toggle (`#0E0E10`) serves dark-workbench users without compromising contrast.

---

## 2. Three Dials

| Dial | Value | Expression on This Site |
| :--- | :---: | :--- |
| **ENERGY** | **2 (Balanced)** | Confident centered hero with a single photo-editor transform-frame motif on the headline and a full-bleed floating native desktop window, without loud banners or gimmicks. |
| **RHYTHM** | **2 (Consistent with purposeful breaks)** | Centered hero stage -> quiet hairline 3x2 capability matrix -> compact formats & shortcuts reference -> asymmetric v0.2.0 native preview -> focused OS download picker -> clean FAQ + single-row footer. |
| **MOTION** | **2 (Balanced)** | Snappy entrance (`280ms`), early scroll-reveal (`240ms`, `35ms` stagger), `180ms` view-tab swap, and frosted header scroll state honoring `prefers-reduced-motion`. Zero sluggish delays or endless loops. |

---

## 3. Color Palette (WCAG AA Verified)

Strictly monochrome surfaces with one warm accent family (Photon Amber / Burnt Amber) reserved for Photrez's signature moments.

### Light Mode Default (Crisp Studio White)

| Token | Hex | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FFFFFF` | Pure gallery/studio white page canvas | Base |
| `--bg-surface` | `#F7F7F8` | Subtle tonal panels, secondary strips, table header | Base |
| `--bg-recessed` | `#F1F1F3` | Keycaps, code surfaces, quiet pills | Base |
| `--ink-primary` | `#111112` | Display headlines, primary buttons, strong labels | 18.87:1 on white, 17.63:1 on surface |
| `--ink-secondary` | `#52525B` | Body copy and feature descriptions | 7.73:1 on white, 7.22:1 on surface |
| `--ink-muted` | `#63636B` | Release metadata, file sizes, captions | 5.95:1 on white, 5.56:1 on surface |
| `--border-hairline` | `#E6E6E9` | Subtle 1px structural dividers | Hairline separator |
| `--border-control` | `#8E8E96` | Interactive buttons, tabs, and inputs | 3.25:1 on white (WCAG 1.4.11 PASS) |
| `--accent-ink` | `#C2410C` | Text links, active tab underline, focus outline | 5.18:1 on white, 4.84:1 on surface |
| `--accent-motif` | `#D97706` | Photo-editor transform selection frame around headline phrase | 3.19:1 on white (non-text PASS) |
| `--btn-primary-bg` | `#111112` | Primary CTA fill (paired with `#FFFFFF` text) | 18.87:1 |

### Dark Mode Toggle (Zero-Tint Graphite)

| Token | Hex | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0E0E10` | Deep zero-chroma dark ground | Base |
| `--bg-surface` | `#161618` | Subtle raised panels and download frame | Base |
| `--bg-recessed` | `#1D1D20` | Keycaps, code surfaces, inactive chips | Base |
| `--ink-primary` | `#F4F4F5` | Headlines, active labels, primary CTA surface | 17.54:1 on canvas, 16.44:1 on surface |
| `--ink-secondary` | `#A8A8B0` | Body prose and descriptions | 8.17:1 on canvas, 7.65:1 on surface |
| `--ink-muted` | `#94949D` | Metadata, file sizes, captions | 6.41:1 on canvas, 6.01:1 on surface |
| `--border-hairline` | `#242428` | Subtle 1px structural dividers | Hairline separator |
| `--border-control` | `#6E6E76` | Interactive buttons and inputs | 3.58:1 on surface (WCAG 1.4.11 PASS) |
| `--accent-ink` | `#F5A623` | Active tab indicator, links, focus ring, selection frame | 9.51:1 on canvas, 8.92:1 on surface |
| `--btn-primary-bg` | `#F4F4F5` | Primary CTA fill (paired with `#0E0E10` text) | 17.54:1 |

---

## 4. Typography

- **Primary & Display (`Plus Jakarta Sans`, weights 400, 500, 600, 700, 800):** Agile, fluid humanist curves with tight display tracking (`-0.03em`) and native `tabular-nums` alignment for dimensions and file sizes. Feels nimble and approachable without quirky ink-traps or stiff industrial rigidity.
- **Technical Tokens (`IBM Plex Mono`, weights 400, 500):** Used strictly for keyboard shortcuts (`Ctrl+Alt+E`), file extensions (`.ptz`), filenames, and `SHA256SUMS` verification commands. Never used for section headings.

---

## 5. Identity Motif & Geometry

- **Photo-Editor Transform Frame (Signature Motif):** In the hero headline, the key phrase `layered work` sits inside a crisp `1.5px` Photon Amber bounding box with four small corner handles, mirroring Photrez's real layer transform frame. No other decorative shapes or badges compete with it.
- **Unadorned Real App Window:** Application screenshots sit directly inside a crisp rounded frame with natural window shadow. Zero fake browser tabs, zero decorative traffic-light dots, and zero double-toolbar chrome stacked on top of the app UI.
- **Restrained Corner Radii (R-11):** Buttons and inputs use `8px`, panels `12px`, floating app screenshot `12px`. Uniform pills are avoided across cards and inputs.

---

## 6. Written Design Rationales (R-31)

- **Why pure white Light Mode + crisp monochrome primary buttons?** Lets the dark Photrez desktop app window and real color photography provide all the visual richness without fighting colored boxes or heavy cream borders.
- **Why remove interactive mini-editor gimmicks?** Visitors evaluating a desktop photo editor want to see the real application clearly, understand what ships today, and download it in one click rather than wrestle with a toy browser canvas.
- **Why a hairline 3x2 grid instead of boxed feature cards?** 1px hairlines organize six concrete v0.1.0 facts cleanly with zero card bloat or shadow clutter, collapsing gracefully across phone, tablet, and desktop.
- **Why keep view controls subtle underneath the hero screenshot?** Keeps the desktop window looking authentic and unobstructed while still letting visitors inspect Workspace, Adjustments, and Export views or open full size.
- **Why keep v0.1.0 downloads distinct from v0.2.0 Native Update?** Guarantees complete honesty about what installs today while giving developers and creators a clear, transparent view of the Rust + GPUI rewrite in progress.
