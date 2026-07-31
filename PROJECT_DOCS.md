# E-MEP Services - Official Project Documentation & Changelog

This document serves as the **master reference manual** for the **E-MEP Services** web application codebase. Every new requirement, architecture rule, component structure, and code modification is documented here for reference.

---

## 📌 Project Overview & Brand Identity

- **Company Name**: E-MEP Services (شركة E-MEP للأنظمة الكهروميكانيكية للهندسة والمقاولات)
- **Primary Domain**: Mechanical, Electrical, Plumbing, Firefighting (MEP) Contracting & BIM 3D Digital Engineering.
- **Brand Colors**:
  - **Crimson Red**: `#D31019` & `#FF1E27` (Primary glow and brand accents)
  - **Deep Charcoal / Carbon Black**: `#0A0A0C` & `#131317` (Dark luxury background theme)
  - **Metallic Silver**: `#C0C5CE`
- **Primary Language**: **English (EN)** default with instant **Arabic (AR)** toggle support & RTL layout.
- **Logo File**: `logo/logo.png`
- **Header Actions**:
  - Language Switcher button (`EN` / `العربية`) & mobile menu toggle.
  - *Header WhatsApp button removed as requested.*
- **404 Page**: Custom `404.html` error page matching the E-MEP Red & Black theme.

---

## 🚀 Hero Canvas & Pinned Scroll-Lock Physics

### 185-Frame Sequence Specs:
- **Image Directory**: `./Animated background images/ezgif-frame-001.jpg` ... `185.jpg`
- **Total Frames**: 185 frames showing building infrastructure transforming with glowing MEP red line circuitry and engineers working on BIM models.

### Scroll-Only Behavior:
1. **Pinned Hero Track**: The Hero container has a tall scroll height (`350vh`), while the canvas viewport is pinned at `position: sticky; top: 0; height: 100vh;`.
2. **Scroll Lock Sequence**:
   - Scrolling down from the top **locks/pins the page viewport** inside the Hero section.
   - Scroll position maps 1:1 directly to frame `1` through `185`.
   - **Mouse movement frame scrubbing is disabled** (reacts exclusively to scroll).
   - **Page Scrolling to section 2 (About Us) is blocked until frame 185 is reached**.

---

## 📁 Modular Directory Structure

```
emep/
├── logo/
│   └── logo.png                # Official company logo
├── Animated background images/ # 185 animation frames (001 to 185)
├── src/
│   ├── styles/
│   │   ├── variables.css       # Design tokens, colors, fonts
│   │   ├── hero.css            # Pinned hero & logo + CTA button styling
│   │   └── sections.css        # Fitted white header logo & About logo backdrop
│   └── modules/
│       ├── heroCanvas.js       # Pinned scroll-lock canvas animation engine (Scroll-only)
│       ├── i18n.js             # Bilingual EN/AR dictionary & switcher
│       ├── contact.js          # Direct Email & WhatsApp inquiry router
│       └── nav.js              # Sticky glass header & mobile menu
├── index.html                  # Main clean HTML layout
├── 404.html                    # Custom 404 Error Page layout
├── style.css                   # Main CSS bundle importing src/styles/*
├── main.js                     # Main JS bundle importing src/modules/*
├── PROJECT_DOCS.md             # MASTER PROJECT REFERENCE MANUAL (THIS FILE)
├── package.json
└── vite.config.js
```

---

## 📜 Changelog & Update History

### [2026-07-29 Update #9] - Header Cleanup & Custom 404 Error Page
- **Header Update**: Removed the WhatsApp CTA button from the sticky top navbar. The header actions now cleanly showcase the language switcher button and mobile toggle.
- **Custom 404 Page**: Created `404.html` with full E-MEP Red & Black branding, 3D gear graphics, bilingual EN/AR text, and a "Return to Home" button.

### [2026-07-29 Update #8] - Scroll-Only Frame Animation & Hero "Request Access" Button
- Disabled mouse movement scrubbing on hero canvas. Added hero CTA button.

### [2026-07-29 Update #7] - 50% Size Reduction for Hero Logo & Glass Panel
- Reduced logo image size by 50%.

### [2026-07-29 Update #6] - Ultra-Subtle Hero White Tint (0.18 Opacity)
- Reduced white background opacity down to 0.18.

### [2026-07-29 Update #5] - Reduced Hero Logo Opacity & Codebase Audit
- Audited JS engine.

### [2026-07-29 Update #4] - White Backdrops for Logo Contrast
- Added white backdrops to hero logo, header logo, and about section logo.

### [2026-07-29 Update #3] - Pure Logo Only & Badge Removal
- Removed text badges and scroll hints.

### [2026-07-29 Update #2] - Scroll-Lock Hero & Modular Architecture
- Added `PROJECT_DOCS.md` master documentation file.

### [2026-07-29 Update #1] - Initial Website Foundation
- Built Vite project.
