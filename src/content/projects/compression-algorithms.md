---
title: "Compression Algorithms (C++)"
summary: "From-scratch C++ implementations of static Huffman, Adaptive Huffman (FGK), and LZW dictionary coding with bit-level I/O streams."
category: "Systems/C++"
year: "2026"
featured: true
order: 4
tech:
  - C++
  - Huffman Coding
  - Adaptive Huffman (FGK)
  - LZW
  - Bit-level I/O
courseOrContext: "Information Theory & Systems Implementation"
---

## Overview

A self-contained C++ suite implementing three foundational lossless data compression algorithms from scratch without external compression libraries. Every encoder and decoder operates over custom bit-level buffered I/O streams to produce exact round-trip binary reconstruction.

## Implemented Algorithms

### Static Huffman Coding

Constructs an optimal prefix-free binary code tree from empirical symbol frequencies in a two-pass workflow. For a discrete memoryless source with symbol probabilities $p_1, \dots, p_m$ and Shannon entropy $H(X) = -\sum_{i=1}^{m} p_i \log_2 p_i$, the expected codeword length $L$ satisfies:

$$
H(X) \le L < H(X) + 1.
$$

### Adaptive Huffman Coding (FGK Algorithm)

Eliminates the frequency-table header and first pass by maintaining a dynamic tree that preserves the **sibling property** (nodes can be ordered by non-decreasing weight with every node adjacent to its sibling). Upon reading each symbol—or emitting an escape `NYT` (Not Yet Transmitted) marker for unseen symbols—the encoder updates weights and swaps leader nodes in $O(h)$ time.

### Lempel-Ziv-Welch (LZW) Dictionary Coding

Builds a prefix dictionary on the fly during both encoding and decoding without transmitting the dictionary explicitly. Repeated substrings are replaced by fixed- or growing-width integer codes, capturing multi-symbol correlations that symbol-wise entropy coders cannot exploit directly.
