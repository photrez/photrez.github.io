# DESIGN.md: Photrez Landing Page

## 1. Identity and Design Read

**Reading this as:** desktop creative-tool landing page for indie creators, photographers, and developers, in an archival-studio-meets-darkroom-workbench language, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

**Brand Soul ("Agile Studio Workbench"):**
Photrez is a local-first desktop image editor built for layered work, offline privacy, and direct control. The landing page opens in a crisp, neutral studio-paper light theme so that the dark, zero-tint Photrez application workspace pops like a calibrated monitor on an editorial desk. Visitors can switch to the Zero-Tint Graphite dark theme at any time, mirroring the native editor chrome directly.

The tone is agile, fluid, and grounded: never stiff or overly corporate, never dressed up with SaaS marketing tropes.

---

## 2. Three Dials

| Dial | Value | Expression on This Site |
| :--- | :---: | :--- |
| **ENERGY** | **3 (Bold)** | Monumental editorial headline scale, full-width darkroom workbench stage with real app captures, and a live HTML5 Canvas Layer & Blend Math Sandbox. |
| **RHYTHM** | **3 (Varied)** | Every section changes composition: asymmetric hero stage -> numbered editorial capability rows + format matrix -> full darkroom interactive sandbox -> split engineering preview for v0.2.0 -> compact OS download picker -> two-column FAQ -> two-part footer. |
| **MOTION** | **2 (Balanced)** | Snappy state transitions (`100ms-180ms` ease-out matching Photrez's desktop responsiveness), subtle scroll-reveal entrances honoring `prefers-reduced-motion`, live canvas updates, zero endless loops or bounce effects. |

---

## 3. Color Palette (WCAG AA Verified)

Strictly neutral core surfaces plus a single warm operational accent family (Photon Amber / Burnt Amber), capped within R-29.

### Light Mode Default (Archival Studio)

| Token | Hex | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F7F6F2` | Warm neutral archival paper ground | Base |
| `--bg-surface` | `#FFFFFF` | Clean raised panels, download tabs, format table | Base |
| `--bg-recessed` | `#EFECE5` | Secondary strips, code containers, inactive tabs | Base |
| `--bg-well` | `#141414` | Zero-tint darkroom frame around screenshots & live canvas | Prevents color-perception bias |
| `--ink-primary` | `#161617` | Headlines, body, active controls | 16.72:1 on canvas, 18.08:1 on surface |
| `--ink-secondary` | `#4A4945` | Supporting prose, descriptions | 8.33:1 on canvas, 7.64:1 on recessed |
| `--ink-muted` | `#595751` | Shortcuts, file sizes, captions | 6.68:1 on canvas, 6.12:1 on recessed |
| `--border-hairline` | `#D6D1C7` | Structural 1px section dividers | Decorative divider |
| `--border-control` | `#857F74` | Interactive inputs, buttons, tab frames | 3.67:1 on canvas, 3.97:1 on surface |
| `--accent-ink` | `#B54209` | Inline links, active labels, focus accents | 5.18:1 on canvas, 5.60:1 on surface |
| `--accent-fill` | `#F5A623` | Primary CTA fill (paired with `#161617` ink) | 8.92:1 |

### Dark Mode Toggle (Zero-Tint Graphite, mirroring `crates/photrez/src/tokens.rs`)

| Token | Hex | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#171717` | Zero-chroma graphite workbench ground | Base |
| `--bg-surface` | `#202020` | Docked panels, download box, table surface | Base |
| `--bg-recessed` | `#262626` | Inputs, code snippets, inactive tabs | Base |
| `--bg-well` | `#111111` | Deepest darkroom well behind artwork | Base |
| `--ink-primary` | `#EDEDED` | Headlines, body, active controls | 15.31:1 on canvas, 13.92:1 on surface |
| `--ink-secondary` | `#B8B8B8` | Supporting prose | 9.04:1 on canvas, 8.21:1 on surface |
| `--ink-muted` | `#9B9B9B` | Shortcuts, file sizes, captions | 6.45:1 on canvas, 5.44:1 on recessed |
| `--border-hairline` | `#303030` | Structural 1px section dividers | Decorative divider |
| `--border-control` | `#757575` | Interactive controls & boundaries | 3.54:1 on surface |
| `--accent-ink` | `#F4A536` | Active indicators, links, focus ring | 8.78:1 on canvas, 7.98:1 on surface |
| `--accent-fill` | `#F4A536` | Primary CTA fill (paired with `#141414` ink) | 9.02:1 |

---

## 4. Typography

- **Display (`Bricolage Grotesque`, weights 500, 600, 700, 800):** Chosen for its agile, expressive curves and optical warmth. Gives headlines a nimble, studio-crafted personality without stiff industrial geometry or AI-default typefaces.
- **Body & UI (`Plus Jakarta Sans`, weights 400, 500, 600, 700):** Chosen for open counters, fluid pacing, and built-in `tabular-nums` alignment for dimensions, pixel values, and release file sizes.
- **Technical Tokens (`IBM Plex Mono`, weights 400, 500):** Strictly limited to keyboard shortcuts (`Ctrl+Alt+E`), file extensions (`.ptz`), and `SHA256SUMS` commands. Never used for display headings.
- **Fluid Scale:** All heading and section sizes use `clamp()` so narrow mobile viewports step down cleanly without fixed-pixel overflow (R-03).

---

## 5. Identity Motif & Geometry

- **Registration Crop Marks:** Subtle 1px optical corner ticks around the darkroom stage and interactive canvas well, referencing print crop marks and canvas bounds.
- **2px Photon Amber Active Bar:** Directly echoes Photrez's native `DocumentTabsBar` active indicator (`2px` accent edge on active scenario tabs, OS picker tabs, and active layer rows).
- **Restrained Corner Radii (R-11):** Structural frames `0px` to `2px`, buttons and inputs `6px`, elevated dialogs/stage frames `10px`. Pill shapes are banned on cards, buttons, and inputs.
- **Flat Structural Hierarchy (R-12):** Tonal steps and `1px` hairlines separate content; elevation shadow is reserved exclusively for the floating zoom lightbox and the document plane inside the darkroom well.

---

## 6. Written Design Rationales (R-31)

- **Why Light Mode default + Dark toggle?** Studio-paper light immediately contrasts with the dark-only SaaS sea and makes Photrez's dark native UI screenshots pop like calibrated artwork, while the zero-tint Dark toggle serves night-time and dark-workbench users cleanly.
- **Why one warm amber accent?** Directly extends Photrez's official `logo.svg` (`#FFB31A` to `#E15A17`) and `Photon Amber` operational token, keeping the rest of the surround neutral so artwork colors remain accurate.
- **Why Bricolage Grotesque + Plus Jakarta Sans?** Captures the agile, flexible, un-stiff studio character requested by the project owner while avoiding overused default sans pairings.
- **Why an interactive HTML5 Layer & Blend Lab?** Photrez is a layered raster compositor; letting visitors toggle layer visibility, adjust opacity, and test real blend math in the browser proves the product's craft far more honestly than marketing adjectives.
- **Why zero-card editorial rows instead of a feature grid?** Copy-paste cards flatten hierarchy; alternating numbered editorial entries with a real format specification table reflects how desktop tools are actually evaluated.
- **Why real v0.1.0 downloads beside a dedicated v0.2.0 section?** Keeps today's downloadable stable release 100% honest while transparently showcasing the upcoming single-process Rust + GPUI rewrite.
