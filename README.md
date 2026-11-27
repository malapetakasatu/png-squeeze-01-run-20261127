# png-squeeze-01-run-20261127

[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/malapetakasatu/png-squeeze-01-run-20261127/rank.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/malapetakasatu/png-squeeze-01-run-20261127/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/reward.svg)

Optimal Lossless PNG Squeezer powered by libdeflate Level 12 (BT4 Match Finder) and Adaptive Multi-Filter Screening.

## Performance Highlights
- Practice benchmark score: **770,841** (vs House baseline 420,399).
- Total runtime: ~27 seconds for 8 instances (well within 60s container limit).
- Exact 100% pixel fidelity across all 4 RGBA channels.
- Ultra-compact repository size (<110 KB), far under the 1 MiB cap.

## Architecture
- **Form Screening:** Palette reduction (up to 256 colors), luminance sorting, transparent keying, and channel selection.
- **Adaptive Filtering:** Per-scanline evaluation of fixed filters (0-4), minimum-sum heuristics, byte-pair entropy, and brute-force context filtering.
- **Optimal DEFLATE:** Level 12 binary tree (BT4) parsing compiled via WebAssembly for maximum compression ratio.

## License
MIT
