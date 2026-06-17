# <div align="center">🛠️ Agent Skills Routing Framework 🛠️</div>

<div align="center">
  <p><strong>A standardized developer workspace & semantic routing engine for agent productivity skills.</strong></p>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Workspace-v2.4.0-10b981?style=flat-square&labelColor=0D1117" alt="Workspace Version">
  <img src="https://img.shields.io/badge/Engine-Antigravity-3b82f6?style=flat-square&labelColor=0D1117" alt="Engine Specification">
  <img src="https://img.shields.io/badge/Spec-agentskills.io-a855f7?style=flat-square&labelColor=0D1117" alt="Specification Standard">
  <img src="https://img.shields.io/badge/Design-High--Density-f97316?style=flat-square&labelColor=0D1117" alt="Theme">
</p>

---

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#0D1117', 'edgeLabelBackground':'#161B22', 'tertiaryColor': '#161B22'}}}%%
graph LR
    subgraph INPUT_STAGE [User Interaction]
        Q[User Query<br/>'Audit my quarterly expenses']:::query
    end

    subgraph ROUTER_STAGE [Router Engine]
        R{Semantic Core<br/>Threshold Scan}:::router
        M[Metadata Log<br/>Cold Storage]:::cold
    end

    subgraph WORKSPACE_STAGE [Agent Workspace]
        S[Unlock SKILL.md<br/>Warm Storage]:::skill
        C[Execute scripts/parser.py<br/>Companion Assets]:::scripts
    end

    subgraph DIAGNOSTICS_STAGE [Validation]
        T{Diagnostic Tests<br/>Dynamic Assertions}:::tests
        P[Output Report<br/>Verification: Pass]:::pass
    end

    Q --> R
    R -- Trigger Score >= 0.85 --> S
    R -- Parse Metadata Only --> M
    S --> C
    C --> T
    T -- Pass --> P

    classDef query fill:#0F172A,stroke:#38BDF8,stroke-width:2px,color:#F8FAFC;
    classDef router fill:#0D1117,stroke:#3B82F6,stroke-width:2px,color:#38BDF8;
    classDef cold fill:#161B22,stroke:#64748B,stroke-dasharray: 4 4,color:#94A3B8;
    classDef skill fill:#161B22,stroke:#10B981,stroke-width:2px,color:#A7F3D0;
    classDef scripts fill:#0D1117,stroke:#10B981,stroke-width:1px,color:#E2E8F0;
    classDef tests fill:#0D1117,stroke:#F59E0B,stroke-width:2px,color:#FDE68A;
    classDef pass fill:#064E3B,stroke:#10B981,stroke-width:2px,color:#34D399;
```

---

## 📖 Project Concept

Standard Large Language Model (LLM) agents suffer from **"context budget rot" (token expansion bloat)**. Loading dozens of complex procedural instructions, schema validation files, and script templates simultaneously destroys attention focus, increases inference latency, and deteriorates routing precision.

The **Agent Skills Routing Framework v2.4.0** elegantly implements a **Progressive Disclosure Strategy**:
1. Skills are stored securely in **Cold Storage** (metadata is parsed for trigger-scanning, but detailed `SKILL.md` rules remain hidden).
2. Incoming user queries of a simulated live session are evaluated semantically under strict trigger frameworks.
3. Upon matching, only the associated **specific workflow instructions and support scripts** are hot-loaded into active memory context (Warm Storage).
4. Automated diagnostics run continuous verification suites to guarantee compliance with expected tool schemas.

---

## ✨ High-Density Workspace Features

- **⚡ Live Semantic Sandbox Router**: Type complex agentic queries (e.g. converting a keto carbonara recipe, detecting a duplicate subscription invoice) and watch real-time score matching evaluate on-screen.
- **📚 Rich Folder Tree Inspection**: Switch seamlessly between `SKILL.md` workflows, executable companion scripts (Python/Go/TypeScript/Node frameworks), and JSON parameters/schemas.
- **🔒 Cold Storage Simulation Lock**: Prevents downstream models from parsing unnecessary system files until the threshold trigger is crossed, with manual override force-discovering.
- **🧪 Continuous Diagnostics Evaluation Suite**: Execute deterministic test assertions in single or batch modes. Witness instant pass/fail validation.
- **🏗️ Dynamic Skill Synthesizer**: Create your own brand-new skills instantly via an interactive registration wizard, parsing template files on the fly.

---

## 🛠️ Codebase Architecture

```bash
├── package.json
├── src
│   ├── App.tsx          # High-Density visual Workspace Terminal & state machine
│   ├── skillsData.ts     # Standardized initial out-of-the-box skills (Personal Finance / Recipes)
│   ├── types.ts          # Strongly typed AgentSkill, SkillFile, and Test definitions
│   ├── main.tsx          # Vite React root
│   └── index.css         # Customized JetBrains Mono & theme-injection
├── skills
│   ├── personal_finance_auditor/
│   │   ├── SKILL.md                     # Markdown trigger guides and manual checkboxes
│   │   ├── scripts/auditor.py           # Companion calculation script
│   │   └── assets/transaction_schema.json
│   └── recipe_nutrition_converter/
│       ├── SKILL.md                     # Scaler instructions
│       └── scripts/recipe_converter.py  # Ratio transformation scripts
└── metadata.json          # Platform access rules
```

---

## 📋 Standardized Skill Skeleton

Every skill follows an strict open standard layout:

```markdown
---
name: name-of-the-skill-with-gerund
description: Structured semantic triggers. E.g., "Trigger when analyzing..."
---

# auditing-finances

## Positive Triggers
- Real prompt variations expected...

## Negative Triggers
- Prompt scopes to explicitly reject...

## Procedural Workflow
Step-by-step strict rules to feed into agent's prompt during active routing.

## Verification Checklist
- [ ] Checklist criteria to confirm mathematical or structural outputs
```

---

## 💻 Visual Workflow Walkthrough

```text
               +-------------------------------------------+
               |  User Prompt: "Verify my Netflix fees..."  |
               +-------------------------------------------+
                                     |
                                     v
                 [Semantic Trigger Routing Matcher: 0.98]
                                     |
                     +---------------+---------------+
                     |                               |
                     v                               v
             (Matched positive!)             (Matched negative?)
                     |                               |
                     v                               v
         [Unlock SKILL.md Workflow]         [Standard Route Only Log]
                     |
                     +-------------> [Run Python calc script]
                                                |
                                                v
                                    [Execute Unit Tests & Assert]
                                                |
                                                v
                                   [Emit Highly Structured Report]
```

---

## 🚀 Quick Local Development Setup

To boot this high-density terminal workspace on your local machine:

### Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 1. Install dependencies
```bash
npm install
```

### 2. Launch the Development Server
```bash
npm run dev
```
The server will boot instantly and bind to `http://localhost:3000`.

### 3. Build & Production Check
The production builds bundle TypeScript types seamlessly. Review standard output warnings:
```bash
npm run build
npm run start
```

---

<div align="center">
  <p><strong>Developed to support open standardized agent skill orchestration pipelines.</strong></p>
  <p><em>"Keep context lean, keep agents precise."</em></p>
</div>
