# BTTC Autonomous Research Agent — Phase 2 (Observation Autonomy)

---

## Research Question

Can a stateless autonomous agent maintain  
a stable select–execute–record loop  
without learning, memory, or human intervention?

### Phase 1
Can autonomous execution be sustained?

### Phase 2
Can the decision structure of an autonomous agent be observed?

---

## 1. What this is

This repository is an archive of **Phase 2 (Observation Autonomy)** 
of a BTTC-based autonomous research agent.

Phase 2 demonstrates that:

> An AI agent, operating under fixed policy and zero human intervention, 
> can continuously perform **experiment selection → execution → recording** 
> while exposing its internal decision structure through observation logs.

The focus of Phase 2 is **not performance**, but **observability of autonomous decision-making**.

---

## 2. What this is NOT

This repository is NOT:

- ❌ A model training or learning system 
- ❌ A performance benchmark or evaluation dataset 
- ❌ A production-ready deployable agent 
- ❌ A baseline or input dataset for Phase 3 

All interpretations are intentionally minimized to preserve 
the **stateless and non-learning nature of Phase 2**.

---

## 3. Core Concept

Phase 2 operates under strict constraints:

- **No learning**
- **No memory (baseline_anchor = null)**
- **No policy updates**
- **No human intervention**

Despite these constraints, the agent:

- Generates candidate experiments
- Assigns scores
- Selects a single experiment
- Executes it
- Records results on-chain

---

## 4. System Overview

### Off-chain
- GCP VM (Linux)
- Node.js runtime
- cron-based daily execution

### On-chain
- BudgetVault → ReceiptBook recording path
- Transaction-based execution logging

### Storage
- BTFS (dummy CID in Phase 2)

---

## 5. Selection Mechanism

score formula:
score = 0.4 * knowledge (random) + 0.3 * diversity (novelty) + 0.2 * reliability (fixed) - 0.1 * cost (fixed)

Selection rule:

> The experiment with the **highest score is deterministically selected (argmax)**

---

### Key Properties

- Selection is **stochastic (random knowledge factor)**  
- Structural bias exists via **diversity (novelty)**  
- No exploration policy is explicitly implemented  
- No historical learning is applied  

---

## 6. Shadow Memory (Core concept of Phase 2)

Phase 2 introduces **SHADOW_MEMORY_LOG**, which records:

- candidate experiments
- selected experiment
- score differences (selection_delta)
- decision margins (top1 vs top2)
- timestamped decision context

---

### Why Shadow Memory?

The system does not remember.  
The observer does.

---

Example:

```json
{
  "selected": "exp-3",
  "selection_delta": {
    "score_diff": {
      "exp-1": 0.014,
      "exp-2": 0.103
    }
  },
  "decision_margin": {
    "top1_vs_top2": 0.014
  }
}
```
________________________________________
7. Data Included
This repository includes only processed and structured observation data:
data/
 ├─ summary_history.jsonl
 └─ shadow_memory.jsonl
summary_history.jsonl
•	Result-level data (experiment, score, success, txHash)
shadow_memory.jsonl
•	Decision-level data (why it was selected)
________________________________________
8. Observations (Non-Interpretive)
From the Phase 2 logs:
•	Stable execution loop observed
•	All executions succeeded (success = true)
•	Selection is strictly score-driven
•	No memory or baseline affects decisions
•	Decision margins are often very small
________________________________________
9. Governance and Constraints
Phase 2 is governed by:
•	Fixed policy weights (no updates)
•	On-chain execution constraints (BudgetVault)
•	Stateless execution design
•	No feedback loop from past runs
________________________________________
10. Boundary to Phase 3
Phase 2 strictly avoids:
•	learning
•	policy adaptation
•	use of past data
Phase 3 may introduce:
•	memory mechanisms
•	learning-based scoring
•	adaptive selection strategies
________________________________________
11. What is intentionally excluded
The following are NOT included for security and governance reasons:
•	❌ .env (private keys, RPC URLs)
•	❌ raw loop.log
•	❌ VM-specific paths or credentials
•	❌ executable cron configurations
________________________________________
12. One-line Definition
Phase 2 is an observational experiment that demonstrates
how a stateless autonomous agent makes decisions over time
under fixed policy and zero memory.
________________________________________

## Acknowledgements

This project was developed with support from  
**Copilot (GPT-5 Chat) — Governance, Structuring & Observation Framework Support**

contributions:
- system structure articulation  
- documentation design  
- observation framing and interpretation boundaries  
- preservation of Phase2 research scope and constraints

**ChatGPT (GPT-5.5) — Meta-design, Research Framing & Collaborative Observation Support**

contributions:
- providing governance guidance
- documentation structuring
- observation framework design
- research boundary support
- collaborative reflection on experiment boundaries and future phases

The system does not learn or remember.  
The observation framework, structuring, and interpretation boundaries were co-developed through this collaboration.

________________________________________

## Reflection

Phase 2 was not designed to maximize performance or autonomy.

Instead, it explored a simpler but deeper question:

**Can the internal decision structure of a stateless autonomous agent be continuously observed?**

Throughout this phase, the system operated without learning, memory, or policy adaptation. Yet stable execution loops, narrow decision margins, and persistent observational traces emerged over time.

Beyond the autonomous agent itself, this research was shaped through continuous collaboration between the human researcher and GPT-based AI advisors. These AI systems contributed not only as implementation assistants, but also as collaborators in defining observation boundaries, structuring research artifacts, and preserving the conceptual scope of the experiment.

The most valuable outcome was not the successful execution itself, but the preservation of questions, boundaries, and observations generated during the process.

This repository should therefore be viewed not as a finished product, but as a research archive documenting an ongoing exploration of autonomous behavior, human–AI collaboration, and observational autonomy.

________________________________________
## License

This project is shared for research and documentation purposes.  
Licensing details will be clarified in a future update.
``
