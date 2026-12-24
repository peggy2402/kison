# KISON SOFTWARE — Anti-AI-Slop & Brand UI Rules

## 1. Brand Identity
- **Brand Name:** KISON SOFTWARE (`KS`)
- **Primary Colors (Strict):**
  - Orange: `#FE741F`
  - Royal Blue: `#2934BC`
- **Supporting Colors:**
  - White: `#FFFFFF`
  - Dark Navy: `#111827`
  - Light Background: `#F7F8FC`
  - Neutral Gray: `#6B7280`
- **Logo:** Always use `/public/assets/images/logo.png` via `BrandLogo` component. Preserve proportions.

## 2. Anti-AI-Slop Design Rules
- **NO** generic rainbow gradients, neon blobs, or excessive glassmorphism.
- **NO** emoji-based icons anywhere in UI or headings (use `lucide-react` exclusively).
- **NO** generic stock photos of people in offices; use custom software-interface compositions (`ProjectPreviewFrame`) or real product screenshots.
- **NO** fabricated metrics, client logos, awards, or testimonials. Use explicit placeholders until real data is provided.
- **Typography:** Swiss-inspired hierarchy (`Plus Jakarta Sans` + `JetBrains Mono` for technical labels and indices).

## 3. Localization Rule
- Default language MUST be **Vietnamese (`vi`)**.
- All UI copy, navigation, and data structures must support seamless switching between `vi` and `en`.
