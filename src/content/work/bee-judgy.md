---
title: "bee-judgy: LLM-as-a-Judge Pipeline"
keyword: "bee-judgy"
summary: "A config-driven LLM-as-a-judge pipeline for selection: deterministic eligibility gates, parallel rubric scoring, content-addressed caching, and reports built to be audited."
role: "Software Engineer — Evaluation Tools"
date: 2026-12-19
tags: ['Python', 'LangGraph', 'LLMs', 'Ontologies', 'SQLite', 'pytest']
url: "https://github.com/vitornegromonte/bee-judgy"
repo: "https://github.com/vitornegromonte/bee-judgy"
featured: false
draft: false
status: "active"
category: "Evaluation Tools"
abstract: "An LLM-as-a-judge pipeline for candidate selection that runs from one TOML file: deterministic checks before any model call, rubric scoring over only the fields you choose to expose, and ranked decisions with a full audit trail."
---

Using an LLM to score candidates is easy to demo and hard to defend. Someone will ask what the model saw, which rubric it used, why candidate A ranked above candidate B, and what happened when a call failed. **bee-judgy** is built so those questions have written answers.

The pipeline reads candidates from a CSV and everything else from one TOML file. Deterministic eligibility rules run first and can block a candidate or subtract points without calling a model. Eligible candidates are then scored in parallel against weighted criteria, each with a Markdown rubric and a weight; the weights sum to 1.0. Aggregation is a weighted mean minus penalties, and a decision strategy (`top_k`, `threshold`, per-group `quota`, or a Python hook) turns the scores into a ranked selection. A new selection process needs a new config, not new Python.

## What reaches the model, and what does not

- **Explicit visibility.** Only the `profile_fields` listed in the config reach the LLM. Names, emails, IDs, and every other column stay out, and `redact_non_profile` keeps non-profile columns out of persisted reports and cache entries too.
- **Untrusted by default.** Profile values and artifact summaries are HTML-escaped and wrapped as untrusted evidence, so a candidate cannot close the evidence block and issue instructions.
- **Deterministic gate first.** Eligibility rules (`lt`, `lte`, `gt`, `gte`, `eq`, `contains`, `in`) run before any model call. Malformed model answers are retried once; failed evaluations end up as errors, never as silent zeros.
- **Artifacts as evidence.** Optional local files or public URLs are stored once by content hash, extracted into property-graph ontologies by the external `ontology-anything` CLI, and appended to criterion prompts as a bounded summary. Downloads reject private, loopback, and link-local addresses, with per-file size and time caps.
- **Cheap to repeat.** Evaluations and artifacts are content-addressed and cached, keyed by model, temperature, prompt template, rubrics, weights, eligibility rules, and the fields that can affect scoring. Changing an unused column does not trigger re-evaluation, and failed calls are not cached.

## Reports and reproducibility

Output comes as CSV, Markdown, and JSON, plus per-candidate JSON with the full evaluation. `summary.json` records rubric SHA-256 hashes, a config hash, prompt template version, model, provider, temperature, and base URL. CSV cells are guarded against formula injection and candidate-controlled text is escaped. The pipeline runs on LangGraph with one task per candidate and per criterion under a single concurrency cap.

The test suite is 103 offline tests including Hypothesis property tests, and mutation testing covers the core modules: 421 of 424 mutants are killed, with the three survivors equivalent mutants in the rule cache. CI runs the tests and builds the package on every push.

## Limits

The bundled example is synthetic; a real run needs a provider key and, if artifacts are enabled, the `ontology-anything` binary. Selection rules beyond the built-in strategies need a Python hook, and the hook can reorder and filter eligible candidates but cannot select outside them. Treat the output as decision support: the rubric and the final call stay with the people running the process.
