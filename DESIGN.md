# Cart2Kitchen — DESIGN.md

Approved screens: the design canvas "Cart2Kitchen — Style Directions" (https://claude.ai/artifact/M9cjDbbBCdgeQZHLfkbCFy). Artboards: **Desktop · results** and **Phone · first open**. Use the values in `tokens.css`; don't eyeball.

## Principle: first, second, third
Every screen has one obvious first read, then a second, then a third. If two things compete for first, one is wrong.
1. **First:** the big headline (44px desktop, 34px phone, weight 800). It says where you are: "What's in your kitchen?", then "Finding dinners…", then "You can make 3 dinners".
2. **Second:** the pantry (green chips) and the one action button.
3. **Third:** the recipe cards.

## Colour roles (one accent)
- **Green `--c2k-green`** = "yours / you have": selected pantry chips, "have" pills (as a tint), the number in the headline, the logo icon, a liked heart. Nothing else.
- **Near-black `--c2k-ink`** = "do something": the Find dinners button. It's the only filled dark element.
- Grey surface `--c2k-surface` = options you haven't picked (quick-add chips).
- Dashed grey outline = missing ("buy …").
- Everything sits on a white background. Borders are 1px `--c2k-line`. **No shadows, no gradients.**

## Type
Figtree only (400/500/600/700/800), loaded with `next/font/google`.
| Role | Size / line-height / weight | Extra |
|---|---|---|
| Headline (desktop) | 44 / 1.05 / 800 | letter-spacing -0.03em |
| Headline (phone) | 34 / 1.08 / 800 | -0.03em |
| Wordmark | 18 / 800 | -0.02em |
| Section title ("Your pantry") | 20 / 700 | |
| Card title | 22 / 700 | -0.01em |
| Body / steps | 15–16 / 1.6 / 400 | colour `--c2k-ink-2` |
| Group label | 13 / 700 | uppercase, letter-spacing 0.06em, `--c2k-muted` |
| Meta (time, counts) | 14 / 400 | `--c2k-muted` |

## Components
- **Header:** 64px tall, bottom border. `ChefHat` (green, 24px) + wordmark on the left; "Liked (n)" ghost button on the right.
- **Input:** 48px tall (54px on phone), 1.5px border `--c2k-line-strong`, radius 12, `Plus` icon on the left. Focus: 2px green outline.
- **Pantry chip (selected):** green fill, white text 15/600, radius 10, min-height 38, trailing `X` 14px.
- **Quick-add chip:** `--c2k-surface` fill, `--c2k-ink-2` text 15/400, radius 10, min-height 38, no border.
- **Primary button (Find dinners):** `--c2k-ink` fill, white 16/700, radius 12, height 52, trailing `ArrowRight`. Disabled: `--c2k-disabled` fill, `--c2k-muted` text.
- **Recipe card:** 1px border, radius 16, padding 22/24, no shadow. Inside, top to bottom:
  1. Title row: name + meta on the left, 44×44 heart button (1px border, radius 12) on the right.
  2. Two-column grid (`auto-fit, minmax(260px, 1fr)`): pills on the left, the steps `<ol>` on the right.
  3. Footer row with a top border `--c2k-line-soft`: "Watch it made" (14/600 muted) + link buttons (36px tall, 1px border, radius 10, `Play` 14px + platform name).
- **Have pill:** `--c2k-green-tint` fill, `--c2k-green-ink` text 14, radius 8, `Check` 13px.
- **Missing pill:** 1.5px dashed `--c2k-missing-border`, `--c2k-ink-2` text 14, radius 8, `Plus` 13px, text "buy {item}".
- **Skeleton card:** same outer shape as a recipe card, with `--c2k-surface` blocks and a gentle pulse.

## Layout
- Desktop: header, then a max-width 1280 row. The sidebar is `flex: 1 1 320px; max-width: 380px` with a right border; main is `flex: 999 1 560px`, padding 32/36. Cards stack vertically with a 24px gap.
- Phone (<768px): everything in one column, pantry first, then results. Find dinners is a sticky bottom bar (white, top border, 14/20 padding).
- Spacing uses a 4px base. Common gaps are 8, 16, 20, 24 and 32.
- All tap targets are at least 44px (chips are 38 tall, with an 8px gap; that's fine).

## Forbidden
Emoji icons, gradients, drop shadows, cream/paper backgrounds, serif fonts, a second accent colour, lorem ipsum, cards that do nothing, the SuperCook pink or its patterned header.
