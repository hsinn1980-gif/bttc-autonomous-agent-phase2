# data

This directory contains **optional, derived reference data** from Phase1 execution.

The files in this directory are **not raw logs** and **not experimental inputs**.  
They exist solely to help readers understand *what kinds of executions occurred*,  
without exposing full operational logs or creating interpretive bias.
This file is a partial, non-exhaustive reference and should not be interpreted as results.
---

## What This Directory Is For

The `data/` directory may contain:

- Derived summaries extracted from execution logs
- Lightweight, human-readable references
- Non-executable, non-authoritative data

Its purpose is **contextual reference**, not analysis.

---

## What This Directory Is NOT For

The `data/` directory is **not** used for:

- Model training
- Phase2 inputs or baselines
- Statistical analysis
- Performance evaluation
- Reproducing Phase1 behavior

No file in this directory should be interpreted as  
“results” or “outcomes” of Phase1.

---

## About `summary_history.jsonl`
`data/summary_history.jsonl` contains a small, curated subset of execution summaries derived from Phase1 logs, provided for transparency and reference.  
This file is **not exhaustive**, **not a result dataset**, and **not used as input or baseline for Phase2**.

If present, `summary_history.jsonl` is:

- A **derived file**
- Extracted from execution logs (`loop.log`)
- Containing **only `SUMMARY_LOG` entries**
- Preserving original execution metadata without interpretation

Key properties:

- One line per execution
- No aggregation or transformation
- No added metrics or conclusions

---

## Phase2 Boundary Notice

Files in this directory:

- Are **not** used as inputs for Phase2
- Do **not** influence later behavior
- Exist for reference and transparency only

Phase2 begins from a **conceptual reset**, independent of this data.

---

## Design Principle

This directory follows a single principle:

> **Make execution observable without making interpretation unavoidable.**

If this directory is empty, that is intentional and acceptable.

These ABI files are provided for reference only.
They are not intended for direct execution.