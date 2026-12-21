---
title: "FinEco Agent"
summary: "Multi-stage agentic academic writing and research web application with source-grounded citations and split-pane Markdown/PDF preview."
category: "AI/ML"
year: "2026"
featured: true
order: 1
tech:
  - Python
  - Agentic AI
  - Structured Citations
  - Markdown / PDF
repoUrl: "https://github.com/LeatuyrBertyk/FinEco-Agent"
courseOrContext: "Local-first Academic Research Agent"
---

## Overview

FinEco Agent is a local-first agentic research and academic drafting system tailored to economics, finance, and management literature. Rather than delegating an entire document to a single unconstrained language-model call—which routinely introduces fabricated statistics and broken citations—the system separates model reasoning from deterministic Python orchestration under an explicit **Model + Harness** architecture.

## Architecture and Design

The drafting pipeline decomposes document production into verifiable stages:

1. **Document Ingestion:** Parses heterogeneous reference corpora (PDF, PPTX, XLSX, CSV, and Markdown) into indexed text spans with traceable provenance metadata.
2. **Retrieval and Outline Grounding:** Constructs a structured section outline anchored to retrieved evidence before prose synthesis begins.
3. **Source-Grounded Synthesis:** Generates section drafts where quantitative claims and bibliographic references are bound to verified source chunks.
4. **Split-Pane Preview and Export:** Renders synchronized Markdown editing alongside formatted PDF preview for rapid academic review.

## Key Engineering Priorities

- Deterministic harness validation between pipeline stages to isolate citation drift and schema violations.
- Local-first execution to keep proprietary research notes and financial datasets under user control.
- Offline evaluation hooks to measure grounding fidelity independently of prompt formatting.
