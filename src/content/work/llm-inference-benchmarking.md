---
title: "LLM Inference Benchmarking Suite"
keyword: "models-eval"
summary: "A sweep harness for LLM inference: runs each combination of model, quantization, KV cache, and prefix cache in its own subprocess and checkpoints every cell to Parquet."
role: "ML Systems Engineer — Inference Benchmarking"
date: 2026-06-17
tags: ['Python', 'Rust', 'Hugging Face Transformers', 'vLLM', 'OpenAI-compatible APIs']
url: "https://github.com/vitornegromonte/models-eval"
repo: "https://github.com/vitornegromonte/models-eval"
featured: false
draft: false
status: "active"
category: "Machine Learning Systems"
abstract: "A benchmarking suite for LLM inference across local GPU and hosted API backends. Each configuration permutation runs in isolation, so memory and power telemetry belong to that cell alone, and every completed cell is saved."
---

Comparing LLM serving setups is easy to get wrong. One backend keeps a warmed allocator between runs, another leaves a KV cache behind that shifts the memory readings, and a crash halfway through a sweep leaves a scatter of partial rows. The numbers end up describing the order of experiments more than the configurations.

**models-eval** runs those comparisons on purpose. A YAML file describes a matrix of models, quantization formats, cache settings, and generation lengths; the sweep runs every cell against a dataset, scores the outputs, and records what the hardware did.

## What each cell records

Results are Parquet rows carrying the full configuration, accuracy (`exact_match_pct`, `normalized_match_pct`, and an optional LLM-judge score), throughput and latency, sampled hardware telemetry, and the prompts, references, and predictions behind the cell. `extract_results.py` prints per-cell summaries, exports metrics to CSV, and dumps predictions for spot checks.

## Why the numbers hold up

- **One cell, one subprocess.** Every configuration runs in a fresh process. Background NVML and psutil sampling records peak and average VRAM, power draw, and GPU utilization for that process alone, so a previous run cannot warm the allocator or inflate the readings.
- **Checkpoints after every cell.** The Parquet file is rewritten as each cell finishes. If the run dies during the fifth cell, the first four are already on disk; only the cell in flight is lost.
- **Config validation that fails early.** The Pydantic schema rejects unknown keys at load time. A typo, or an option no code reads, stops the run and names the key instead of quietly doing nothing for an hour.
- **Mock before you spend.** `--mock` swaps in a simulated engine that reports latency and tokens per second without a GPU or network call. It validates the config, dataset mapping, and prompt pipeline before real GPU time or API credits.

## Backends

Local models run through vLLM or Hugging Face Transformers, with bitsandbytes `int8` and `int4` quantization. API models go through any OpenAI-compatible `/chat/completions` endpoint; OpenAI, OpenRouter, Gemini, and Maritaca resolve their base URL and key variable automatically, and a custom provider is a two-line config change. An optional judge model can score predictions instead of the built-in exact-match and normalized-match scorers.

## Limits

The suite is a measurement instrument, not a leaderboard. Numbers depend on the dataset, prompt template, model build, and GPU; the included configs are examples on a Brazilian exam dataset (`maritaca-ai/enem`). vLLM on Blackwell (RTX 6000, sm_100) may need a source build or a custom wheel.
