# define.html — Build Instructions

Source: Humility — file key `A6YqXnh018wVOhJKIsmpwd`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built** (fonts and Hindi / Gujarati copy still pending — see section 5)

---

## Navigation

← from: `index.html` (bubble 1 "What is Humility?")
→ to: `index.html#menu` (home button)

Five Figma frames, **one page, five slides**. The `pg1` strip offset in each frame
shows which picture is visible: 42:1382 is slide 1 … 42:1747 is slide 5.

| Frame | Slide | Picture offset in `pg1` | Text |
|---|---|---|---|
| 42:1382 | 1 | -3148.96 | "Humility is internal and devotional respect…" |
| 42:1528 | 2 | -2382.96 | "Humility is to keep one's ego down in front of any person" |
| 42:1601 | 3 | -1586.41 | "…sees positive points in others…" |
| 42:1674 | 4 | -787.96 | "Humility is treating everyone with politeness" |
| 42:1747 | 5 | -7 | "Humility is like a mango tree…" |

`assets/images/1/1.png … 5.png` = slides 1-5 (checked: 1 = elder + bowing boy, 5 = mango tree).
Slider = Swiper.js. Picture swiper is the master; text swiper (vertical) and the
five right-edge tabs follow it.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| `stage-spacer.png` | gives `.stage` its height | 1920 x 1080 |
| `bginner.png` | `bg_@3x 1` | 1920 x 1080 |
| `1/1.png … 1/5.png` | `Rectangle 26 … 22` slide pictures | ~763 x 515 |
| `prev.png`, `next.png` | `Group` arrow buttons | 97 x 96 |
| `home.png` | `home button` | 88 x 80 |
| `photo-spacer.png` | transparent, sizes the picture card | 749 x 501 |
| `text-spacer.png` | transparent, sizes the text card | 620 x 626 |

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Story Script | pill "What is Humility?" | `StoryScript-Regular.ttf` **missing** |
| Boogaloo | text card | `Boogaloo-Regular.ttf` **missing** |
| Momo Trust Display | tab numbers | `MomoTrustDisplay-Regular.ttf` **missing** |

---

## 1. Palette

```
--green:       #a4bd00   borders, tab dots, arrow buttons
--text-dark:   #313800   text card copy
--bg-top:      #cce7a4   page gradient top
--bg-bottom:   #ffd87b   page gradient bottom
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer
    ├── .bg-gradient, img.bg-art, .blob-sky, .blob-peach-top   (blobs sit 1130px lower than on index)
    ├── .title-pill
    ├── .picture-card > img.photo-spacer + .picture-swiper
    ├── .text-card    > img.text-spacer  + .text-swiper (vertical)
    ├── button.btn-prev, button.btn-next
    ├── button.tab-1 … .tab-5
    └── a.back-btn

Content extent: full-bleed art, spacer = whole frame 1920x1080.
Outer frame coordinate = Figma left/top + 10.
```

---

## 3. Frame 42:1382 Guidelines — slide 1

  3- read frame 42:1382 from figma mcp local server https://www.figma.com/design/A6YqXnh018wVOhJKIsmpwd/Humility?node-id=42-1382
     for image reference use @assets/images/1/

    3.1- `.title-pill` — white pill 671.097 x 121.5, border 4px #a4bd00, radius 60.75, shadow 0 5 10 rgba(0,0,0,.25)
      3.1.1- position left `31.95%` (623.46px), top `5.15%` (55.63px)
      3.1.2- "What is Humility?" Story Script `5vw` (96px) gradient #a4bd00 -> #7a8c00, centred
    3.2- `.picture-card` — 763 x 515, border 7px #a4bd00, radius 24, shadow 0 35 50 rgba(0,0,0,.35)
      3.2.1- position left `7.77%` (148.96px), top `31.9%` (344.5px)
    3.3- `.text-card` — 626 x 632, border 3px #a4bd00, radius 100, bg rgba(255,255,255,.1), shadow 0 20 25 rgba(0,0,0,.35)
      3.3.1- position left `54.17%` (1040px), top `26.48%` (286px)
      3.3.2- copy Boogaloo `3.3333vw` (64px) #313800, centred both ways, width 585.551px
    3.4- `.btn-prev` left 392.38px, `.btn-next` left 565.34px, both top 904.18px, 97px wide
    3.5- tabs 1-5 — white tab 87.53 x 76 poking in from the right edge, green dot 64.14px, Momo Trust Display 36px white digit
      3.5.1- left 1833.47px; top 382.96 / 473.48 / 564 / 654.52 / 745.04 px
    3.6- slider
      3.6.1- first slide -> picture `1/1.png`, text 1
      3.6.2- `.btn-next` -> next slide, `.btn-prev` -> previous slide, both disabled at the ends (opacity .4)
      3.6.3- tab n -> slide n

## 4. Frames 42:1528 / 42:1601 / 42:1674 / 42:1747 — slides 2-5

    Same layout. Only the `pg1` offset and the text change — covered by the Swiper slides above.

---

## 5. Open questions

1. Fonts Story Script, Boogaloo, Momo Trust Display are not in `/fonts/`.
2. Hindi and Gujarati copy missing — `.hindi` / `.gujrati` repeat the English.
3. Boogaloo line height is `normal` in Figma (unknown number); set to 1.2x (`4vw`). Check the wrap of slide 1 once the font is added.
4. Frame 42:1528 contains two parked `B` tabs inside the text card at left 452 / 461 — treated as animation leftovers, not built.
5. Pages for topics 2-5 (`assets/images/2..5` exist, copy is in the parked cards of frame 23:276) have no frames listed. Not built.
