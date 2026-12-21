---
title: "LifeMate — Zalo AI Challenge 2026"
summary: "Vietnamese voice-to-action multi-step tool-calling agent built under a strict 6B parameter budget using Dual-ASR and LoRA-tuned Qwen3-4B-Instruct."
category: "AI/ML"
year: "2026"
featured: false
order: 7
tech:
  - Python
  - PyTorch
  - Qwen3-4B LoRA
  - Whisper / PhoWhisper
  - Tool Calling
repoUrl: "https://github.com/LeatuyrBertyk/ZaloAIChallenge2026-Lifemate"
courseOrContext: "Zalo AI Challenge 2026 — Team AIO_HacDaiBangBang"
---

## Overview

Developed for the **LifeMate** track of the Zalo AI Challenge 2026, this project builds an offline Vietnamese voice-to-action agent capable of executing multi-step tool calls under tight hardware and parameter constraints ($5.600\text{B}$ total parameters, strictly under the $6.0\text{B}$ competition limit, $16{,}384$ context window, and deterministic decoding).

## System Pipeline

- **Dual-ASR Front End:** Combines fine-tuned `Whisper-v3-turbo` and `PhoWhisper-medium` acoustic models to improve transcription robustness across Vietnamese accents and domain-specific command phrasing.
- **Tool-Calling Policy Model:** Fine-tunes `Qwen3-4B-Instruct` with LoRA (`PureLoRA v8`) under deterministic decoding and runtime schema guardrails to emit structured multi-step tool invocations.

## Evaluation Reflection

| Evaluation Split | Official Score | Configuration |
| :--- | :---: | :--- |
| Public Test | 59.93000 | Dual-ASR + Qwen3-4B-Instruct LoRA |
| Private Test | 48.3800 | Identical offline weights and runtime guardrails |

The gap between public and private splits highlights the generalization challenge of compact ($< 6\text{B}$) voice-to-action models under unseen dialects and out-of-distribution tool sequences, informing ongoing work on error-aware ASR-to-agent conditioning.
