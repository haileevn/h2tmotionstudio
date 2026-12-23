# H2T project instructions

## Standing design preference

Hải requested on 20 December 2026 that **all web projects use unslop by default**. Apply it whenever creating, developing, reviewing or polishing a web interface; the user does not need to repeat the skill name. Keep project names beginning with H2T unless Hải chooses otherwise.

Use the installed personal skills named `unslop` and `h2t-design-system`. Unslop guides the design process; H2T Design System records the shared foundations and product-specific character. Source: https://github.com/haileevn/unslop. If the skill is unavailable in a different environment, read or install that source before a substantial UI redesign; do not claim it is installed on the user's local device without doing so.

Derive a distinct direction from the product. Preserve its brand, features, content, accessibility and responsive behavior. Improve spacing, color, icons, copy, typography, layout, details, visuals and motion in that order. Do not turn every H2T project into the same template.

## H2T Motion Studio direction

- Product: choose, customize and export reusable animated SVG icons and Chibi.
- Character: precise, friendly and playful in the artwork.
- World: a vector designer's workbench, with graphite paper and ink for the interface.
- Color belongs in real icons and characters; controls and navigation stay quiet.
- Preview framing, pixel dimensions and replay controls are the repeating product detail.
- Preserve Fun/Chibi animations: they are requested product content. Use hover/focus and replay intentionally, and respect reduced-motion settings.
- Keep Vietnamese labels readable. Use actual counts from the asset data.
- Use the environment's supported browser, storage and Sites publishing workflow.

Before publishing, run the existing validation and check the changed screen at desktop and mobile sizes. Do not add implementation-mirroring tests for styling-only edits.

Unslop method attribution: Damir Sokolovsky (@heydamir), CC BY 4.0.

## Reusable scenes and event-driven stories

- stories.js uses idle → received → preparing → ready, driven only by explicit events. Never let a decorative timer decide that a real order is ready.
- Studio controls and standalone example pages are simulations; keep that context clear.
- scenes.js exports HTML/React and a mount API. Connect primary actions with onAction in a real application, and keep text readable when motion is disabled.
- Public brand tokens and guidance live in dist/design-system. Keep the light/dark project accents consistent with the personal H2T Design System skill.
- Validate the state transitions and exported artifacts after changing these modules.

## H2T Classic Signature

- Use the original `dist/lib/signature.js` family for professional H2T interface icons when it fits the product. Keep the existing Classic and Fun collections available.
- Preserve the 24-unit grid, consistent stroke, deliberate 45-degree clipped corners and twin functional rails. The semantic silhouette must stay clear at 20–24 px.
- The separate `h2t-mark` is a brand asset, not a watermark to place on every icon or a replacement for an established business logo.
- Keep the base silhouette visible; animate a meaningful detail with an action and settle. Default to one pass, and honor explicit motion-off and reduced-motion settings.
- Check the actual `SIGNATURE_ICONS` metadata before selecting a glyph. Use the real `renderSignatureIcon` and `mountSignatureIcon` exports; do not invent an npm package.
- See `dist/design-system/signature.md` for the public identity and integration guide.

## H2T Premium

- Use `dist/lib/premium.js` when the brief calls for a softer, flowing professional H2T icon family. Premium is a family name, not a paid tier or a replacement for Classic Signature.
- Preserve the original rounded paths, paired functional curves, clear openings, 24-unit grid and consistent 1.65 stroke. Keep the meaning legible at 16–24 px.
- Keep a stable base and let the meaningful detail move gently, then settle. Default to a single 800 ms pass; respect explicit motion-off and reduced-motion preferences.
- Choose one coherent icon family within an interface role. Keep the sharper Signature family available when its character fits the product.
- Use the real `PREMIUM_ICONS`, `PREMIUM_ANIMATIONS`, `renderPremiumIcon` and `mountPremiumIcon` exports. Refer to `dist/design-system/premium.md` for integration; never invent a package name.

## H2T Nagi Signature

- Hải approved Nagi B (Bold), design version 2: relaxed almond eyes, defined short muzzle and cheek, a thick flowing S neck, compact asymmetric coil and an upward hook tail. Two tapered ivory temple strokes, one shorter, carry the H2T identity. Use canonical jade/ivory colors from `NAGI_PALETTE`; inspect `dist/assets/nagi-bold-master.png` before extending the artwork.
- Give states meaningful whole-body poses. The default pose and small mark suggest the numeral 2; sleeping rests the head on the coil, working leans down and celebration opens the body upward. Avoid returning to a thin diagonal neck, dot-eye face, pink cheeks or identical bodies differentiated only by a badge. Keep the identity consistent at 128 px without motion.
- `nagi-bold-master.png` is the approved static illustration; `nagi.js` is its interactive vector adaptation. Keep both roles clear. Use scoped SVG gradients for sculpted color, without claiming that SVG or PNG is a real-time 3D model.
- Build the connected neck, belly and coil from closed filled contours with explicit gradient coordinates. Do not assemble the anatomy from thick gradient strokes, rectangular cuts or separately moving seam patches. Review all 12 actual rendered poses and their motion extremes; valid SVG/XML alone does not establish visual correctness.
- Keep Nagi's dedicated studio separate from the original six Chibi characters. Nagi serves ecosystem branding and shared touchpoints; Mập, Mầm and the other project characters retain their roles.
- Use `dist/lib/nagi.js` and its actual `NAGI_STATES`, `renderNagi`, `renderNagiMark`, `mountNagi` APIs. The small mark is a separate simplified asset, not an automatic replacement for the Site or business logo.
- State changes come from real application results. Replay, timers and decorative motion must never progress workflow, confirm payment or declare an operation successful. Default to one gentle pass and honor global motion-off and reduced-motion preferences.
- Read `dist/design-system/nagi.md` before integrating the character into another project. Keep exported SVG self-contained and instance scopes independent.

## DESIGN.md workflow
Read root DESIGN.md before UI changes; keep its public copy dist/design-system/DESIGN.md synchronized. Use the Awesome DESIGN.md structure as a reference, H2T identity as the authority and Unslop for craft.
