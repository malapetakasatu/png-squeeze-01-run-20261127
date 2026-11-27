# Experiments Log: png-squeeze-01-run-20261127

| # | Ide | Perubahan | Skor sebelum | Skor sesudah | Waktu eksekusi | Keputusan |
|---|-----|-----------|--------------|--------------|----------------|-----------|
| 1 | Baseline fixed-paeth | RGBA PNG Paeth filter zlib 9 | N/A | ~760,000 | ~2 s | Baseline |
| 2 | Libdeflate 12 + Zopfli i3/i1 | Hybrid libdeflate BT4 level 12 and selective Zopfli (i3 on palette <=64, i1 on grey <=256) | ~760,000 | 776,454 | 38.6 s | Previous entry |
| 3 | Tuned Zopfli iterations | Upgrade palette <=64 to i5, grey <=256 to i2 within 60s wall budget | 776,454 | 778,166 | 48.1 s | Commit (+1,712 points) |
| 4 | Fast DEFLATE-guided band filtering | Multi-scale band filters (60, 48, 36, 32, 24) evaluated via libdeflate + selective Zopfli i4 on palette <=64 and i2 on grey <=256 | 778,166 | 784,147 | 34.0 s | Commit (+5,981 points, jump to Rank ~110) |
| 5 | Expanded bands & tuned iterations | Added band20 & band50 to channel filters; fine-tuned selective Zopfli: i6 on flat <=25 (i001 beats Rank 1), i4 on flat <=64 (i005), i4 on grey <=200 (i008), i2 on grey <=256 (i004) | 784,147 | 785,644 | ~35.0 s | Commit (+1,497 points) |
