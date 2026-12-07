# Colors and attention in reels (2026-12-07)

Problem: everything came out orange and cream, which reads as "made with AI".

## What the research says (and how strong it is)
- **Contrast matters more than any single color.** Eye-tracking shows color contrast directs attention; the advantage of red and yellow on their own is small, and cyan draws fewer fixations. Removing red–green contrast changes fixations a lot; blue–yellow, much less. Sources: [Color Saliency (STU)](https://vgg.fiit.stuba.sk/?p=4448), [UEA, eye-tracking and color](https://ueaeprints.uea.ac.uk/id/eprint/58167/1/i1534_7362_16_2_3.pdf), [PMC3079176](https://pmc.ncbi.nlm.nih.gov/articles/PMC3079176), [Frontiers 2022, saliency with a color factor](https://www.frontiersin.org/articles/10.3389/fbioe.2022.946084/full). Some studies find little effect of color in natural scenes; this is debated.
- **On TikTok (Adobe, 300 popular videos, correlational):** orange (12.3%) and purple (12.2%) covers had the best engagement, but the gap is tiny. Covers WITH text: +19.5% engagement, but over 15 words it drops. Covers that provoke anger/indignation: highest rate (13.3%). Source: [Adobe Express](https://www.adobe.com/express/learn/blog/best-tiktok-cover-image).
- **Practice:** vivid, saturated, flat colors with high contrast that still read small. Sources: [Vimeo](https://vimeo.com/blog/post/video-thumbnail-ultimate-guide), [Streaming Media](https://www.streamingmedia.com/Articles/Editorial/Featured-Articles/Grabbing-Views-With-Thumbnails-The-Overlooked-Key-to-Engagement-131986.aspx).

Conclusion: no color is "the one that sells". What works is **dark background + ONE saturated accent + ONE complementary highlight** for the key word, short text on screen and an emotion (indignation or surprise) in the hook. Orange performed fine; the problem is that it's always the same and reads as "AI", not that it doesn't grab attention.

## Rules we apply
1. Dark, not black, background tinted with the palette color (never neutral grey/cream).
2. A single accent for panels, bars and labels.
3. A complementary highlight ONLY for the key word (filled box, dark text) and the stamps. The eye goes straight there.
4. Text on screen ≤ 6 words at a time; label ≤ 4 words.
5. Hook with indignation or surprise ("nunca hiciste la cuenta").
6. Each account keeps its palette so it's recognizable; alternate among its options to avoid tiring.

## Our palettes (`usarPaleta` in videos/_motor/src/brasa.tsx)
| Palette | Background | Accent | Highlight | Account | Why |
|---|---|---|---|---|---|
| **billete** | green-black #050d09 | money green #19e07a | yellow #ffd400 | Plata clara (main) | green = money, yellow = alert/price; very high contrast |
| **electrico** | navy #05071a | electric blue #3d7bff | yellow #ffe14a | Plata clara (alternate) | blue–yellow is a strong complementary pair; reads as "tech/serious" |
| **pulso** | black-violet #0a0710 | magenta-red #ff2e63 | cyan #19d3ff | FitCuenta | red = energy/effort; red–cyan is the pair with the most effect on fixations |
| brasa | black #0d0907 | orange | orange | reference only | it's the "Claude look": not used anymore |
