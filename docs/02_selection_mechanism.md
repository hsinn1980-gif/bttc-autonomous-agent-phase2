
 Selection Mechanism — How Decisions Are Made

---

## 1. Overview

In Phase 2, the agent selects an experiment  
based on a fixed scoring function.

There is:

- no learning  
- no memory  
- no policy adaptation  

Each decision is made independently,  
based solely on the current candidate set.

---

## 2. Decision Process

The selection process follows a simple pipeline:

1. Generate candidate experiments  
2. Compute a score for each candidate  
3. Select the highest-scoring experiment  

---

## 3. Score Function

Each experiment is assigned a score:
score = 0.4 * knowledge (random) + 0.3 * diversity (novelty) + 0.2 * reliability (fixed) - 0.1 * cost (fixed)

---


#### Components

- **knowledge**  
  Random value (0–1), representing expected knowledge gain  

- **diversity (novelty)**  
  Predefined value per experiment  

- **reliability**  
  Fixed value (0.7 in Phase 2)  

- **cost**  
  Fixed value (0.2 in Phase 2)  

---

## 4. Selection Rule

The agent uses a deterministic rule:

> Select the experiment with the highest score

This is equivalent to:

argmax(score)

There is:

- no randomness in selection after scoring  
- no weighted sampling  
- no exploration strategy  

---

## 5. Properties of the System

### Stochastic Input

Although selection is deterministic,  
the system includes randomness via:


knowledge = Math.random()

This introduces variability in scores.

---

### Structural Bias

Experiments with higher **diversity (novelty)**  
receive a consistent advantage.

---

### Stateless Decisions

Each decision is independent:

- no historical data is used  
- no past results influence current selection  

---

## 6. What This Means

The system behaves as:

> a deterministic selector applied to a stochastic scoring function

---

## 7. Limitations

The selection mechanism does NOT:

- learn from previous outcomes  
- optimize over time  
- explore alternative strategies  

---

## 8. Role in Phase 2

| Aspect | Description |
|--------|------------|
| Goal | observe decision structure |
| Method | score-based selection |
| Memory | none |
| Adaptation | none |

---

## 9. Summary

> The selection mechanism in Phase 2  
> is simple, transparent, and fully traceable.

This simplicity enables:

- complete observability  
- reproducible reasoning  
- structural analysis of decisions 
