## A white line through the wing

Two inks meet along the edge of a heron's wing. Move one screen a few pixels and the white paper shows through. On a finished print that tiny error can look like a third outline.

Foldproof lets a printmaker try the mistake before pulling a print. Move a plate, inspect the gap and spread the lighter ink underneath the darker one. Printers call that overlap a trap.

Try the opening example. Cobalt sits 12 pixels to the right and 5 up. Turn on Show gaps and try a radius of 12. Then choose Find minimum. At 12 pixels, 217 of the original 15,305 gap pixels remain. At 13 pixels the last exposed seam closes, at the cost of 64,533 pixels of new ink overlap. Switch between Before and After without changing the plate positions.

To reproduce the video instead, choose Align both. Set vermilion X to −5 and cobalt X to +7. Leave both Y offsets at zero. The horizontal shift opens 15,072 gap pixels, leaves 647 at radius 11 and closes them all at 12.

## Why a simple expansion fails

Expanding an entire silhouette would also thicken its outside edge. Foldproof starts with two separate ink masks. It computes the squared distance to the nearest red pixel inside the blue shape. A radius then selects how much red to add underneath blue. Keeping the spread inside the intended second colour preserves the unprinted paper around the artwork.

The counter checks pixels where the two plates should meet but neither covers the paper after the shift. It excludes background outside the design. Change the shift and compare the gap before and after correction. Export the proof to discuss the result with a printer.

## A check on the geometry

A diagonal is farther than a horizontal step. On 40 small generated masks, the distance calculation matched a slower search that checked every possible red pixel. This tests the geometry. It does not test ink on paper.

## What a real press would add

The heron is original artwork. The proof uses ideal opaque colours and whole pixel movement. Real screens stretch, inks mix, and absorbent stock changes the edge. The next experiment would print a strip of increasing overlaps on one paper stock, then compare scans with the predicted gaps.

## Credits

Muhammad Ahmad. OpenAI Codex generated the code, illustration, interface, tests, copy and demo materials. [Esko's registration preview](https://docs.esko.com/docs/en-us/artproplus/26.03/userguide/pdf/artproplus.pdf#page=102) is an example of professional prepress tooling. Foldproof isolates one operation for practice.
