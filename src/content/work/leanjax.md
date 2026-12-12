---
title: "LeanJAX"
keyword: "LeanJAX"
summary: "A functional, shape-aware, progressively verified tensor framework in Lean 4, inspired by Google's JAX."
role: "Author & Maintainer"
date: 2026-12-01
tags: ['Lean 4', 'JAX', 'Formal Verification']
url: "https://github.com/vitornegromonte/leanjax"
repo: "https://github.com/vitornegromonte/leanjax"
featured: false
draft: false
status: "active"
category: "Machine Learning Systems"
abstract: "A functional, shape-aware, progressively verified tensor framework in Lean 4, inspired by Google's JAX."
---

```
           L E A N · J λ X           
```

**A functional, shape-aware, progressively verified tensor framework in Lean 4, inspired by JAX.**

> **Status: early development.** The tensor core exists and is tested. Numerical operations
> beyond elementwise arithmetic, automatic differentiation, neural network layers, and the
> Transformer are still on the roadmap.

## What is this?

LeanTorch inspired this project. Since I now use JAX every day, I wanted a framework in the
same spirit, built in Lean 4. The long-term goal is a decoder-only language model that runs
on top of it.

LeanJAX explores what a numerical computing and machine learning framework looks like when
functional programming, dependent types, and formal reasoning are first-class design
constraints rather than add-ons.

It borrows JAX's functional model and PyTorch's tensor-centric interface. Its aim is a small,
readable decoder-only language model as an end-to-end demonstration, not a production runtime.

## Current state

Implemented in `LeanJAX/Basic.lean`:

| Area | API | Notes |
| --- | --- | --- |
| Shapes | `Shape`, `Shape.numel` | A scalar is the empty shape `[]` |
| Tensors | `Tensor`, `Tensor.numel` | Row-major `Array Float` with a `List Nat` shape |
| Construction | `Tensor.ofArray?` | Checks the element count against the shape |
| Access | `Tensor.get?` | Bounds-checked |
| Reshaping | `Tensor.reshape?` | Keeps the element count |
| Transposition | `Tensor.transpose2D?` | Rank-2 only |
| Elementwise | `Tensor.map`, `add?`, `sub?`, `mul?` | `add?`, `sub?`, and `mul?` require equal shapes |
| Scalars | `Tensor.addScalar`, `Tensor.mulScalar` | Preserve the shape |

Matrix multiplication, reductions, softmax, autodiff, layers, attention, and the language model
are all planned. Nothing here is claimed to be verified yet.

## Requirements

- [Lean 4](https://leanprover.github.io/) via [`elan`](https://github.com/leanprover/elan).
  The exact version is pinned in `lean-toolchain`.
- Lake, which ships with Lean.

No external dependencies are required.

## Design principles

- **Functional first.** Pure functions and immutable values. Transformations are explicit.
- **Shape aware.** Shapes are tracked and validated. Dependent types may encode them later,
  but runtime validation is preferred where typing would add disproportionate complexity.
- **Correctness before performance.** Every operation documents its shape and numerical
  assumptions, and has tests.
- **Progressive verification.** Prove small, useful structural properties. Never hide gaps with
  `sorry`, `admit`, or axioms.
- **Minimalism.** A small, coherent core, not a reimplementation of JAX or PyTorch.

## Roadmap

| Milestone | Deliverable | Status |
| --- | --- | --- |
| 1. Lean foundation | Tensor core, shapes, indexing | ✅ |
| 2. Numerical computing | Matmul, reductions, softmax, numerical tests | 🚧 |
| 3. Functional transforms & AD | Composition, reverse-mode autodiff, gradient checks | Planned |
| 4. Neural network primitives | Linear, embeddings, normalization, activations | Planned |
| 5. Transformer | Attention, causal masking, decoder blocks | Planned |
| 6. Tiny language model | Decoder-only model, next-token prediction | Planned |
| 7. Verification & refinement | Structural proofs, differential testing, API polish | Planned |
