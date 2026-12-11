Zayn — UX Designer Portfolio & CV Design System
1. Overview
Zayn is a single-page portfolio and CV template designed for UX professionals to present their work, experience, and personal brand in a polished, responsive format. The template integrates project showcases with a structured resume section, allowing designers to tell a complete professional story in one place. It is built for Hostinger’s drag-and-drop website builder, meaning every element—fonts, colors, spacing, and content—can be customized without code, though the underlying design language remains consistent with Hostinger’s “Progressive Minimalism” aesthetic. The template is fully mobile-responsive and includes pre-built sections for hero, projects, about, experience, and contact.

2. Design Principles
Principle	What It Means
Clarity over decoration	Every element serves a purpose. Whitespace is generous, visual noise is minimal, and the designer’s work remains the focal point.
Professional warmth	The system balances technical precision with approachability through a low-contrast geometric sans-serif and restrained use of accent color.
Modular by nature	Sections are independent blocks that can be reordered, duplicated, or removed, reflecting the modularity of modern UX work.
Responsive first	Layouts collapse gracefully from desktop to tablet to mobile without breaking hierarchy or readability.
3. Color Palette
The template draws from Hostinger’s brand-adjacent palette, which uses deep purples and vibrant accents to convey clarity, speed, and technological confidence. The core palette is intentionally limited so that project imagery and typography do the heavy lifting.

Token	Hex	Role
--color-primary	#673DE6	Primary brand purple — used for key CTAs, active links, and subtle highlights.
--color-secondary	#3AB0FF	Secondary accent (cyan) — used sparingly for hover states, badges, or micro-interactions.
--color-surface	#FFFFFF	Default page background for light mode.
--color-surface-dark	#0A0E27	Deep surface tone (derived from Hostinger’s immersive purple system) for dark-mode or footer sections.
--color-text-primary	#1D1D1D	Main body text — near-black for high readability.
--color-text-secondary	#595959	Muted text for metadata, captions, and secondary labels.
--color-border	#E5E5E5	Subtle dividers and card outlines.
Usage notes:

Accent colors (#673DE6 and #3AB0FF) should appear in no more than 10% of any viewport.

Dark surfaces (#0A0E27) are reserved for contrast sections (e.g., footer, testimonial band) and should not be mixed with the light surface on the same “sheet” unless separated by a clear boundary. The palette is inspired by Hostinger’s documented brand colors and “Progressive Minimalism” direction.

4. Typography
Primary typeface: DM Sans (Google Fonts). DM Sans is a low-contrast geometric sans-serif that sits between technical precision and humanist warmth—a fitting choice for a UX portfolio that needs to feel both credible and approachable.

Scale	Size (desktop)	Size (mobile)	Weight	Line-height	Letter-spacing
Display / Hero H1	72px	40px	700	1.1	-0.04em
Section H2	48px	32px	600	1.2	-0.02em
Card Title H3	28px	24px	600	1.3	-0.01em
Body / Paragraph	18px	16px	400	1.6	0
Label / Caption	14px	13px	600	1.4	0.02em
Rules:

Use 400 for body text, 600 for labels and subheadings, and 700 only for the hero display to maintain a restrained hierarchy.

Negative letter-spacing on large sizes tightens visual mass; body text remains neutral for readability.

Avoid mixing more than two weights in a single section.

5. Spacing & Grid
The template uses an 8px base unit for vertical rhythm and a 12-column fluid grid for desktop.

Token	Value	Application
--space-1	8px	Inline icon–text gaps, tight padding
--space-2	16px	Component internal padding (buttons, tags)
--space-3	24px	Card padding, list item spacing
--space-4	32px	Section sub-block spacing
--space-5	48px	Section vertical padding (mobile)
--space-6	64px	Section vertical padding (desktop)
--space-7	96px	Hero top/bottom padding, major band separations
Grid behavior:

Desktop: 12 columns, 24px gutter, max content width 1200px.

Tablet: 8 columns, 20px gutter.

Mobile: 4 columns, 16px gutter.

Sections should breathe: minimum 64px vertical padding between major content blocks on desktop to preserve the “gallery” feel of a portfolio.

6. Layout & Sections
The template is a single-page scroll with anchored navigation. The recommended section order is optimized for a UX hiring narrative: show work → explain process → establish credibility → invite contact.

Section	Purpose	Key Elements
Hero	Immediate identity & positioning	Full-width display name, role tagline, avatar or abstract graphic, primary CTA (“View Work” / “Download CV”).
Selected Work	Proof of skill	2–3 featured project cards with thumbnail, project title, role, and a one-line outcome metric. Cards link to full case-study pages or expandable modals.
About	Personality & approach	Short bio (2–3 paragraphs), skills tags (Figma, user research, prototyping), and a secondary photo or process illustration.
Experience / CV	Professional timeline	Vertical or horizontal timeline with role, company, dates, and 1–2 bullet achievements. A “Download PDF CV” button is recommended.
Testimonials (optional)	Social proof	1–3 short quotes from managers or clients, presented in a subdued band.
Contact / Footer	Conversion	Email link, social icons (Dribbble, LinkedIn, Behance), and a short “Let’s work together” line.
Card anatomy for project cards:

Rounded corners: 12px (consistent with Hostinger’s soft-modern component language).

Thumbnail aspect ratio: 4:3 or 16:10.

Hover state: subtle lift (translateY(-4px)) + shadow (0 8px 24px rgba(0,0,0,0.08)), accent border on --color-primary.

7. Components
Buttons
Primary: Filled --color-primary, white text, 8px radius, 16px 32px padding. Hover: darken to #5A33C9 and lift 1px.

Secondary: Outlined --color-primary, transparent background. Hover: --color-primary at 8% opacity background.

Text link: Underline on hover, accent color on focus.

Tags / Chips
Small rounded rectangles (4px radius), light gray background (#F5F5F5), --color-text-secondary text. Used for skills and tools.

Timeline (CV section)
Vertical line in --color-border, with circular nodes (8px diameter) at each entry. Dates use --color-text-secondary in the label style; role titles use H3 weight.

Navigation
Sticky top bar with blur backdrop (backdrop-filter: blur(12px)), transparent until scroll, then white with a subtle border-bottom. Links use body size, weight 600, and accent underline on active.

8. Responsive Behavior
Breakpoint	Behavior
≥1024px	Full 12-column grid; hero split into text + graphic columns; project cards in 2-up or 3-up grid.
768–1023px	8-column grid; hero stacks; project cards in 2-up grid; section padding reduces to 48px.
≤767px	4-column grid; all content single-column; hero display size drops to 40px; navigation collapses to hamburger menu; project cards stack vertically with full-width thumbnails.
The template is explicitly marketed as “responsive” and “mobile-optimized,” meaning these breakpoints are built into the template’s CSS rather than left to the user.

9. Motion & Interaction
Motion in the Zayn template should be functional, not decorative. It guides attention without delaying the user.

Trigger	Effect	Duration / Easing
Page load (hero)	Fade-up + slight scale (0.98 → 1)	600ms, cubic-bezier(0.4, 0, 0.2, 1)
Scroll into view (sections)	Fade-up, translateY(24px → 0)	500ms, staggered by 80ms per child
Project card hover	Lift + shadow + accent border	200ms, ease-out
Button hover	Background darken + translateY(-1px)	150ms, ease
Mobile menu open	Slide-in from right with backdrop fade	300ms, ease-in-out
Reduced motion: Respect prefers-reduced-motion by disabling transforms and reducing all durations to 0.01ms. This is a baseline accessibility requirement for any professional portfolio.

10. Accessibility Notes
Contrast: Primary text (#1D1D1D) on white passes WCAG AAA. Accent purple (#673DE6) on white passes AA for large text but should not be used for small body copy without a darker variant.

Focus states: All interactive elements must have a visible 2px focus ring in --color-secondary (#3AB0FF).

Semantic markup: Sections should use <section> with aria-labelledby pointing to their headings. Project cards should be <article> with meaningful link text (not “Click here”).

Alt text: Every project thumbnail and portrait must have descriptive alt text. Decorative graphics should use alt="".

Keyboard navigation: The mobile menu must trap focus and be dismissible with Escape.

11. Implementation Notes (for Hostinger Builder & Beyond)
In Hostinger’s AI Builder (manual mode): The template loads with predefined global styles for colors, fonts, buttons, and spacing. To maintain consistency, edit the Styles panel first (global colors + typography) before modifying individual sections. Hostinger’s builder supports global color replacement and font assignment, which propagates across the site.

If exporting or rebuilding in code: The design tokens above map directly to CSS custom properties. Use a utility-first or component-scoped architecture. DM Sans is available via Google Fonts; self-host if performance is a priority.

Content strategy: The template is a starting point, not a finished portfolio. Replace placeholder project descriptions with outcome-oriented case-study summaries (problem → process → result). The CV section should mirror the downloadable PDF for consistency.

