# Foldproof

An offline screen printing studio for one original two-colour poster, *Evening flight*. Move either screen and measure two competing effects, exposed paper at the seams and additional ink overlap. The tool finds the smallest whole-pixel spread that covers every measured gap at the current offsets.

## Try the proof

1. Open `index.html` directly in a modern browser. Keep `studio.css`, `studio.js`, `plates.js` and `mask.js` beside it. No server or installation is required.
2. Start with cobalt at X +12 px and Y −5 px. Select **Show gaps** to mark exposed seams in green. Both views initially use zero spread.
3. Set the radius to 12 px. Look for 217 px² remaining. Select **Find minimum**. It switches to **After** and sets 13 px. Compare **Before** and **After** at the same positions.
4. Increase the radius to 24 px. Exposed area stays at zero while added overlap grows. More ink buys no further coverage in this case.
5. Move cobalt X to +32 px, leaving Y at −5 px. Select **Find minimum**. Even at the maximum, 662 px² remain. **Align both** centres the plates and preserves the chosen radius. **Reset proof** restores the initial experiment.
6. Select either ink and drag anywhere on the sheet. Alternatively use the sliders, or focus the sheet and use arrow keys. Hold Shift for five-pixel steps.
7. **Export PNG** saves the visible Before or After proof at 900 × 1120 pixels with the diagnostic green overlay removed. The print caption is fixed outside the simulation.

## Reproduce the measurements

Run `node --test test.js` with Node.js 24. No packages are needed. The tests include all integer radii from 0 to 24 and an independent brute-force distance check on 40 seeded 9 × 9 masks. The distance check uses a four-pixel limit and caps squared distances at 25.

| Default shift | Exposed paper (px²) | Added overlap (px²) |
| --- | ---: | ---: |
| 0 px | 15,305 | 0 |
| 12 px | 217 | 57,919 |
| 13 px | 0 | 64,533 |
| 24 px | 0 | 119,748 |

### What gets counted

The print uses disjoint binary vermilion and cobalt masks. At each canvas location the program samples both original separations in each shifted coordinate system. An exposed seam is a paper pixel where the original cobalt shape in vermilion coordinates and the original vermilion shape in cobalt coordinates both have ink. This excludes single-plate silhouette edges. It is a geometric proxy. At large displacements, unrelated nearby features can also satisfy this rule.

Vermilion spreads only into original cobalt pixels. For each such pixel the algorithm finds the nearest vermilion sample using horizontal distances followed by a bounded vertical search. It compares squared Euclidean distances on the pixel grid. The largest required squared distance among exposed pixels determines the minimum integer radius after taking the square root and rounding up. Values beyond 24 px report no solution within range. With no gaps the minimum is zero.

Added overlap counts newly spread vermilion pixels underneath the shifted cobalt plate. Existing overlap is excluded. Pixels added over bare paper are excluded too. The before area and the calculated after area remain visible whichever proof is selected.

### Artwork and limits

`art.js` contains the original vector drawing and knockout construction. `plates.js` freezes those masks as alternating runs of paper and ink so browser path rasterisation cannot change the measurements. The caption, grain and overprint colours are illustrative and do not enter the mask calculation. Text rendering may vary.

One fixed illustration, two screens and integer translations only. No file import, scaling, rotation, mesh distortion, ink gain, physical calibration or colour management. A zero seam result applies only to this simulated shift and metric. Check a physical proof before deciding on production trapping. The PNG is a composite preview, not a pair of production stencils.

## Credits and AI disclosure

Muhammad Ahmad, the solo entrant, requested the hackathon project campaign and set a high standard for design quality.

OpenAI Codex proposed Foldproof’s specific concept, worked out the design and technical details, and devised the experiments. Codex created the original poster artwork, implemented the studio, wrote and ran the tests, and documented the project, including this README.

No third-party artwork, fonts, libraries or remote services are bundled. Registration preview and trapping are established print techniques. This demonstration focuses on the measurable tradeoff between the smallest effective spread and the overlap it adds.
