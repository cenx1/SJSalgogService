# Design System Specification: High-Octane Precision

## 1. Overview & Creative North Star

### The Creative North Star: "Precision Engineering"
This design system is built to mirror the aesthetic of high-performance automotive engineering: dark, high-contrast, and surgically precise. We are moving away from the "template" look by treating the UI as a high-end digital machine. The experience should feel like a premium dashboard—functional, authoritative, and intentionally deep.

**Breaking the Template:**
To achieve a signature look, we avoid the "card-on-gray" monotony. We utilize **intentional asymmetry**, where text-heavy sections are balanced by high-velocity photography. We use **overlapping elements** (e.g., images breaking the container bounds) and a drastic typography scale to create an editorial feel that feels custom-built for the automotive industry.

---

## 2. Colors

The palette is rooted in deep obsidian tones, punctuated by a high-visibility primary yellow that demands action.

### Primary Palette
- **Background (`#0e0e0e`)**: The foundation. A near-black that provides infinite depth.
- **Primary (`#fefe23`)**: The "Action Yellow." Used for primary CTAs and critical status indicators.
- **Secondary (`#fedb42`)**: A warmer, gold-leaning yellow for supporting accents and highlights.
- **Surface Tiers**:
    - `surface-container-lowest`: `#000000` (Used for deep background wells)
    - `surface-container-low`: `#131313` (Standard section background)
    - `surface-container-high`: `#201f1f` (Raised card states)

### The "No-Line" Rule
**Explicit Instruction:** Junior designers are prohibited from using 1px solid borders to define sections. Boundaries must be created through background color shifts. For example, a `surface-container-high` card sits on a `surface-container-low` section. The contrast in value defines the edge, not a line.

### Glass & Gradient Rule
To prevent the UI from feeling "flat," use semi-transparent surface colors with `backdrop-blur: 20px` for floating navigation bars or overlays. For main CTAs, apply a subtle linear gradient from `primary` (`#fefe23`) to `primary-container` (`#f0f000`) at a 135-degree angle to add a metallic, high-tech sheen.

---

## 3. Typography

The typography strategy pairs the technical precision of **Inter** with the bold, industrial character of **Manrope**.

*   **Display & Headlines (Manrope):** These are the "Engine" of the brand. Wide, confident, and authoritative. 
    *   `display-lg` (3.5rem): Used for hero titles to create immediate impact.
    *   `headline-md` (1.75rem): Used for section headers to ground the user.
*   **Body & Labels (Inter):** The "Service Manual." Built for maximum legibility in high-pressure environments.
    *   `body-md` (0.875rem): Standard reading text. Increased line-height (1.6) for readability against the dark background.
    *   `label-md` (0.75rem): Used for technical specs, metadata, and eyebrow text.

**Hierarchy Note:** Always use uppercase for `label` styles with increased letter-spacing (0.05em) to evoke a professional, high-tech diagnostic feel.

---

## 4. Elevation & Depth

We eschew traditional "Drop Shadows" in favor of **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-highest` (`#262626`) component should only ever be placed on a `surface-container-low` (`#131313`) background. This creates a soft, natural lift.
*   **Ambient Shadows:** If a component must "float" (e.g., a modal), use an ultra-diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)`. The shadow must never look like a "glow"; it should look like an absence of light.
*   **The Ghost Border:** If accessibility requires a container edge, use `outline-variant` at 15% opacity. It should be felt, not seen.
*   **Signature Texture:** Use a 5% opacity "Grain" overlay across the entire background to mimic the texture of carbon fiber or cast iron, breaking the digital sterility of hex #0e0e0e.

---

## 5. Components

### Buttons
*   **Primary:** Background: `primary`; Text: `on-primary` (#616100); Radius: `md` (0.375rem). Bold, high-contrast, no border.
*   **Secondary (Ghost):** Background: Transparent; Border: `primary` (1px); Text: `primary`.
*   **State:** On hover, the primary button should shift to `primary_fixed_dim` with a subtle `primary` outer glow.

### Cards
*   **Style:** No borders. Background: `surface-container`. Radius: `lg` (0.5rem). 
*   **Layout:** Use vertical white space (32px - 48px) to separate content blocks within the card. Never use horizontal dividers.

### Input Fields
*   **Style:** Background: `surface-container-highest`. 
*   **Focus State:** The label shifts to `primary` and the bottom edge gains a 2px `primary` highlight. This mimics a diagnostic tool's active input.

### Diagnostic Chips
*   **Action Chips:** Used for "Services" (e.g., "Brake Repair"). Rounded `full`, background `surface-variant`, text `on-surface-variant`.

---

## 6. Do's and Don'ts

### Do:
*   **Use High-Octane Imagery:** Only use high-resolution photography with deep blacks and high-contrast lighting.
*   **Respect the Void:** Use generous white space (or "dark space") to allow the yellow accents to "pop."
*   **Asymmetric Grids:** Align text to a 12-column grid but allow images to span 7 columns while text spans 5 to create a dynamic, editorial rhythm.

### Don't:
*   **Don't use pure White (#FFFFFF) for body text:** Use `on-surface-variant` (`#adaaaa`) for long-form body text to reduce eye strain in dark mode. Reserve pure white for headlines.
*   **Don't use default rounded corners:** Avoid the "bubbly" look. Keep all radii between 4px and 8px to maintain a professional, industrial feel.
*   **Don't use Dividers:** If you feel the need to add a line to separate content, increase the padding by 24px instead. Vertical rhythm is our primary separator.