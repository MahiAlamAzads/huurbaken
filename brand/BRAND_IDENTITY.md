# Huurbaken Brand Identity

**Huurbaken Immobilien GmbH** (fictional German direct buyer of rented residential homes and apartment buildings) combines German institutional solidity with Dutch clarity and directness. The name *Huurbaken* ("Rental Beacon") represents a steady, transparent point of orientation for property owners selling tenanted real estate without brokers or public listings.

## Logo Assets

All vector assets are stored in [`/brand`](./) and mirrored in `/apps/web/public/brand/`:

| Asset | File | Usage |
| :--- | :--- | :--- |
| **Primary Mark** | `huurbaken-logo-mark.svg` | Square icon, watermarks, badges, social avatars |
| **Full Lockup (Light)** | `huurbaken-logo-full.svg` | Light limestone / white headers and documents |
| **Full Lockup (Dark)** | `huurbaken-logo-full-dark.svg` | Deep Pine dark backgrounds and footers |
| **Favicon** | `favicon.svg` | Browser tab icon (also mounted at `apps/web/src/app/icon.svg`) |

### Symbol Rationale
The geometric emblem unites three ideas in one crisp architectural form:
1. **Gabled German Residential Architecture** — two symmetrical load-bearing piers rising to a pitched roofline.
2. **The Beacon (*Baken*)** — a centered warm-brass lantern diamond and column symbolizing reliable valuation and guided completion.
3. **Subtle `H` Monogram** — formed by the paired pillars and central beacon bridge.

---

## Color Palette

| Role | Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Brand** | Deep Pine | `#132A24` | `19, 42, 36` | Primary buttons, display headings, dark sections, favicon container |
| **Primary Hover** | Deep Forest | `#1D3E35` | `29, 62, 53` | Hover/active states for primary actions |
| **Brand Accent** | Architectural Brass | `#B8864B` | `184, 134, 75` | Logo beacon, editorial rules, key highlights on light surfaces |
| **Accent (On Dark)** | Warm Ochre Brass | `#C99A5E` | `201, 154, 94` | High-contrast accent on Deep Pine surfaces |
| **Accent Tint** | Sand Mist | `#F3ECE1` | `243, 236, 225` | Subtle callout badges, icon containers, active step highlights |
| **Page Canvas** | Warm Limestone | `#FAF8F4` | `250, 248, 244` | Primary page background |
| **Surface / Card** | Crisp Paper | `#FFFFFF` | `255, 255, 255` | Elevated cards, lead capture form containers |
| **Secondary Surface** | Architectural Mist | `#F1EFE9` | `241, 239, 233` | Alternating editorial bands and table headers |
| **Text Primary** | Charcoal Ink | `#18201E` | `24, 32, 30` | Body copy (>14:1 contrast on `#FAF8F4`) |
| **Text Muted** | Slate Stone | `#53605C` | `83, 96, 92` | Captions, secondary labels (>6:1 contrast on `#FAF8F4`) |
| **Border Subtle** | Hairline Travertine | `#E2DDD4` | `226, 221, 212` | Card outlines, section dividers |
| **Border Input** | Accessible Stone | `#7A766E` | `122, 118, 110` | Form control borders meeting non-text contrast guidelines |
| **Success** | Botanical Green | `#1E6B4B` | `30, 107, 75` | Inquiry confirmation states and verification badges |
| **Destructive** | Terracotta Crimson | `#B42318` | `180, 35, 24` | Validation error states |

---

## Typography

| Role | Font Family | Weights | Source |
| :--- | :--- | :--- | :--- |
| **Display & Headings** | `Google Sans` | 500, 600, 700 | Google Fonts (`Google Sans`) |
| **Body & UI Copy** | `Google Sans Text` (fallback: `Google Sans`, `system-ui`, `sans-serif`) | 400, 500, 600 | Google Fonts (`Google Sans Text`) |
| **Reference IDs & Metrics** | `Google Sans Code` (with `tabular-nums`) | 400, 500 | Google Fonts (`Google Sans Code`) |

- **Display Tracking**: `-0.025em` on hero and section headings for sharp architectural composure.
- **Numeric Precision**: `font-variant-numeric: tabular-nums` applied to prices, unit counts, response timelines, and inquiry reference numbers (`HB-2026-XXXX`).
