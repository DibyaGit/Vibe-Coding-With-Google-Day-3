# <div align="center">🛠️ Agent Skills Routing Framework 🛠️</div>

<div align="center">
  <p><strong>A standardized developer workspace & semantic routing engine for agent productivity skills.</strong></p>
</div>

<p align="center">
  <a href="https://github.com/google/ai-studio"><img src="https://img.shields.io/badge/Workspace-v2.4.0-emerald.svg?style=flat-square&labelColor=0D1117&color=10b981" alt="Workspace Version"></a>
  <a href="https://img.shields.io/badge/Antigravity-Engine-blue.svg?style=flat-square&labelColor=0D1117&color=3b82f6" alt="Engine Specification"></a>
  <a href="https://img.shields.io/badge/Spec-agentskills.io-purple.svg?style=flat-square&labelColor=0D1117&color=a855f7" alt="Specification standard"></a>
  <a href="https://img.shields.io/badge/Design-High--Density-orange.svg?style=flat-square&labelColor=0D1117&color=f97316" alt="Theme"></a>
</p>

---

<div align="center">
  <!-- Interactive-looking stunning SVG showing pipeline -->
  <svg width="800" height="260" viewBox="0 0 800 260" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Dark Background grid matching High Density theme -->
    <rect width="800" height="260" rx="8" fill="#0B0E14" stroke="#1F2937" stroke-width="2"/>
    <path d="M0 40 H800 M0 80 H800 M0 120 H800 M0 160 H800 M0 200 H800" stroke="#161B22" stroke-width="1"/>
    <path d="M100 0 V260 M200 0 V260 M300 0 V260 M400 0 V260 M500 0 V260 M600 0 V260 M700 0 V260" stroke="#161B22" stroke-width="1"/>

    <!-- Glowing Lines (Paths) connecting stages -->
    <path d="M140 130 H260" stroke="#3B82F6" stroke-width="3" stroke-dasharray="6 4"/>
    <path d="M360 130 H480" stroke="#10B981" stroke-width="3"/>
    <path d="M580 130 H700" stroke="#10B981" stroke-width="3" stroke-dasharray="6 4"/>
    
    <!-- Pulse glowing icons/paths -->
    <path d="M480 130 L465 120 M480 130 L465 140" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
    <path d="M700 130 L685 120 M700 130 L685 140" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>

    <!-- Node 1: Input query -->
    <rect x="40" y="95" width="100" height="70" rx="6" fill="#0D1117" stroke="#38BDF8" stroke-width="2"/>
    <text x="90" y="125" fill="#F8FAFC" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="bold" text-anchor="middle">Input Query</text>
    <text x="90" y="145" fill="#64748B" font-family="sans-serif" font-size="9" text-anchor="middle">"Audit finances..."</text>

    <!-- Node 2: Semantic Router -->
    <rect x="260" y="95" width="100" height="70" rx="6" fill="#0D1117" stroke="#3B82F6" stroke-width="2"/>
    <text x="310" y="125" fill="#3B82F6" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="bold" text-anchor="middle">Router Core</text>
    <text x="310" y="145" fill="#10B981" font-family="'JetBrains Mono', monospace" font-size="9" text-anchor="middle" font-weight="bold">> SCORE: 0.98</text>

    <!-- Node 3: Procedural SKILL.md -->
    <rect x="480" y="95" width="100" height="70" rx="6" fill="#161B22" stroke="#10B981" stroke-width="2"/>
    <!-- Little active light -->
    <circle cx="495" cy="110" r="4" fill="#10B981"/>
    <text x="530" y="125" fill="#10B981" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="bold" text-anchor="middle">SKILL.md</text>
    <text x="530" y="145" fill="#E2E8F0" font-family="sans-serif" font-size="9" text-anchor="middle">Unlocked Rules</text>

    <!-- Node 4: Sandbox & Tests -->
    <rect x="660" y="95" width="100" height="70" rx="6" fill="#0D1117" stroke="#10B981" stroke-width="2"/>
    <text x="710" y="125" fill="#E2E8F0" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="bold" text-anchor="middle">Verification</text>
    <text x="710" y="145" fill="#A7F3D0" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="bold" text-anchor="middle">PASS [100%]</text>

    <!-- Header metadata -->
    <text x="25" y="25" fill="#64748B" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="bold">PIPELINE SCHEMA: PROGRESSIVE DISCLOSURE ROUTING</text>
    <circle cx="760" cy="22" r="5" fill="#10B981" />
    <text x="748" y="25" fill="#10B981" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="bold" text-anchor="end">LIVE STREAMING ACTIVE</text>
  </svg>
</div>

---

## 📖 Project Concept

Standard Large Language Model (LLM) agents suffer from **"context budget rot" (token expansion bloat)**. Loading dozens of complex procedural instructions, schema validation files, and script templates simultaneously destroys attention focus, increases costs, and deteriorates routing precision.

The **Agent Skills Routing Framework v2.4.0** elegantly implements a **Progressive Disclosure Strategy**:
1. Skills are stored securely in **Cold Storage** (metadata is parsed, but detailed `SKILL.md` rules remain hidden).
2. Incoming user queries of a simulated live session are evaluated semantically under strict trigger frameworks.
3. Upon matching, only the associated **specific workflow instructions and support scripts** are hot-loaded into active memory context (Warm Storage).
4. Automated diagnostics run continuous verification suites to guarantee compliance with expected tool schemas.

---

## ✨ High-Density Workspace Features

- **⚡ Live Semantic Sandbox Router**: Type complex agentic queries (e.g. converting a keto carbonara recipe, detecting a duplicate subscription invoice) and watch real-time score matching evaluate on-screen.
- **📚 Rich Folder Tree Inspection**: Switch seamlessly between `SKILL.md` workflows, executable companion scripts (Python/Go/JavaScript/Python frameworks), and JSON parameters/schemas.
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
│   └── index.css         # Customized JetBrains Mono & theme theme-injection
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
