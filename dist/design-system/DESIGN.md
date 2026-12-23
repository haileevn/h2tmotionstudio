# H2T Motion Studio — Design Edition

## 1. Visual theme and atmosphere
A precise, tactile creative workbench. Graphite paper and ink frame colorful SVG, Nagi, shader and fluid specimens. Keep existing H2T identity. Reference: VoltAgent/awesome-design-md (https://github.com/VoltAgent/awesome-design-md), specifically its nine-section document structure and README descriptions of Linear (precision), Vercel (monochrome), and Storybook (component workshop). This is an original H2T synthesis, not a copy of their brand files.

## 2. Color palette and roles
Use existing styles.css semantic tokens. Light: background #fafafa, surface #ffffff, ink #202023, secondary #535359, muted #737379, line #e5e5e7, accent #5b4fc7. Dark: background #151517, surface #1c1c1f, ink #eeeeef, secondary #b8b8be, muted #96969d, line #303034, accent #b8aafa. Accent means selection or focus; not decoration. Keep shader colors inside specimen.

## 3. Typography
System sans with Vietnamese support; 16px body, 14px controls, 12px metadata, 28–36px page title. Weight 400/500, 600 sparingly. Mono for code, time and dimensions; tabular figures.

## 4. Components
Quiet sidebar, active rail, neutral secondary controls, solid primary actions. 8px control radius, 12px specimen radius, visible focus. GPU stage dark independent of shell. Keep all real actions and accessible labels.

## 5. Layout
4px rhythm; 16px panel padding, 24px panel gaps, 32px desktop page edges. Existing sidebar and inspector layout; do not replace with marketing cards. Code and stage share space, timeline spans its workspace.

## 6. Depth and elevation
Hairline borders and surface steps; shadows only for overlays. No glowing shell, gradient text or decorative glass. Effects inside previews are intentional content.

## 7. Do and don't
Preserve routes, exports, Nagi master, icon families and GPU fallback. Never fabricate state or performance. Follow Unslop (Damir Sokolovsky, CC BY 4.0) and H2T Design System. Do not import third-party logos, fonts or proprietary assets.

## 8. Responsive behavior
Keep existing 960px navigation collapse and 850px Forge stack; mobile controls at least 44px high, code scrolls internally, previews remain legible. Respect keyboard focus and reduced motion.

## 9. Agent prompt guide
Read AGENTS.md, DESIGN.md and dist/design-system/brand.md before editing UI. Apply Unslop passes in order. Preserve functionality; use semantic tokens and existing modules. Validate desktop/mobile, both themes and reduced motion; report actual tests and gaps. Reference source: https://github.com/VoltAgent/awesome-design-md (MIT repository); no upstream design files bundled.
