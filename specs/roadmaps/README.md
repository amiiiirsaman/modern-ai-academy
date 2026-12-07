<!-- Convention doc installed into the project as specs/roadmaps/README.md by the
     my-roadmap-author skill on first roadmap creation, so the convention lives with
     the repo. Do not copy this comment when installing. -->
# Roadmaps

A **roadmap** decomposes an ambitious initiative that is too big for a single spec into a
sequence of **phases**, each small enough to be its own spec with a verifiable done-gate.
Roadmaps exist so a large feature / refactor / migration can be planned once and executed
across many sessions without losing context or re-litigating decisions.

Think of it as one level above a spec: *initiative → phases → specs*. The roadmap is the
RFC + milestone list + decision log for the whole initiative; each phase is a normal spec.

## When to use a roadmap (vs. a single spec)

Use a roadmap when the work:

- spans **multiple specs**, **or**
- mixes **non-code phases** (investigation, DB migration) with code phases — each needing a
  *different* definition of "done" and a *different* way to verify it, **or**
- needs to be handed to a **fresh session** phase-by-phase.

Otherwise just write a normal spec. Don't reach for a roadmap for a single bug or a
self-contained feature.

## The two-level structure (important)

- **`specs/roadmaps/<slug>/ROADMAP.md`** — the **only** file that lives here (besides this
  README). Vision, non-goals, guiding constraints, the phase table with entry/exit gates,
  and the decision log. It is an **index and narrative**, not a container.
- **Phase specs** live in the project's **canonical** spec directory — default
  `specs/<roadmap-slug>-pN-<phase>/`, or wherever this project keeps its specs — exactly
  where every other spec and every spec-reading tool already looks. The roadmap's phase
  table links out to them. (Reserved directories like `roadmaps/`, `steering/`,
  `ai-testing/`, and `test-reports/` under `specs/` are not specs.)

### Never nest phase specs inside the roadmap directory

Two concrete reasons:

1. **Discoverability.** Tools and agents glob the canonical spec directory. A spec buried
   under `specs/roadmaps/` is invisible to them, so your biggest initiatives would
   silently fall out of tooling.
2. **Lifecycle.** A roadmap is *time-bound* and gets archived when the initiative ships.
   Specs are the *permanent record* of what was done. Nesting couples the two, so archiving
   the roadmap would take the history with it.

You still get "everything in one place" — via the **index** (the phase table links out),
not physical nesting. Prefix phase-spec slugs with the roadmap slug + phase number
(`<roadmap-slug>-p1-...`) so they sort adjacently and their provenance is obvious. Example:

```
specs/roadmaps/my-initiative/ROADMAP.md      ← index + decision log; links to ↓
specs/my-initiative-p1-current-state/         (kind: docs)
specs/my-initiative-p2-shared-schema/         (kind: migration)
specs/my-initiative-p3-cutover/               (kind: code)
```

## Roadmap ≠ durable rules

The project's rule layer (`CLAUDE.md`, `specs/steering/`) holds **timeless** rules. A
roadmap is a **time-bound plan for one initiative**; archive it when done by moving its
directory to `specs/roadmaps/archive/<slug>/` (fix the ROADMAP's relative links and
repoint inbound references; the phase specs never move). If a decision made while
executing a roadmap turns out to be a permanent, project-wide rule, **promote it into the
rule layer** — don't leave a durable rule stranded in a roadmap.

## Verifiable gates for non-code phases

The reason to split phases is that each *kind* has a different done-gate:

- **`docs` / review** → exit = a written artifact exists at a named path and a reviewer
  confirms it **against the actual code** (cite files/functions/tables so it's checkable).
- **`migration`** → exit = runs clean from a prod-shaped snapshot, backward-compatible
  (old code still works — the **Expand** half of Expand/Contract), backfill reconciled,
  rollback tested, **zero behavior change**.
- **`code`** → exit = requirements met, verified in the running stack, old path removed
  (the **Contract** half) where applicable.

## Skills

- **`/my-roadmap-author <vision>`** — decompose a vision into `ROADMAP.md` (phases, kinds,
  entry/exit gates, non-goals, decision log). Plan only; writes no specs and no code.
- **`/my-roadmap-advance <slug> [phase] [/exec-skill]`** — reconcile status, tee up the next
  phase (scaffold a roadmap-context brief in the canonical spec directory), hand
  app-changing phases (code/migration) to the delivery skill or run docs/investigation
  phases via the investigation skill (investigations publish to `docs/investigations/`;
  the phase dir links them), and on completion mark the phase done + harvest its decisions
  back into the roadmap. Safe to re-run; ideal in a fresh session.

## Lifecycle at a glance

```
/my-roadmap-author  →  ROADMAP.md (approved)
      │
      ▼
/my-roadmap-advance <slug>  →  scaffolds phase-1 brief → hand off (app) / inline (docs)
      │                                                     │
      │  (phase 1 executed & its exit gate met)             │
      ▼                                                     ▼
/my-roadmap-advance <slug>  →  closes phase 1 (✅ + decisions harvested to log)
                             →  scaffolds phase-2 brief → hand off / inline
      │
      ▼   ... repeat until all phases ✅ → roadmap Status: complete → archive
```
