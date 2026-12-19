---
title: "Pretty Duck: Domain-Aware LLM Quantization"
keyword: "pretty_duck"
summary: "Domain-aware low-bit quantization meets mechanistic interpretability: patching finds the circuits a domain relies on, then simulated quantization tests whether protecting them helps, and often shows it does not."
role: "ML Researcher — Interpretability"
date: 2026-12-19
tags: ['Python', 'LLM Quantization', 'Mechanistic Interpretability']
url: "https://github.com/vitornegromonte/pretty_duck"
repo: "https://github.com/vitornegromonte/pretty_duck"
featured: false
draft: false
status: "active"
category: "Interpretability"
abstract: "An experiment on whether low-bit quantization damage follows the circuits a model uses for a domain's facts, combining activation patching, exact size accounting, and careful measurement of what protecting those components actually buys."
---

Quantization papers usually report a few lost benchmark points at 4 or 3 bits. The more useful question is which knowledge goes first, and whether the loss lines up with something inside the network.

**pretty_duck** tests one candidate answer: maybe the damage concentrates in the circuits a domain's facts run through, and keeping those components at full precision protects that domain. The work sits between quantization and mechanistic interpretability, and several of its clearest results are things that did not hold up.

## Finding the circuits

Minimal-pair activation patching finds sets of about 1% of the model's units that restore most of a fact's answer logit difference on held-out facts, and whose removal destroys it. At neuron level the MLP part of a circuit is specific to its domain, while the attention heads are shared. Directly measured per-layer sensitivity is cheap, roughly additive, and the best allocation signal the experiments found.

## What the quantization tests showed

All quantization is simulated on dequantized weights: no packed model is run and no speed-up is claimed. Sizes come from exact format formulas rather than nominal bits, and every quoted number is marked measured, estimated, or simulated.

- **A real gain:** clipping the group range is the largest quantizer-side gain found. Under GPTQ at int3, the NLL gap to fp16 drops from 0.18 to 0.07.
- **A result that did not hold:** protecting a discovered circuit helped under round-to-nearest in one rounding realization, but not under GPTQ, and not specifically for the circuit's own domain.
- **A warning about measurement:** equivalent quantized models vary by about 6 letter-accuracy points across GPUs; the same GPTQ run scored 49.5% and 40.7% on two cards. Damage needs continuous metrics and several realizations, not one accuracy number.
- **Negative results:** a domain-contrast score did not change bit allocation, mean-ablation selectivity turned out to be explained by perturbation dose, and a diagonal error term was uncorrelated with measured per-layer damage.

## Limits

One model family, one rounding realization per reported condition, small fact sets, and simulated rather than packed quantization. Each result file stores its configuration and a provenance record (commit, software, GPUs, dtype), and the suite resumes where a run stopped. Method details and caveats live in the repository's ADR and paper draft.
