# index.html — Build Instructions

Source: Humility — file key `A6YqXnh018wVOhJKIsmpwd`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built** (fonts and Hindi / Gujarati copy still pending — see section 5)

---

## Navigation

← from: nothing (entry page); `define.html` home button returns to `index.html#menu`
→ to: `define.html` (bubble 1 "What is Humility?"); bubbles 2-5 have no target yet

Ten Figma frames, **one page, two states**. `.stage[data-state]` is the toggle:

| `data-state` | Frames | What shows |
|---|---|---|
| `intro` | 9:118 (empty start), 5:2 (resting) | video, big "Humility" title, Click pill |
| `menu` | 42:1313, 42:422, 42:498 (transition keyframes), 23:276 / 23:337 / 23:398 / 23:459 / 23:520 (resting) | title pill, 5 numbered dots, one active bubble |

`.stage[data-active="1..5"]` selects the active number + bubble in `menu`
(23:276 = 1, 23:337 = 2, 23:398 = 3, 23:459 = 4, 23:520 = 5).
Frames 9:118, 42:1313, 42:422, 42:498 are animation keyframes between the two
resting states; they are reproduced as CSS transitions, not as separate screens.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| `stage-spacer.png` | transparent, gives `.stage` its height | 1920 x 1080 |
| `bginner.png` | `bg_@3x 1` — menu background art | 1920 x 1080 |
| `leaf1.png` | `leafe 1/5/6/7` — two-leaf sprite, left or right half cropped | 520 x 150 |
| `home.png` | `home button` (`.back-btn`) | 88 x 80 |

Not images (drawn in CSS, Figma exports them as SVG and the rules allow PNG/JPG only):
the three blurred blobs (`Ellipse 14/15/16`), number circles (`Ellipse 13/17`),
Click pill (`Mask group`).

### 0.2 — Videos

| File | Layer |
|---|---|
| `assets/videos/bg.mp4` | `Untitled video 1` (intro) — assumed |
| `assets/videos/tree.mp4` | `Tree_leaves_shaking_slowly_1080p…` (menu) — assumed |

### 0.3 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Story Script | "Humility" hero + pill | `StoryScript-Regular.ttf` **missing** |
| Rounded Mplus 1c Bold | "Click" | `RoundedMplus1c-Bold.ttf` **missing** |
| Momo Trust Display | bubble labels | `MomoTrustDisplay-Regular.ttf` **missing** |
| Tauri | numbers 1-5 | `Tauri-Regular.ttf` **missing** |
| Baloo | E / H / G (template shell) | `Baloo-Regular-400.ttf` |
| Hindi / Gujarati | `.hindi` / `.gujrati` copy | `ITFDevanagari-Bold-02.otf`, `NotoSansGujarati-Bold.ttf` |

`@font-face` uses `local()` first, so an installed copy works until the file is added.

---

## 1. Palette

```
--green:        #a4bd00   borders, numbers, Click text, pill border
--green-dark:   #7a8c00   bottom of the title gradient
--bg-top:       #cce7a4   page gradient top
--bg-bottom:    #ffd87b   page gradient bottom
--orange-top:   #ffc800   bubble 1 / 4 / 5 label gradient top
--orange-bottom:#f98500   bubble 1 / 4 / 5 label gradient bottom
--lime-top:     #cfef00   bubble 2 / 3 label gradient top
--lime-bottom:  #313800   bubble 2 / 3 label gradient bottom
--label-shadow: #3d1e00   bubble label under-shadow
--sky:          #a3deff   blob gradient start
--peach:        #ffe8c2   blob gradient start
--cream:        #fcf7f4   blob gradient end
```

---

## 2. Structure

```
.main-container
└── .stage[data-state][data-active]
    ├── img.stage-spacer
    ├── .bg-gradient, video.bg-video, img.bg-art, video.bg-tree
    ├── .blob-sky, .blob-peach-top, .blob-peach-left
    ├── .leaf-1 .leaf-5 .leaf-6 .leaf-7
    ├── h1.title-hero, button.click-btn
    ├── .title-pill
    ├── button.num-1 … .num-5
    ├── a.bubble-1 … .bubble-5
    └── a.back-btn

Content extent: the page is full-bleed art, so spacer = the whole frame, 1920x1080.
All vertical % are measured from the frame's y=0 (outer frame = Figma left/top + 10).
```

---

## 3. Frame 5:2 Guidelines — intro

  3- read frame 5:2 from figma mcp local server https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=5-2
     for image reference use @assets/images/

    3.1- `.title-hero` — "Humility", Story Script `14.3229vw` (275px), gradient #a4bd00 22% -> #7a8c00 81%
      3.1.1- position left `3.2281%` (62px), top `30.4%` (328.28px), drop-shadow 0 15px 15px rgba(65,99,0,.3)
    3.2- `.click-btn` — white pill 180 x 75, Rounded Mplus 1c Bold `2.5vw` #a4bd00
      3.2.1- position left `19.4%` (364px), top `58.4%` (631px)
    3.3- leaves small at the edges: `.leaf-1` (1897,844) `.leaf-6` (-37,542) `.leaf-5` (-98,885) `.leaf-7` (1884,455), blur `0.52vw`
    3.4- blobs `.blob-sky` `.blob-peach-top` `.blob-peach-left` identical in both states
    3.5- on click of `.click-btn` -> `data-state="menu"`: hero title fades up and out, pill drops in,
         numbers fade in, bg video cross-fades to `bg-art` + `bg-tree`, leaves grow to menu size

## 4. Frame 23:276 Guidelines — menu, active 1 (23:337 / 398 / 459 / 520 = active 2 / 3 / 4 / 5)

  4- read frames 23:276, 23:337, 23:398, 23:459, 23:520 from figma mcp local server

    4.1- `.title-pill` — white pill 362.99 x 121.5, border 4px #a4bd00, radius 60.75, "Humility" Story Script 96px
      4.1.1- position left `40.0%` (777.51px), top `5.15%` (55.63px)
    4.2- numbers — circle 77.517px, border 3px, Tauri 64px; active = filled #a4bd00 + white border + white digit
      4.2.1- n1 (527.36, 602.5)  n2 (806.6, 312.4)  n3 (1019, 348.4)  n4 (1173.54, 712.0)  n5 (1378, 796.0)  px of outer frame
    4.3- bubbles — 421.081 x 273.703, rgba(255,255,255,.7), border 3px #a4bd00, radius 77, shadow 0 16 26.6 rgba(0,0,0,.25)
      4.3.1- label Momo Trust Display 48px, line 62px, centred, gradient + 0 3px 0 #3d1e00 / 0 -1px 0 #fff shadow
      4.3.2- active position  b1 (113, 641.24)  b2 (369.08, 336.36)  b3 (1098.44, 386.89)  b4 (740.39, 736.7)  b5 (1455.52, 561.09)
      4.3.3- resting (hidden, opacity 0) position  b1 (204.92, 574)  b2 (487, 279.5)  b3 (996.76, 318.36)  b4 (847.22, 684.15)  b5 (1353.92, 627)
    4.4- on click of a number -> that number becomes active, its bubble animates in, others fade out
    4.5- on click of bubble 1 -> `define.html`
    4.6- `.back-btn` home -> `index.html` (reloads to the intro)

---

## 5. Open questions

1. Fonts Story Script, Rounded Mplus 1c Bold, Momo Trust Display, Tauri, Boogaloo are not in `/fonts/`. Add the files named in 0.3.
2. Hindi and Gujarati copy for every label is missing; the `.hindi` / `.gujrati` spans currently repeat the English so nothing goes blank.
3. Bubbles 2-5 open `ego.html`, `drawbacks.html`, `benefits.html`, `practice.html`, built on the `define.html` layout (shared `define.css` / `define.js`). Copy comes from the parked cards in frame 23:276, pictures from `assets/images/2..5`. Tabs follow Figma only for 5 or fewer slides (`benefits` 13 and `practice` 9 have none). `ego` has 6 texts for 5 pictures (texts 1+2 share slide 1); `benefits` has 12 texts for 13 pictures (slide 13 has no text). Confirm both pairings.
4. `bg.mp4` / `tree.mp4` assignment to the two Figma video layers is assumed from the file names.
5. Template language pill (`#langSelect`, blue) does not match the Figma `Lag` pill (white, green border). Left untouched per `project.md` section 3.
