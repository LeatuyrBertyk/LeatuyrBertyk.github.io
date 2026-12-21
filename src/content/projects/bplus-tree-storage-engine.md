---
title: "On-Disk B+ Tree Storage Engine"
summary: "From-scratch C++ database storage engine using fixed 4 KB disk pages, benchmarking recursive vs. leaf linked-list range scans and linear vs. binary intra-node search."
category: "Systems/C++"
year: "2026"
featured: true
order: 3
tech:
  - C++
  - Disk I/O
  - 4 KB Slotted Pages
  - Benchmarking
repoUrl: "https://github.com/LeatuyrBertyk/CSC10004-BPlus_Tree"
courseOrContext: "CSC10004 — Data Structures & Algorithms Lab (HCMUS)"
---

## Overview

This project implements a persistent **B+ Tree** storage engine in C++ designed for datasets exceeding available main memory. All tree nodes serialize directly to fixed-size $4\text{ KB}$ disk pages, exposing the fundamental trade-offs between physical Disk I/O amplification and CPU-bound intra-page search strategies.

## Page Layout and Fanout Analysis

Given a physical page size $P = 4096$ bytes, header overhead $H$, key size $k$, and child page-ID pointer size $p$, the maximum internal node fanout $B$ satisfies:

$$
H + (B - 1)k + B p \le P \implies B = \left\lfloor \frac{P - H + k}{k + p} \right\rfloor.
$$

Consequently, for $N$ stored records, the height $h$ of the B+ Tree is bounded logarithmically in the fanout:

$$
h \le 1 + \left\lceil \log_{\lceil B/2 \rceil} \left(\frac{N}{2}\right) \right\rceil.
$$

Keeping $B$ large minimizes random page reads during point lookups while keeping leaf nodes doubly linked to support sequential range scans.

## Benchmarked Strategies

The benchmark harness evaluates both B-Tree and B+ Tree variants across point queries and range queries under four configurations:

- **Intra-Node Search:** Compares branch-predictable linear scans against $O(\log B)$ binary search within fixed-size $4\text{ KB}$ pages to quantify cache-locality vs. comparison-count trade-offs.
- **Range Query Traversal:** Compares recursive tree descent against direct sequential traversal along the B+ Tree leaf linked list, isolating the I/O savings achieved by eliminating repeated internal-page visits.
