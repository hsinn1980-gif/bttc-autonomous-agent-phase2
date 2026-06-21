# System Architecture — Phase 2

---

## 1. Overview

Phase 2 consists of an autonomous agent system  
operating across two layers:

- off-chain execution (GCP VM)  
- on-chain recording (BTTC network)  

These components work together to maintain  
a continuous **select–execute–record loop**.

---

## 2. High-Level Architecture

The system can be represented as:

[ GCP VM / Node.js Agent ] ↓ (Experiment Selection & Execution) ↓ [ BTFS (CID Generation) ] ↓ [ BudgetVault ] ↓ [ ReceiptBook (On-chain Record) ]

---

## 3. Off-chain Layer

The off-chain layer is responsible for:

- experiment generation  
- scoring and selection  
- execution logic  
- log creation  

---

### Components

#### Node.js Agent
- main execution logic (`agent-loop.phase2.js`)  
- performs daily decision cycle  

---

#### Cron Scheduler
- triggers execution once per day  
- ensures continuous autonomous operation  

---

#### Local Logging

Two primary logs are generated:

- `SUMMARY_LOG` → execution results  
- `SHADOW_MEMORY_LOG` → decision structure  

---

## 4. On-chain Layer

The on-chain layer is responsible for:

- recording experiment execution  
- storing transaction-based evidence  

---

### Components

#### BudgetVault

- acts as execution gateway  
- enforces budget and permission constraints  

---

#### ReceiptBook

- records experiment outcomes  
- stores CID and metadata  

---

## 5. Data Flow

The system follows a deterministic pipeline:

1. Generate experiment candidates  
2. Compute scores  
3. Select best experiment  
4. Execute experiment  
5. Generate CID (BTFS, dummy in Phase 2)  
6. Send transaction via BudgetVault  
7. Record result in ReceiptBook  
8. Emit local logs  

---

## 6. Observation Layer

Phase 2 introduces an additional layer:

> the observation layer

This layer exists off-chain and includes:

- `summary_history.jsonl`  
- `shadow_memory.jsonl`  

---

### Role

- stores structured execution data  
- preserves decision context  
- enables post-hoc analysis  

---

## 7. System Characteristics

### Stateless

- no persistence of past decisions  
- no learning across runs  

---

### Autonomous

- executed without human intervention  
- governed by fixed policy  

---

### Constrained

- on-chain execution limited by BudgetVault  
- no direct unrestricted access to blockchain  

---

### Observable

- all decisions externally logged  
- decision structure fully reconstructable  

---

## 8. Boundaries

The system explicitly excludes:

- adaptive learning mechanisms  
- memory-based decision updates  
- dynamic policy modification  

---

## 9. Relationship to Phase 2 Goals

| Goal | Architectural Support |
|------|----------------------|
| autonomous execution | cron + agent loop |
| decision observability | shadow memory logs |
| stateless behavior | no persistent storage |

---

## 10. Summary

> Phase 2 architecture separates execution,  
> recording, and observation into distinct layers,  
> enabling a fully traceable autonomous system.