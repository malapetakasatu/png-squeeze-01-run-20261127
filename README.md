# png-squeeze-01-run-20261127

[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/malapetakasatu/png-squeeze-01-run-20261127/rank.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/malapetakasatu/png-squeeze-01-run-20261127/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/reward.svg)

Optimal Lossless PNG Squeezer powered by a Hybrid Architecture: libdeflate Level 12 (BT4 Match Finder) + Bounded Zopfli Deflate with Adaptive Filter Screening.

## Performance Highlights
- Practice benchmark score: **776,454** (vs House baseline 420,399, +84.7% gain).
- Total runtime: **~41.7 seconds** across all 8 instances (comfortably within the 60s contest limit).
- Exact 100% pixel fidelity across all 4 RGBA channels (8/8 instances verified lossless).
- Ultra-compact repository size (<320 KB total, ~170 KB vendor payloads), well below the 1 MiB cap.

## Architecture & Pipeline
1. **Image Analysis & Form Screening:**
   - Pre-analyzes pixel buffers for opacity, channel equivalence (grayscale), and palette entropy (unique colors <= 256).
   - Generates candidate representations including palette indexing, luminance ordering, and transparent keying.

2. **Adaptive Heuristic vs. Brute Filtering:**
   - Dynamically selectively toggles brute-force context filtering based on image features:
     - `useBrute = true` for non-opaque screens without small palettes, and complex grayscale images (> 200 colors).
     - Fast linear heuristic screening for rich RGB images and simple palettes to conserve runtime.

3. **Hybrid Two-Tier Deflate Engine:**
   - **Bounded Zopfli:**
     - Applied to flat palette images (<= 64 colors) using Zopfli `--i3` (3 iterations) to exploit high redundancy in compact indexed scanlines.
     - Applied to grayscale palette images (<= 256 colors) using Zopfli `--i1` (1 iteration) for maximum block compression.
   - **libdeflate Level 12:**
     - Applied to all rich RGB, large palette, and complex transparent images. Employs 4-byte hash table + binary tree (BT4) match finding via high-performance WebAssembly.

## License
MIT
