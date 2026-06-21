# Shadow Memory — Observability of Decision Structure

---

## 1. What is Shadow Memory?

Shadow Memory is a structured log that 
records **the internal decision context of the agent at each step**.

Unlike traditional logs that only record outcomes,  
Shadow Memory captures:

 - the alternatives that were available  
 - and how the final decision emerged among them  

---

## 2. Why Shadow Memory?

Phase 2 operates under strict constraints:

- no learning  
- no memory  
- no policy updates  

This creates a paradox:

> The system itself does not remember or learn  
> but we still want to understand how it decides  

---

### Core Idea

> The system does not remember.  
> The observer does.

Shadow Memory is **external memory for observation**, not for the agent.

---

## 3. Structure

Each log entry contains:

```json
{
  "candidates": [...],
  "selected": "exp-3",
  "selection_delta": {
    "score_diff": {
      "exp-1": 0.014,
      "exp-2": 0.103
    }
  },
  "decision_margin": {
    "top1_vs_top2": 0.014,
    "top1_vs_avg": 0.039
  },
  "baseline_anchor": null,
  "feature_vector": { ... },
  "timestamp": "2026-06-01T03:00:00Z"
}


## 4. Key Components

### Candidates
All experiments considered at the decision step.

---

### Selected
The experiment chosen after scoring.

---

### selection_delta
Difference in score between the selected experiment and others.

→ Shows **relative advantage**

---

### decision_margin
Metrics describing how strong the decision was:

- `top1_vs_top2`: gap between best and second-best  
- `top1_vs_avg`: gap between best and average  

---

### baseline_anchor

Always:
null

→ Confirms **stateless design**

---

## 5. What it Enables

Shadow Memory makes it possible to:

- reconstruct the decision process  
- measure how close different options were  
- analyze selection stability over time  
- detect structural bias in scoring  

---

## 6. Important Limitation

Shadow Memory does NOT:

- store past knowledge  
- influence future decisions  
- modify agent behavior  

It is strictly:

> an observational layer, not an operational one

---

## 7. Role in Phase 2

Shadow Memory is the defining feature of Phase 2.

| Phase   | Focus                    |
|--------|--------------------------|
| Phase 1 | execution evidence       |
| Phase 2 | decision observability   |

---

## 8. Summary

> Shadow Memory transforms a stateless system  
> into an observable system.
