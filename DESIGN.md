# ResumeForge Design System

## Aesthetic Direction
Sophisticated professional product — refined minimalism with editorial clarity. Premium, intentional, craft-forward design serving professional resume creation and AI-driven tailoring.

## Visual Tone
Precise, editorial, modern professional. Inspired by Linear and Stripe. Every element has purpose. Geometric typography, minimal ornamentation, strong hierarchy through scale and spacing.

## Primary Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|----------|
| Primary | `0.35 0.14 265` (Deep Indigo) | `0.72 0.16 265` (Bright Indigo) | Primary actions, sidebar active states |
| Accent | `0.52 0.19 180` (Vibrant Teal) | `0.62 0.21 180` (Teal) | CTAs, highlights, creative badges |
| Background | `0.98 0.01 250` (Almost White) | `0.13 0.01 250` (Deep Navy) | Page backgrounds |
| Card | `1.0 0 0` (Pure White) | `0.16 0.02 250` (Dark Gray) | Card surfaces, elevated zones |
| Foreground | `0.15 0.02 250` (Dark Indigo) | `0.94 0.01 60` (Off White) | Text, primary content |
| Muted | `0.92 0.01 250` (Light Gray) | `0.22 0.01 250` (Medium Gray) | Disabled, secondary content |
| Border | `0.92 0.01 250` (Light Gray) | `0.26 0.02 250` (Darker Gray) | Dividers, subtle separation |
| Destructive | `0.60 0.19 25` (Red Orange) | `0.70 0.20 25` (Warm Red) | Danger, deletion actions |

## Typography

| Family | Weight | Usage |
|--------|--------|-------|
| Space Grotesk | 400, 600, 700 | Display, headings, navigation |
| General Sans | 400, 500, 600 | Body, UI labels, form text |
| JetBrains Mono | 400, 500 | Code blocks, monospace content |

## Spatial Zones

| Zone | Treatment |
|------|----------|
| Header/Navigation | `bg-card` with `border-b border-border`, elevation via `shadow-sm` |
| Sidebar | `bg-sidebar` with `border-r border-sidebar-border`, no vertical shadow |
| Main Content | `bg-background`, baseline surface |
| Cards/Templates | `bg-card` with `shadow-card`, `border border-border`, radius `sm` (4px) |
| Template Grid | 3-col responsive, 16px gap, preview overlays on hover |
| Split Editor | Left (editor) 50%, right (preview) 50%, divider visible |
| Buttons | `bg-primary text-primary-foreground`, `shadow-sm` on hover, 6px radius |
| Inputs | `bg-input border border-border`, `focus:ring-2 ring-accent` |

## Shape Language

| Radius | Usage |
|--------|-------|
| 0 | Minimal, precise forms |
| 4px (sm) | Cards, inputs, most elements |
| 6px | Buttons, accents |
| Full | Avatar, circular badges |

## Elevation & Shadow

| Level | Shadow | Use Case |
|-------|--------|----------|
| Base | None | Backgrounds, inputs |
| Subtle | `shadow-subtle: 0 2px 8px rgba(0,0,0,0.08)` | Cards, hover states |
| Elevated | `shadow-elevated: 0 12px 32px -8px rgba(0,0,0,0.15)` | Modals, dropdowns, prominent cards |
| Card | `shadow-card: 0 4px 16px rgba(0,0,0,0.06)` | Template preview cards |

## Transitions & Motion

| Class | Duration | Curve | Usage |
|-------|----------|-------|-------|
| transition-smooth-fast | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover states, quick feedback |
| transition-smooth-base | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Default interactions |
| transition-smooth-slow | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Panel opens, major layout shifts |

## Component Patterns

- **Buttons**: Primary (indigo bg, white text), Secondary (muted bg, foreground text), Danger (red)
- **Inputs**: Light gray border, subtle focus ring in teal accent
- **Cards**: White/dark backgrounds, minimal borders, soft shadows
- **Badges**: Teal accent bg for creative sections, muted for standard tags
- **Dividers**: `border-border` on `border-b` or `border-r`, no shadows

## Template Preview Visual System

- 12 templates displayed in 3-col grid
- Each card shows scaled resume preview with typography overlay
- Hover state: `shadow-elevated`, slight scale-up (`transform scale-105`)
- Badge overlay in top-right corner (template category: "Modern", "Minimal", "Creative")
- Accent teal underline on template title

## Split-Screen Editor

- Left panel: Form editor with section inputs (Professional Summary, Experience, Education, Creative Sections)
- Vertical divider: `border-r border-border` with subtle background gradient
- Right panel: Live preview of resume rendering with template applied
- Synchronized scroll: Preview scrolls with editor

## Dark Mode Strategy

- Toggle in header/settings
- Deep navy backgrounds (`0.13 0.01 250`)
- Bright indigo primary (`0.72 0.16 265`)
- Off-white foreground (`0.94 0.01 60`)
- Teal accent maintains vibrancy (`0.62 0.21 180`)
- Card backgrounds slightly lighter than main background for separation

## Differentiation: Signature Details

1. **Premium Card Elevations**: Template preview cards use elevated shadows; no flat cards
2. **Accent Teal Accents**: Creative resume sections marked with teal badges and underlines
3. **Geometric Typography**: Space Grotesk display font creates distinctive, modern headings
4. **Precision Spacing**: 8px grid, 16px gaps between major sections
5. **Minimal Ornamentation**: Focus on whitespace, not decoration; let content breathe
6. **Strong Hierarchy**: Size (32px/24px/16px/14px) + weight (600/700 on headings)

## Constraints

- No gradients on text or backgrounds (only in accent highlights if needed)
- No rounded corners >6px (precision over softness)
- No animations that distract from content
- Colors always OKLCH tokens, never hex/rgb
- Consistent 8px baseline grid
- All interactive elements have clear focus states
