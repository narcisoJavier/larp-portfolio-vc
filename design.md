---
colors:
  canvas: "#E6EAE6"
  surface: "#F5F7F4"
  surface_soft: "#D5DBD5"
  surface_contrast: "#151E1C"
  surface_contrast_soft: "#1D2926"
  ink: "#151E1C"
  ink_secondary: "#36423E"
  ink_muted: "#4F5C57"
  ink_dark: "#F2F5F2"
  ink_dark_muted: "#96A59F"
  border: "#B8C2BC"
  border_strong: "#151E1C"
  border_interactive: "#687570"
  accent_iron: "#B83B28"
  accent_iron_hover: "#992E1E"
  accent_celadon: "#1C5949"
  accent_cobalt: "#24496E"
  accent_ochre: "#8F5710"
  error_tint: "#FFF5F3"
  white: "#FFFFFF"
  # Logo-adaptive NAS stage interiors
  nas_bay_dark: "#17211E"
  nas_bay_hover: "#1E2A27"
  nas_latch_dark: "#0C1110"
  stage_geo_core: "#0E6E47"
  stage_geo_mid: "#07442B"
  stage_geo_edge: "#042618"
  stage_geo_ring: "#5EC2A6"
  stage_tether_top: "#090B0F"
  stage_tether_bot: "#10151F"
  stage_tether_ice: "#94C5FF"
  stage_campus_core: "#FBF7ED"
  stage_campus_mid: "#F2E9D5"
  stage_campus_edge: "#E4D7BC"
  stage_campus_terra: "#A8381B"
  stage_os_core: "#232836"
  stage_os_mid: "#14171D"
  stage_os_edge: "#0D0F14"
  stage_os_crimson: "#C9242B"
  # Expansion shelf dark stage backdrops
  shelf_nooble_core: "#16362B"
  shelf_nooble_mid: "#0E201A"
  shelf_runo_core: "#2E2010"
  shelf_runo_mid: "#20160B"
  shelf_runo_edge: "#140D06"
  shelf_container_core: "#14222B"
  shelf_power_core: "#241D13"
  shelf_power_mid: "#16130E"
  shelf_power_edge: "#0D0B08"
  shelf_smtp_core: "#281519"
  shelf_smtp_mid: "#161012"
  shelf_vision_mid: "#0E1816"
  border_dark_muted: "#2C3935"
  accent_iron_dark: "#F07A67"
typography:
  display: "Barlow Condensed, sans-serif"
  body: "Plus Jakarta Sans, sans-serif"
  mono: "JetBrains Mono, monospace"
spacing:
  base_unit: "4px"
  left_rail_width_desktop: "68px"
  content_max_width: "1380px"
  section_padding_y: "96px"
  section_padding_x_desktop: "48px"
  section_padding_x_mobile: "20px"
radii:
  card: "2px"
  button: "2px"
  badge: "2px"
  emblem: "9999px"
motion:
  ease_standard: "cubic-bezier(0.22, 1, 0.36, 1)"
  duration_fast: "160ms"
  duration_normal: "420ms"
---

# Design Specification — Editorial Systems Portfolio

## Visual Identity (`antialgorithm` Architecture)

Built around neutral cool-mineral surfaces (`#E6EAE6` / `#F5F7F4`), anodized wet-basalt structural containers (`#151E1C`), strong diagonal geometry, and clean semantic accent pigments:

- **Color & Material System**:
  - **Mineral Canvas (`#E6EAE6`)**: Cool neutral ground across primary light sections.
  - **Elevated Surface (`#F5F7F4`)**: Active project plates, profile cards, and inquiry form with a crisp `1px` top highlight (`rgba(255,255,255,0.92)`).
  - **Matte Muted Surface (`#D5DBD5`)**: Resting filter tabs, skill tiles, additional repo rows, and lower bands (`SkillsSection`, `TimelineSection`).
  - **Wet Basalt (`#151E1C` / `#1D2926`)**: Fixed navigation rail, hero diagonal panel, 4-bay NAS housing, sticky proof console, academic card, and closing footer stage.
  - **Semantic Accent Pigments**:
    - Vermilion (`#B83B28` / `#F07A67` on dark): Third blade of `III` emblem, Hero display word `NARCISO`, live deploy / primary CTAs.
    - Deep green (`#1C5949` / `#5EC2A6` on dark): Web & GIS (`geoCradle`, Education).
    - Slate blue (`#24496E` / `#7CB1E8` on dark): Systems & Backend (`Tether`, `Campus Navigator CS312`, Engineering).
    - Ochre (`#8F5710` / `#E5A94C` on dark): Tools & Desktop (`MultiTask ContextSwitch`, DevContainers, `rUNOdeck`, Certifications).
- **Positioning**: Computer Science student (Saint Louis University, Class of 2027) pursuing Software Engineering, Systems, Backend, and Full-Stack roles. Unity 3D / Game-Dev positioning is intentionally excluded.

## Composition & Section Order (Question-Led Rhythm)

1. **Pinned Wet-Basalt Rail (`StudioTopNav`)**: `68px` fixed left structural spine on `lg+` screens with circular iron-oxide Split-Lintel `III` seal (`HalftoneRomanBadge`), 5 anchors (`Work`, `Stack`, `About`, `Path`, `Reach`), GitHub/LinkedIn links, and `CV` link; collapses to a sticky twilight basalt top bar + labeled `Menu` drawer on `< lg`.
2. **Hero (`HeroSection`)**: Diagonal mist-to-basalt fault plane split by a celadon contour line, diagonally tilted animated Three.js wireframe waveform (`HeroThreeBackground`), monumental single-word iron-oxide `NARCISO` behind Narciso III Javier's transparent portrait cutout (`public/portrait-cutout.png`), interactive upright Split-Lintel `III` upper-right emblem (`HalftoneRomanHeroMark`, two upright wet-basalt pillars plus a milled vermilion third pillar) that jumps to Featured Projects, and a quiet, unboxed `Open to roles` anchor paired with `View Work` and `Contact` actions inside the lower basalt wedge.
3. **Featured Projects (`ProjectsSection`)**: Immediate answer after the fold — domain filters (`All Work`, `Systems & Backend`, `Web & GIS`, `Tools & Desktop`) paired with a **Persistent Single-Canvas Scroll-Driven 4-Bay NAS Monolith**:
   - **Sticky Desktop Runway & Pure Rectangular Enclosure**: Smoothly cycles drives on scroll with Lenis lockstep + boundary hysteresis (`geoCradle` -> `Tether` -> `Campus Navigator CS312` -> `MultiTask ContextSwitch`) while supporting direct click and arrow-key drive mounting without bottom stands or decorative LED clusters.
   - **Closed Drives**: Unified matte wet-basalt slats (`#17211E`) with machined vent slits, clean display titles, and recessed pull-handle bars flanking a persistent central showcase bay.
   - **Mounted Drive — Edge-to-Edge Logo-Adaptive Stage + Minimal Spec Plate**: Left panel adapts its world per logo (`geoCradle`, `Tether`, `Campus Navigator CS312`, `MultiTask ContextSwitch`) paired with a persistent single `<ProjectShowcase3D>` WebGL canvas (`variant="stage"`, texture-cached). Right panel presents concise title, problem summary, expandable `Architecture +` drawer, stack chips, and GitHub/Live links.
   - Followed directly below by the **Interactive Expansion Bench (`MoreWorkShelf`)** pairing a left visual stage (`Nooble` live UI screenshot, `rUNOdeck` hardware rig + icon, `OpenCode-VSCode-Setup` DevContainer isolation schematic, `asus-power-plan` wattage clamp curve, `XGBert-SMTP-Gateway` mail pipeline, `Hand Sign Recognition CNN` vision pipeline) with a right keyboard-navigable cartridge ledger.
4. **Stack in Production (`SkillsSection`)**: Unified Glaze Kiln Wall pairing a sticky left wet-basalt Live Proof Console (`aria-live="polite"`) with 4 right-hand ceramic domain slabs whose matte stoneware tool buttons fire into their domain glaze on click to inspect verified GitHub repository evidence.
5. **About (`AboutSection`)**: Baguio Monograph Split pairing a wet-basalt SLU academic spec monolith (`Expected June 2027`, `GPA 3.53`) with a glazed porcelain monograph slab and credentials footer row.
6. **Build Log (`TimelineSection`)**: Diagonal elevation ascent (`2023 – 2027`) across raw stoneware ground with horizontally legible ceramic plinths stepped chronologically.
7. **Contact & Footer (`ContactSection`, `FooterSection`)**: Diagonal stoneware-to-basalt transition cut opening into a full twilight basalt closing stage with poster-scale `mailto:renzoj156@gmail.com` + `Copy email`, availability card, kiln-fired porcelain Resend inquiry form (`/api/inquiry`), and matching basalt footer with the `III` seal.
