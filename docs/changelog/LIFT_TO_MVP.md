# Changelog: LIFT_TO_MVP

## [0.1.0-mach] — 2026-04-02

### Overview
Executed `LIFT_TO_MVP.edn` programme to lift the HOPE codebase from partial app to MVP.
10 core components created or updated. Skeuomorphic theme applied globally.

---

### Added

#### `src/configs/site.ts` — Central Configuration
- Decoupled nav links, social links (8 platforms), categories (8 types), and theme tokens from components
- Single source of truth for Navbar, Footer, Profile, and Categories

#### `src/css/skeuomorphic.css` — Theme Layer
- Complete Frutiger Aero / Skeuomorphic utility CSS system
- Classes: `.skeuo-card`, `.skeuo-btn`, `.skeuo-tag`, `.skeuo-inset`, `.skeuo-progress`, `.skeuo-heading`
- Dark/light mode support with glassmorphism, inner shadows, depth illusions
- Indicator lights for social proof (`.skeuo-indicator`)
- Accordion/dropdown primitives
- Scroll progress bar override

#### `src/components/UI/DynamicBackground.astro`
- Full-screen background with preloaded imagery (humanity/care theme)
- Ambient gradient overlay with drift animation
- Noise texture layer, optimized with `will-change` and preload hints

#### `src/components/UI/UrgentRequests.astro`
- Pinned/urgent requests section with tag cloud filter buttons
- Metadata: priority badges, verification, progress bars, timestamps, amounts
- Empty state with call-to-action

#### `src/components/UI/LiveRequests.astro`
- Scrollable live requests feed with load-more button
- Sort/filter tag cloud, metadata (classification, tags, timestamps)
- Link to full requests page

#### `src/components/UI/NetworkStatus.astro`
- 4-metric dashboard: Active Users, Active Requests, Completed, Total Moved
- Animated hover effects on metric cards

#### `src/components/UI/AboutHope.astro`
- "Why HOPE?" section with 5 core values
- Clickable modal for each value with detail expansion
- Values: Zero Fees, Verifiable, Community-Built, Uncensorable, Queer Rights

---

### Updated

#### `src/components/Navbar.astro`
- Full revamp: floating glass nav with `skeuo-floating-nav`
- Logo with gradient cross icon + serif title
- Working dark mode toggle (skeuomorphic slider)
- Animated wallet connect icon → modal with MetaMask, WalletConnect, Coinbase
- Clean mobile hamburger, responsive breakpoints
- Removed WalletDirector solid-js dependency from navbar

#### `src/components/CoverHero.astro`
- HOPE acronym fully expanded (Helping Other People Exist) with gradient highlights
- Aligned layout with grid below via `skeuo-card` container
- Backdrop blur, meta bar with mach version, GitHub link, license badge
- Pulsing cross decorative element

#### `src/components/widget/Profile.astro`
- 8 social link platforms with share button (Web Share API + clipboard fallback)
- Animated avatar with hover zoom
- Sponsor/social proof accordion with indicator lights and avatar cards
- Sticky behavior preserved

#### `src/components/widget/Categories.astro`
- Color-coded tag pills with left-aligned icons from config
- Merges site-defined categories with content collection categories
- Hover animations matching skeuomorphic style

#### `src/components/Footer.astro`
- Corporate-level footer with site stats bar (money moved, people helped, time live)
- 3-column link grid: Platform, Support, Legal
- 8 social media icon links
- Version badge, author attribution, sitemap link

#### `src/pages/index.astro`
- Rewired to compose all new UI sections in order:
  Hero → Urgent → Live → Network → About HOPE

#### `src/layouts/MainGridLayout.astro`
- Integrated `DynamicBackground` component (replaces old static bg divs)
- Added `skeuomorphic.css` stylesheet link

#### `src/config.ts`
- Profile updated: name "Arepo Desir", real bio, GitHub/X/Ko-fi links

---

### Build
- **Status**: ✅ PASS
- **Pages**: 13 built in 4.02s
- **Indexed**: 713 words across 13 pages
