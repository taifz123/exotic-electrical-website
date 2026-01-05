# Website Design Brainstorming for Exotic Electrical PTY Ltd

## Design Philosophy 1: Industrial Neon
<response>
<text>
**Design Movement**: Cyberpunk Industrial
**Core Principles**: High contrast, technical precision, energy flow, modern reliability
**Color Philosophy**: Dark background (#020010) to represent the void/night, with electric cyan (rgba(0, 255, 255, 1)) and neon blue accents representing electricity and power. This aligns with the "Pulsar Grid" component provided.
**Layout Paradigm**: Asymmetric grid with floating elements. Sections are defined by light borders rather than solid backgrounds.
**Signature Elements**:
1.  **Pulsar Grid Background**: The interactive canvas component provided in the prompt.
2.  **Circuit Board Traces**: Subtle SVG lines connecting sections.
3.  **Glowing Borders**: Elements have a faint glow to simulate powered components.
**Interaction Philosophy**: "Live Circuit" - Hover effects trigger a surge of brightness or a "power on" animation.
**Animation**: Smooth, continuous pulse animations. Elements fade in with a "power up" sequence (flicker then steady).
**Typography System**:
*   Headings: **Orbitron** or **Rajdhani** (Tech/Futuristic sans-serif) - Bold, uppercase.
*   Body: **Inter** or **Roboto** - Clean, legible, high readability against dark backgrounds.
</text>
<probability>0.05</probability>
</response>

## Design Philosophy 2: Clean Corporate Power
<response>
<text>
**Design Movement**: Modern Swiss Style with a Tech Twist
**Core Principles**: Trust, clarity, professionalism, established expertise (8 years in business).
**Color Philosophy**: Deep Navy Blue and Safety Orange/Yellow accents. White background for content areas to ensure maximum readability for commercial clients.
**Layout Paradigm**: Solid, block-based layout with clear hierarchy. Split screens for services (Industrial/Commercial/Domestic).
**Signature Elements**:
1.  **Bold Typography**: Large, confident headlines.
2.  **Iconography**: Simple, stroke-based icons for services.
3.  **Service Cards**: Clean cards with subtle drop shadows.
**Interaction Philosophy**: "Solid State" - Interactions are snappy and immediate. Buttons depress slightly; cards lift.
**Animation**: Minimal. Fade-ins for content as you scroll.
**Typography System**:
*   Headings: **Montserrat** - Geometric, strong.
*   Body: **Open Sans** - Neutral, friendly.
</text>
<probability>0.05</probability>
</response>

## Design Philosophy 3: Electrified Glass
<response>
<text>
**Design Movement**: Glassmorphism / Neo-Brutalism
**Core Principles**: Transparency, depth, raw energy, structural integrity.
**Color Philosophy**: Dark grey/black backgrounds with frosted glass overlays. Electric blue and vibrant yellow gradients for text and buttons.
**Layout Paradigm**: Overlapping layers. Content floats above the background (the Pulsar Grid).
**Signature Elements**:
1.  **Frosted Glass Cards**: Content containers with backdrop-blur.
2.  **Raw Borders**: Thick, visible borders on interactive elements.
3.  **Oversized Numbers**: Highlighting "8 Years", "24/7" (if applicable).
**Interaction Philosophy**: "Tactile Feedback" - Hover states change border colors and opacity.
**Animation**: Parallax scrolling effects where the grid moves at a different speed than the content.
**Typography System**:
*   Headings: **Space Grotesk** - Quirky, modern, technical.
*   Body: **DM Sans** - Geometric, clean.
</text>
<probability>0.05</probability>
</response>

## Selected Approach: Industrial Neon (Design Philosophy 1)

I will proceed with **Design Philosophy 1: Industrial Neon**. This choice is strongly dictated by the user's specific request to use the `PulsarGridBackground` component, which is inherently dark, futuristic, and "electric". A corporate white theme would clash with this component, while the "Industrial Neon" style embraces it as the core visual identity. It perfectly suits an electrical company wanting to look modern ("Exotic") and high-tech.

**Implementation Plan:**
1.  **Global Theme**: Dark mode default. Background `#020010`. Text `oklch(0.9 0.02 200)`.
2.  **Typography**: Import `Rajdhani` for headings and `Inter` for body.
3.  **Components**:
    *   Integrate `PulsarGridBackground` as the main wrapper or hero background.
    *   Use `lucide-react` for electrical icons (Zap, Activity, Home, Building).
    *   Style buttons with a "glow" effect (box-shadow).
4.  **Content Structure**:
    *   **Hero**: Logo, Company Name, "8 Years in Business", Call to Action.
    *   **Services**: 3-column grid for Industrial, Commercial, Domestic.
    *   **About/Info**: License No, ABN, Area (Sydney wide).
    *   **Contact**: Phone, Email, simple form or direct links.
