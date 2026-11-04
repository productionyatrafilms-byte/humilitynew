# Figma Frame Links

## Base frame width

1920

<!-- The Figma frame's width in px. Every px -> vw conversion divides by this.
     Get it wrong and the whole page mis-scales. Usually 1440 or 1920. -->

## Frame Index

## [index].html

| Frame    | Node ID | Figma Link                                                                         |
| -------- | ------- | ---------------------------------------------------------------------------------- |
| Frame 2  | node-id=9-118 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=9-118&m=dev   |
| Frame 1  | node-id=5-2 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=5-2&m=dev     |
| Frame 11 | node-id=42-422 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-422&m=dev  |
| Frame 12 | node-id=42-498 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-498&m=dev  |
| Frame 15 | node-id=42-1313 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1313&m=dev |
| Frame 5  | node-id=23-276 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=23-276&m=dev  |
| Frame 6  | node-id=23-337 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=23-337&m=dev  |
| Frame 7  | node-id=23-398 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=23-398&m=dev  |
| Frame 8  | node-id=23-459 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=23-459&m=dev  |
| Frame 9  | node-id=23-520 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=23-520&m=dev  |

## [define].html

| Frame    | Node ID | Figma Link                                                                         |
| -------- | ------- | ---------------------------------------------------------------------------------- |
| Frame 16 | node-id=42-1382 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1382&m=dev |
| Frame 17 | node-id=42-1528 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1528&m=dev|
| Frame 18 | node-id=42-1601 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1601&m=dev |
| Frame 19 | node-id=42-1674 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1674&m=dev |
| Frame 20 | node-id=42-1747 | https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1747&m=dev |

<!-- One row per frame.
     Node ID must match the node-id in the URL — e.g. a link ending
     ?node-id=82-860 means the Node ID column reads node-id=82-860.
     Several frames can map to one HTML file when they are states of the
     same page (an intro that expands on click, for example).
     Add another "## [page].html" heading per page. -->

---

## How to Read Each Frame

For every frame listed above, read ALL of the following from the Figma MCP
local server using get_design_context / get_metadata:

- Layout & spacing — exact positions, padding, margin, gap, alignment
- Layer names — use as class names and image filenames
- Layer hierarchy — parent > child order must match in the HTML DOM
- Colors & gradients — exact hex/rgba values
- Typography — font family, size, weight, letter spacing, line height
- Images — read layer name, map to /assets/images/[layer-name].png
- Prototypes & interactions — every click, tap, hover action
- Navigation targets — which frame or page each interaction leads to
- Animations & transitions — type, duration, easing
- Overlays — position, backdrop, close behavior
- Scroll behavior — fixed, sticky, overflow settings
- Component states — default, hover, pressed, disabled
- Variants — all variant properties for each component
- Auto layout — direction, spacing, padding, fill/hug/fixed sizing
- Constraints — how layers scale or pin relative to parent

Note: layers at `opacity: 0` in a frame are usually that state's start/end
position for an animation, not separate elements. Check whether two frames are
two pages or one page in two states before building.

Note: a layer positioned beyond the frame edge (e.g. `left: 2063px` in a
1920-wide frame) is parked off-canvas. Ask before building it.

---

## Interaction Map

> Fill after reading Figma. Drives click events and navigation.

| Page | Layer Name | Interaction | Target | Animation |
| ---- | ---------- | ----------- | ------ | --------- |
| index | Click | click | `.stage[data-state]` intro -> menu | hero title fades up, pill drops in, numbers fade in, video cross-fades to bg art + tree, leaves grow |
| index | Num 1-5 | click | sets `data-active` | active dot fills green, its bubble fades / slides in, others fade out |
| index | PB1 "What is Humility?" | click | `define.html` | none |
| index | PB2-5 | click | none yet (no frame) | none |
| index | home button | click | `index.html` | none |
| define | home button | click | `index.html#menu` | none |
| define | Group (prev / next) | click | previous / next slide | Swiper slide 600ms |
| define | B2-B5 tabs | click | slide 1-5 | Swiper slide 600ms |

---

## Sliders

> Fill when a page has a slider. Swiper.js only.

| Page | Slider Layer | Slides (node ids) | Effect | Synced with |
| ---- | ------------ | ----------------- | ------ | ----------- |
| define | `pg1` picture strip | 42:1382 (1) 42:1528 (2) 42:1601 (3) 42:1674 (4) 42:1747 (5) | slide, horizontal | text card (vertical Swiper) + tabs 1-5 |

---

## Translations

> Figma usually carries English only. Every visible text node needs all three.

| Page | English | Hindi | Gujarati |
| ---- | ------- | ----- | -------- |
| index | Humility | pending | pending |
| index | Click | pending | pending |
| index | What is Humility? | pending | pending |
| index | When do we display our Ego? | pending | pending |
| index | Drawbacks of not showing humility | pending | pending |
| index | Benefits of Humility | pending | pending |
| index | How can we practice Humility? | pending | pending |
| define | What is Humility? | pending | pending |
| define | 5 slide texts (see `define.md` / `define.html`) | pending | pending |

Until the copy arrives the `.hindi` / `.gujrati` spans repeat the English so no label goes blank.
