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

# Design Specification — 5:35 PM Baguio · Glazed Ceramic Portfolio

## Visual Identity (`antialgorithm` Architecture)

Designed around the highland twilight atmosphere of Baguio City at 5:35 PM paired with kiln-fired glazed ceramic vs. raw unglazed stoneware material states and strong diagonal fault lines:

- **Color & Material System**:
  - **Mist Porcelain Canvas (`#E6EAE6`)**: Cool twilight fog ground across primary light bands.
  - **Kiln-Fired Glazed Porcelain (`#F5F7F4`)**: Active/inspectable project cards, monograph, and inquiry form with a crisp `1px` top specular inset highlight (`rgba(255,255,255,0.92)`).
  - **Raw Unglazed Stoneware (`#D5DBD5`)**: Resting filter tabs, skill tiles, additional repo index rows, and lower-elevation bands (`SkillsSection`, `TimelineSection`).
  - **Wet Basalt (`#151E1C` / `#1D2926`)**: Structural navigation rail, hero diagonal fault wedge, sticky skill proof console, academic spec monolith, and closing contact/footer stage.
  - **Four Semantic Glaze Pigments**:
    - Iron-oxide terracotta (`#B83B28` / `#F07A67` on dark): Brand seal (`III`), giant Hero word `NARCISO`, live deploy / primary CTAs.
    - Benguet pine celadon (`#1C5949` / `#5EC2A6` on dark): Web & GIS (`geoCradle`, Education).
    - Highland rain-cobalt (`#24496E` / `#7CB1E8` on dark): Systems & Backend (`Tether`, `Campus Navigator CS312`, Engineering).
    - Sodium-lamp ochre (`#8F5710` / `#E5A94C` on dark): Tools & Desktop (`MultiTask ContextSwitch`, DevContainers, `rUNOdeck`, Certifications).
- **Positioning**: Computer Science student (Saint Louis University, Class of 2027) pursuing Software Engineering, Systems, Backend, and Full-Stack roles. Unity 3D / Game-Dev positioning is intentionally excluded.

## Composition & Section Order (Question-Led Rhythm)

1. **Pinned Wet-Basalt Rail (`StudioTopNav`)**: `68px` fixed left structural spine on `lg+` screens with circular iron-oxide `III` seal, 5 anchors (`Work`, `Stack`, `About`, `Path`, `Reach`) lit by semantic domain glazes, GitHub/LinkedIn links, and `CV` link; collapses to a sticky twilight basalt top bar + labeled `Menu` drawer on `< lg`.
2. **Hero (`HeroSection`)**: Diagonal mist-to-basalt fault plane split by a celadon contour line, diagonally tilted animated Three.js Cordillera wireframe waveform (`HeroThreeBackground`), monumental single-word iron-oxide `NARCISO` behind Narciso III Javier's transparent portrait cutout (`public/portrait-cutout.png`), halftone `III` upper-right stamp, glazed `geoCradle` quick-card on mist porcelain (bottom-left), and open-to-roles module nested into the wet-basalt wedge (bottom-right).
3. **Featured Projects (`ProjectsSection`)**: Immediate answer after the fold — domain glaze filters paired with a diagonal stepped 12-column cascade (`geoCradle` full-width lead -> `Tether` left -> `Campus Navigator CS312` stepped down right -> `MultiTask ContextSwitch` right-anchored horizontal slab) and glossy ceramic 3D project logo tiles (`ProjectShowcase3D`), followed by unglazed-to-glazed `More Work & Recent Repositories` rows.
4. **Stack in Production (`SkillsSection`)**: Unified Glaze Kiln Wall pairing a sticky left wet-basalt Live Proof Console (`aria-live="polite"`) with 4 right-hand ceramic domain slabs whose matte stoneware tool buttons fire into their domain glaze on click to inspect verified GitHub repository evidence.
5. **About (`AboutSection`)**: Baguio Monograph Split pairing a wet-basalt SLU academic spec monolith (`Expected June 2027`, `GPA 3.53`) with a glazed porcelain monograph slab and credentials footer row.
6. **Build Log (`TimelineSection`)**: Diagonal elevation ascent (`2023 – 2027`) across raw stoneware ground with horizontally legible ceramic plinths stepped chronologically.
7. **Contact & Footer (`ContactSection`, `FooterSection`)**: Diagonal stoneware-to-basalt transition cut opening into a full twilight basalt closing stage with poster-scale `mailto:renzoj156@gmail.com` + `Copy email`, availability card, kiln-fired porcelain Resend inquiry form (`/api/inquiry`), and matching basalt footer with the `III` seal.
