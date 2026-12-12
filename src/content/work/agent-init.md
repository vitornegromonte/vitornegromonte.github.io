---
title: "agent-init"
keyword: "agent-init"
summary: "A cookiecutter for agent instructions. One command copies the right rule modules into a project, installs the subagents and skills those modules ship, and wires everything into CLAUDE.md"
role: "Software Engineer"
date: 2026-11-28
tags: ['Rust', 'Agents', 'CLI']
url: "https://github.com/vitornegromonte/agents-init"
repo: "https://github.com/vitornegromonte/agents-init"
featured: true
draft: false
status: "active"
category: "Developer Tool"
abstract: "A cookiecutter for agent instructions. One command copies the right rule modules into a project, installs the subagents and skills those modules ship, and wires everything into CLAUDE.md"
---

I had dozens of coding rules for my agents scattered across multiple repositories. Since I prefer not to rely on global rules in Claude Code, I built this:

```
                              _            _         _  _
    __ _   __ _   ___  _ __  | |_         (_) _ __  (_)| |_
   / _` | / _` | / _ \| '_ \ | __| _____  | || '_ \ | || __|
  | (_| || (_| ||  __/| | | || |_ |_____| | || | | || || |_
   \__,_| \__, | \___||_| |_| \__|        |_||_| |_||_| \__|
          |___/
```

**Rules and subagents for your AI coding agents, installed per project.**

`agent-init` is a small Rust CLI that works like a cookiecutter for agent instructions. It detects what a project uses, copies the matching rule modules and subagents into it, and writes them in the format each tool reads: Claude Code, Codex, GitHub Copilot, and Cursor. Your own notes are never overwritten, and re-running it is safe.

- **One source, four tools.** Rules live once in `.agents/` and are rendered for `CLAUDE.md`, `AGENTS.md`, Copilot, and Cursor.
- **Composable.** A fullstack project gets `python`, `fastapi`, `typescript`, `frontend`, `react`, and `fullstack` together. Each rule lives in exactly one module.
- **Edit-safe.** A manifest tracks what the kit installed. Your edits are kept, and kit updates are merged into them.
- **Plain files.** The kit is Markdown and TOML. Edit a rule in your editor; nothing to rebuild.
- **Lightweight.** One static binary of about 2.5 MB. Detection takes about 40 ms.

## The picker

Run `agent-init` in a terminal. **Space ticks or unticks, enter continues, ctrl-c cancels** and writes nothing. Typing filters the list.

1. **Modules.** Every module with its description. Detected ones are pre-ticked with the reason shown. Modules that go together are suggested (`react` suggests `frontend` and `typescript`).
2. **Tools.** Which of Claude, Codex, Copilot, and Cursor to write for.
3. **Settings.** Project values the chosen modules ask for, such as the test command.
4. **Agents and skills.** Optionally pick them one by one.
5. **Review.** A summary of Modules, Remove, Tools, Settings, Skipped, and Subagents, with a menu: Apply, Edit modules, Edit tools, Edit settings, Edit agents and skills, Edit subagents, Cancel. You can change any answer until you apply.

A preview of every file follows, then one confirmation.

**Unticking an installed module removes it**, shown in red under Remove. Unticking a tool removes its generated files. Both keep anything you edited, exactly like `remove`. Outside the picker, runs are additive; `remove` and `tools` are the explicit forms.

## Modules

| Module | Covers | Detected when |
|---|---|---|
| `base` | Small diffs, no secrets, honest reporting, plain-English writing | always |
| `python` | uv, ruff, typing, pytest, hypothesis | Python project files |
| `fastapi` | Thin routers, async discipline, Pydantic, migrations | Python and a `fastapi` dependency |
| `pytorch` | Device and dtype, shapes, autograd, training-loop hygiene | Python and `torch`, `torchvision`, or `torchaudio` |
| `jax` | Pure functions, PRNG keys, `jit`, static shapes | Python and `jax`, `flax`, `equinox`, or `optax` |
| `ml-correctness` | Numerics, correctness tests, distributed hygiene | Python and a deep-learning dependency |
| `ml-research` | Reproducible experiments, 8 agents, 3 skills (below) | Python and ML dependencies, notebooks, or `experiments/`, `configs/`, `notebooks/` |
| `rust` | fmt, clippy, error handling, `unsafe` discipline | `Cargo.toml` |
| `cpp` | Modern C and C++: RAII, warnings, sanitizers | `CMakeLists.txt`, `meson.build`, or a Makefile with C/C++ sources |
| `python-native` | PyO3/maturin, pybind11, nanobind, Cython | Python and one of those |
| `typescript` | strict mode, no `any`, boundary validation | `tsconfig.json` or a `typescript` dependency |
| `frontend` | Accessibility, state, async views | react, vue, svelte, next, vite, or astro, or `index.html` |
| `react` | No `useEffect` for data flow, no timers, small components | `react` or `next` |
| `fullstack` | API contract, error shape, dev proxy, env, one command | Python and a frontend |
| `testing` | Behavior tests, determinism, property-based tests | `tests/`, pytest config, vitest/jest config, or `#[cfg(test)]` |

Detection looks at the project root and two levels below it, so monorepos (`backend/`, `web/`, `apps/*`) work. It skips `node_modules`, `.venv`, `venv`, `target`, `build`, `dist`, `.git`, `.agents`, and `.claude`.

Modules are additive and each rule lives in exactly one: `react` complements `frontend` and `typescript`; `fastapi` complements `python`; `pytorch` and `jax` complement `python` and `ml-research`. `tests/run.sh` fails if one rule line appears in two modules. Lines tagged `<!-- starter -->` are gap-fillers, not taken from the source rule sets; `rust`, `cpp`, and `python-native` are entirely starter content.

### The `ml-research` module

It ships eight subagents and three skills. Subagents cannot start other subagents, so the orchestrator is the `/research` skill, which runs in your main session and dispatches one subagent per stage.

| Stage | Subagent |
|---|---|
| 1 | `scout` expands the question into search plans, including opposing queries |
| 2 | `literature-retriever` fetches sources and assigns evidence levels E0 to E3 |
| 3 | `evidence-auditor` checks each claim against its source |
| 4 | `adversarial-reviewer` looks for prior art and missing controls |
| 5 | `research-strategist` designs experiments with decision rules fixed in advance |
| 5b | `adversarial-reviewer` gates the strategy: `PASS`, `REVISE`, or `STOP` |
| 6a | `experiment-engineer` implements and runs one experiment |
| 6b | `experiment-evaluator` recomputes the metrics and gives a verdict |
| any | `reviewer` reviews a change against the plan and rules |

Skills: `/research`, `/run-experiment`, `/record-experiment`. Three agents (`adversarial-reviewer`, `evidence-auditor`, `experiment-evaluator`) set `omitClaudeMd: true` and therefore do not see the kit's rules; that is deliberate in the originals. The generic `code-reviewer` subagent in `claude-agents/` is opt-in with `subagents on`.

## Supported tools

| Tool | `tools` name | File | How the rules get there |
|---|---|---|---|
| Claude Code | `claude` | `CLAUDE.md` | Managed block of `@.agents/<m>/AGENT.md` imports, or `@AGENTS.md` when `codex` is also on |
| Codex and any AGENTS.md reader | `codex` | `AGENTS.md` | Managed block with the rules inlined |
| GitHub Copilot | `copilot` | `.github/copilot-instructions.md` | Managed block with the rules inlined |
| Cursor | `cursor` | `.cursor/rules/<module>.mdc` | One generated file per module, `alwaysApply: true` |

Only Claude Code expands `@imports`, so the other tools get the text itself. It is read from `.agents/<module>/AGENT.md`, so a local edit to a module reaches every tool on the next run. The choice is stored in `.agents/config.toml`.

Dropping a tool (`agent-init tools claude` after `all`, or unticking it in the picker) cuts its managed block, deletes a file that held nothing else, and deletes unedited generated Cursor files. Edited files and your own notes stay.


## Project settings

Some rules refer to values only the project knows, such as "the project's test command". Modules declare these questions; the picker asks them once, and `agent-init set <key> <value>` changes them later. Answers live in `.agents/config.toml` and render into `.agents/project/AGENT.md`, which every tool receives. `agent-init doctor` warns about unset values.

```bash
agent-init set                          # list settings and their values
agent-init set python_test 'make test'
```

Current keys: `python_test`, `js_test`, `library_package`, `remote_host`, `bibliography`.

## Skipping agents and skills

```bash
agent-init skip ml-research/scout                # agent
agent-init skip ml-research/skills/run-experiment
agent-init include ml-research/scout             # bring it back
```

A skipped item is deleted if you never edited it, kept (and untracked) if you did, and stays out on every update. The CLI warns when a skill dispatches an agent you skipped, for example `/research` and `scout`. A name that is both an agent and a skill needs the full form `module/agents/name` or `module/skills/name`.

## How your edits are protected

`.agents/.agent-kit-manifest` records the hash of every file the kit installed. For each destination file:

| State | Result |
|---|---|
| Missing | Installed. |
| Identical to the kit | Nothing to do. |
| Differs, and you never touched it | Updated to the kit version. |
| You edited it, the kit did not change it | Yours is kept. `--force` overwrites. |
| You edited it, the kit changed it, and the edits do not touch the same lines | **Merged.** Three-way merge against the copy in `.agents/.base/`. |
| Overlapping changes, or no stored copy | Never overwritten silently. A diff is shown; `--force` overwrites, `--skip-existing` keeps, a terminal asks (`y / N / a / s`). Non-interactive runs keep your file. |

`status` and `diff` show edited and outdated files at any time. `remove` deletes only files that still match their recorded hash. The managed block is the only region of `CLAUDE.md` the kit rewrites.

## Authoring modules

A module is a directory under `modules/`:

```
modules/<name>/
├── AGENT.md        required: concise, imperative rules; first line is the "managed by agent-kit" comment
├── module.toml     description, order, detection, questions
├── agents/*.md     optional: subagents, installed to .claude/agents/
└── skills/<s>/     optional: skills, installed to .claude/skills/<s>/
```

To add one: create the directory, write `AGENT.md`, add `module.toml`, then run `tests/run.sh` (it checks the header and flags duplicate rules).

### `module.toml`

```toml
description = "Thin routers, async discipline, Pydantic, migrations"
order = 20                      # position in the picker and the block (default 1000)
implies = ["python"]            # suggested in the picker, never forced
always = false                  # true: always installed (only base)

[[detect]]                      # rules are OR-ed; fields inside one rule are AND-ed
requires = ["python"]           # other modules that must be detected
python_deps = ["fastapi"]       # package in pyproject, requirements, setup.py, Pipfile, ...

[[ask]]                         # a project value the rules refer to
key = "python_test"
prompt = "Python test command"
default = "uv run pytest"

[uses]                          # skill -> agents it dispatches (drives skip warnings)
research = ["scout", "literature-retriever"]
```

Detection fields: `requires`, `files` (name globs), `and_files` (a second set that must also match), `dirs`, `python_deps`, `node_deps` (package.json keys), and `grep_files` with `grep` (a case-insensitive regex). Run `agent-init detect --why` to see which rule fired. A module with no rules may ship an executable `detect` script instead: exit 0 if it applies. It runs in the project root with `AGENT_KIT_DIR` set, and `lib/detect-lib.sh` has helpers.