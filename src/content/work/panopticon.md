---
title: "Panopticon: Discord Community Analytics"
keyword: "panopticon"
summary: "Self-hosted Discord analytics for one server: activity and collaboration dashboards built from collected messages, plus an optional small-model rubric evaluation used as assistive evidence."
role: "Software Engineer — Data Analytics"
date: 2026-12-19
tags: ['Python', 'Discord API', 'Small Language Models', 'Data Analytics']
url: "https://github.com/vitornegromonte/panopticon"
repo: "https://github.com/vitornegromonte/panopticon"
featured: false
draft: false
status: "active"
category: "Data Analytics"
abstract: "A self-hosted Discord analytics system: one bot collects a server's messages, a dashboard turns them into activity and collaboration views, and an optional small language model scores members against a rubric, with consent, deletion, and human review written in."
---

A Discord server leaves a detailed record of how a community works: when people show up, which channels carry conversation, who replies to whom. **Panopticon** turns that record into a self-hosted dashboard for one server, and adds an optional small-model rubric evaluation for selection processes, where the stakes are higher and the privacy obligations are real.

## What the dashboard shows

A bot collects messages from one guild; a backfill command reads older text-channel history in one pass, skipping threads, forums, and direct messages. The dashboard is a single page in Brazilian Portuguese with a sticky menu (overview, activity, network, members):

- totals, active members, channels, and average message length;
- messages per day, channel share, weekday and hour heatmaps;
- top members, replies and mentions sent, messages against reach;
- a reply and mention network graph with a tie-strength filter;
- a member panel with collaboration metrics, history, and evaluation notes alongside their evidence.

The time range and open member live in the URL (`?days=30&member=ID`), so a view can be shared or bookmarked. There is no login; the README says to bind it to `127.0.0.1` and use an SSH tunnel on a remote host.

## The model layer

`rubric.json` defines variables with descriptions and anchors for scores 1, 3, and 5. The evaluator scores members with at least 10 messages over a window ending at UTC midnight; rerunning on the same day replaces those rows, and scores are versioned by rubric and prompt. It talks to any OpenAI-compatible endpoint: OpenRouter by default, a local Ollama model, or Gemini. Rate limits are retried using `Retry-After` or exponential backoff up to 60 seconds; a member that still fails is skipped and the run continues. Reasoning models need a higher output-token cap, and the README explains that failure mode.

Scores are assistive evidence. A person makes the final decision.

## Privacy is part of the design

The database holds personal data and message content is sensitive. The README tells operators to explain what they collect and why, get consent where the law requires it (LGPD, GDPR), limit collection to the channels a process needs, set a retention period, avoid training AI on message content, and never let the model decide alone. `discord-analytics-delete-user` removes a member's data on request.

## Limits and stack

Backfill ignores threads, forums, and DMs; the dashboard does not filter by guild; and there is no automatic retention job yet, so scheduled deletion is up to the operator. The frontend is Vue 3, TypeScript, Vite, Tailwind, and shadcn-vue, built to static files so the server needs no Node; a systemd unit is included.
