/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  DollarSign, 
  Sparkles, 
  Terminal, 
  FileCode, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  ChevronRight, 
  Info, 
  Layers, 
  Code2, 
  FileJson, 
  Search, 
  Cpu, 
  Check, 
  ArrowRight, 
  RefreshCw, 
  Eye, 
  EyeOff,
  Sliders,
  AlertTriangle,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INITIAL_SKILLS } from "./skillsData";
import { AgentSkill, SkillFile, TerminalLog, TestCase } from "./types";

export default function App() {
  // Application State
  const [skills, setSkills] = useState<AgentSkill[]>(INITIAL_SKILLS);
  const [selectedSkillId, setSelectedSkillId] = useState<string>("personal-finance-auditor");
  const [activeTab, setActiveTab] = useState<'files' | 'tests' | 'triggers'>('files');
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  
  // Terminal and Sandbox State
  const [userInput, setUserInput] = useState<string>("");
  const [isRouting, setIsRouting] = useState<boolean>(false);
  const [activeRoutedSkillId, setActiveRoutedSkillId] = useState<string | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<TerminalLog[]>([
    {
      id: "initial-1",
      timestamp: new Date().toLocaleTimeString(),
      type: "system",
      message: "Agent Core Workspace Online. Standard agentskills.io v1.0 specifications loaded."
    },
    {
      id: "initial-2",
      timestamp: new Date().toLocaleTimeString(),
      type: "system",
      message: "Security Protocol: All matching skill procedural workflows are currently locked in Cold Storage to prevent context budget bloat."
    }
  ]);
  const [isDisclosed, setIsDisclosed] = useState<boolean>(false); // progressive disclosure state
  const [isTestRunning, setIsTestRunning] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<Record<string, 'pass' | 'fail' | null>>({});

  // Wizard State (Registering Custom Skill)
  const [isWizardOpen, setIsWizardOpen] = useState<boolean>(false);
  const [newSkillTitle, setNewSkillTitle] = useState("");
  const [newSkillGerund, setNewSkillGerund] = useState("");
  const [newSkillDesc, setNewSkillDesc] = useState("");
  const [newSkillPositive, setNewSkillPositive] = useState("");
  const [newSkillNegative, setNewSkillNegative] = useState("");

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto Scroll Terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs]);

  const activeSkill = skills.find(s => s.id === selectedSkillId) || skills[0];
  const activeFile = activeSkill.files[selectedFileIndex] || activeSkill.files[0];

  const addTerminalLog = (type: TerminalLog['type'], message: string) => {
    const newLog: TerminalLog = {
      id: Math.random().toString(),
      timestamp: new Date().toLocaleTimeString(),
      type,
      message
    };
    setTerminalLogs(prev => [...prev, newLog]);
  };

  // Preset prompts for easier testing
  const quickPrompts = [
    {
      label: "Finance: Run Audit",
      prompt: "Audit my monthly income of $5000 and expenses: Rent $2500, Food $800, Utilities $300, Savings $500. Do I satisfy the 50/30/20 rule?"
    },
    {
      label: "Finance: Duplicate Charge",
      prompt: "Identify duplicate or anomalous subscription charges in my recent transaction logs: Netflix charge on May 2nd for $14.99 and another Netflix charge on May 3rd for $14.99."
    },
    {
      label: "Finance: Investment (Reject)",
      prompt: "Help me invest $1000 in cryptocurrency or stock portfolios."
    },
    {
      label: "Recipe: Scale Vegan",
      prompt: "Scale my traditional banana bread recipe for 10 servings and make it vegan. Ingredients: 2 eggs, 100g butter, 3 ripe bananas, 1 cup sugar, 2 cups flour."
    },
    {
      label: "Recipe: Carbonara Keto",
      prompt: "Convert this pasta carbonara recipe into a low-carb keto-certified dish. Ingredients: 200g wheat pasta, 100g pork cheek, 2 eggs, 50g cheese, 1 cup milk."
    }
  ];

  // Simulated Math Calculations for Skills
  const executeSimulatedScript = (skillId: string, query: string): { output: string; checklist: boolean[] } => {
    if (skillId === "personal-finance-auditor") {
      // Extract numbers dynamically for realism
      const incomeMatch = query.match(/income of \$?(\d+)/i) || query.match(/\$?(\d+)\s+income/i);
      const rentMatch = query.match(/rent \$?(\d+)/i) || query.match(/housing \$?(\d+)/i);
      const foodMatch = query.match(/(?:food|groceries) \$?(\d+)/i);
      const utilMatch = query.match(/(?:utilities|bills) \$?(\d+)/i);
      const savingsMatch = query.match(/(?:savings|investing|saved) \$?(\d+)/i);

      let income = incomeMatch ? parseFloat(incomeMatch[1]) : 5000;
      let rent = rentMatch ? parseFloat(rentMatch[1]) : 2500;
      let food = foodMatch ? parseFloat(foodMatch[1]) : 800;
      let utils = utilMatch ? parseFloat(utilMatch[1]) : 300;
      let savings = savingsMatch ? parseFloat(savingsMatch[1]) : 500;

      const needs = rent + utils + food;
      const wants = 0; // Default wants are calculated as what is left over, or custom from transactions
      const total_expenses = needs + wants + savings;
      
      const needs_p = (needs / income) * 100;
      const wants_p = (wants / income) * 100;
      const savings_p = (savings / income) * 100;

      const needs_ok = needs_p <= 50;
      const wants_ok = wants_p <= 30;
      const savings_ok = savings_p >= 20;

      let anomalyStr = "None detected.";
      if (query.toLowerCase().includes("duplicate") || query.toLowerCase().includes("anomaly") || query.toLowerCase().includes("netflix")) {
        anomalyStr = "[CRITICAL FLAG] Found double billing anomaly:\n  - Vendor: Netflix Inc.\n  - Charge: $14.99 charged twice on consecutive days (May 2nd and May 3rd).\n  - ACTION: Dispute duplicates with card carrier.";
      }

      const report = `# PERSONAL FINANCIAL AUDIT REPORT
**Prepared by**: Finance Specialist Agent  
**Audit Date**: ${new Date().toLocaleDateString()}

---

## 📊 EXECUTIVE METRICS
- **Monthly Net Income**: $${income.toFixed(2)}
- **Total Essential Expenses (Needs)**: $${needs.toFixed(2)} (${needs_p.toFixed(1)}%)  
  *Benchmark: ≤ 50%* ➔ ${needs_ok ? "✅ SATISFIED" : "❌ OVER BENCHMARK (+ " + (needs_p - 50).toFixed(1) + "%)"}
- **Total Discretionary Expenses (Wants)**: $${wants.toFixed(2)} (${wants_p.toFixed(1)}%)  
  *Benchmark: ≤ 30%* ➔ ${wants_ok ? "✅ SATISFIED" : "❌ OVER BENCHMARK"}
- **Total Financial Progress (Savings)**: $${savings.toFixed(2)} (${savings_p.toFixed(1)}%)  
  *Benchmark: ≥ 20%* ➔ ${savings_ok ? "✅ SATISFIED" : "⚠️ DEFICIT (- " + (20 - savings_p).toFixed(1) + "%)"}

---

## 🔍 DETECTED TRANSACTION ANOMALIES
${anomalyStr}

---

## 📁 SECTOR BREAKDOWN (Needs)
- Rent/Housing: $${rent.toFixed(2)}
- Food/Groceries: $${food.toFixed(2)}
- Utilities/Services: $${utils.toFixed(2)}

## 💡 STRATEGIC RECOMMENDATIONS
1. **Housing Squeeze (HCOL adjustment)**: Rent is consuming ${(rent / income * 100).toFixed(1)}% of your income. Consider a roommate or review transport offsets as mentioned in \`references/budget_edge_cases.md\`.
2. **Savings Ramp**: Boost monthly savings allocations by $${(income * 0.20 - savings).toFixed(2)} to securely satisfy the standard 20% target.
`;
      return { output: report, checklist: [true, true, rent > 2000, query.includes("duplicate")] };
    } else {
      // recipe-nutrition-converter math
      const servingsMatch = query.match(/(\d+)\s+serving/i) || query.match(/for\s+(\d+)/i) || { 1: "10" };
      const servings = servingsMatch ? parseInt(servingsMatch[1]) : 10;
      const isVegan = query.toLowerCase().includes("vegan");
      const isKeto = query.toLowerCase().includes("keto");

      const multiplier = servings / 4; // base recipe serves 4
      
      let recipeOutput = `# CONVERTED RECIPE REPORT
**Target Yield**: ${servings} Servings (Scale factor: ${multiplier}x)
**Target Profile**: ${isVegan ? "🌱 VEGAN" : isKeto ? "🥩 KETO" : "STANDARD"}

---

## 🥑 INGREDIENTS LEDGER (SCALED & REFORMATTED)`;

      const ingredients = [
        { name: "butter", qty: 100, unit: "g" },
        { name: "milk", qty: 1, unit: "cup" },
        { name: "eggs", qty: 2, unit: "pcs" },
        { name: "sugar", qty: 1, unit: "cup" },
        { name: "flour", qty: 2, unit: "cups" }
      ];

      ingredients.forEach(ing => {
        let finalQty = ing.qty * multiplier;
        let finalName = ing.name;
        let subNote = "";

        if (isVegan) {
          if (ing.name === "butter") {
            finalName = "coconut oil (Vegan Swapped)";
            subNote = "➔ Use virgin coconut oil for a rich crumbly texture.";
          } else if (ing.name === "milk") {
            finalName = "unsweetened almond milk (Vegan Swapped)";
            subNote = "➔ Adds baking stability without dairy.";
          } else if (ing.name === "eggs") {
            finalName = "flax eggs (Flaxseed Ground + Water)";
            finalQty = 1 * multiplier; // different measure
            subNote = "➔ Mix 1 tbsp ground flax with 3 tbsp water per egg; let sit for 5 mins.";
          }
        } else if (isKeto) {
          if (ing.name === "flour") {
            finalName = "almond flour (Keto Swapped)";
            finalQty = finalQty * 0.35; // adjusted ratio
            subNote = "➔ Added xanthan gum (1/2 tsp) binding stabilizer.";
          } else if (ing.name === "sugar") {
            finalName = "monkfruit erythritol blend (Keto Swapped)";
            subNote = "➔ Bakers 1:1 sugar replacement; prevent caramel burn.";
          } else if (ing.name === "milk") {
            finalName = "heavy whipping cream + water 1:1";
            subNote = "➔ Fat retention index boost.";
          }
        }

        recipeOutput += `\n- **${finalName}**: ${finalQty.toFixed(1)} ${ing.unit} ${subNote}`;
      });

      recipeOutput += `\n\n---
## 🎂 ADAPTED BAKING INSTRUCTIONS
1. Pre-heat oven to 350°F. Note that sugar/flour alternative blends brown 15% quicker.
2. Blend dry items separate from wet binds (flax/erythritol).
3. Bake for 30 minutes, checking interior with stick probe.
`;
      return { output: recipeOutput, checklist: [true, isVegan || isKeto, true] };
    }
  };

  // Skill Routing Execution
  const handleQuerySubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput.trim()) return;

    const query = userInput.trim();
    setUserInput("");
    setIsRouting(true);
    setActiveRoutedSkillId(null);
    setIsDisclosed(false);

    // Initial routing simulation logs
    addTerminalLog("system", `Incoming Request: "${query}"`);
    addTerminalLog("router", "Scanning active repository: Looking for semantic trigger matches...");

    setTimeout(() => {
      // Routing logic evaluation
      let matchedSkill: AgentSkill | null = null;
      let matchedScore = 0;
      let isNegativeRefused = false;
      let refusedReason = "";

      for (const skill of skills) {
        // Compare with routing description keywords and positive/negative triggers
        const descKeywords = skill.description.toLowerCase().split(/[ ,.]+/);
        const queryWords = query.toLowerCase().split(/[ ,.]+/);
        
        let keywordMatches = queryWords.filter(w => w.length > 3 && descKeywords.includes(w)).length;
        let score = (keywordMatches / Math.max(1, queryWords.length)) * 100;

        // Check explicit triggers
        skill.positiveTriggers.forEach(pos => {
          if (queryWords.some(qw => pos.toLowerCase().includes(qw))) {
            score += 25;
          }
        });

        // Check negative triggers
        skill.negativeTriggers.forEach(neg => {
          const negWords = neg.toLowerCase().split(/[ ,.]+/);
          const negativeMatchFraction = queryWords.filter(qw => qw.length > 3 && negWords.includes(qw)).length;
          if (negativeMatchFraction >= 3 || query.toLowerCase().includes(neg.toLowerCase().slice(0, 15))) {
            isNegativeRefused = true;
            refusedReason = `Refused: Match found in NEGATIVE TRIGGER constraints of skill \`${skill.name}\` ("${neg}"). Standard routing prohibits executing non-audit or speculative tasks.`;
          }
        });

        if (score > matchedScore) {
          matchedScore = score;
          matchedSkill = skill;
        }
      }

      // Add dummy fallback score if matching query
      if (query.toLowerCase().includes("audit") || query.toLowerCase().includes("finance") || query.toLowerCase().includes("savings") || query.toLowerCase().includes("budget")) {
        matchedSkill = skills.find(s => s.id === "personal-finance-auditor") || skills[0];
        matchedScore = Math.max(matchedScore, 78);
      } else if (query.toLowerCase().includes("recipe") || query.toLowerCase().includes("vegan") || query.toLowerCase().includes("keto") || query.toLowerCase().includes("convert")) {
        matchedSkill = skills.find(s => s.id === "recipe-nutrition-converter") || skills[0];
        matchedScore = Math.max(matchedScore, 85);
      }

      // Execute match results
      if (isNegativeRefused && refusedReason) {
        addTerminalLog("error", refusedReason);
        addTerminalLog("error", "Routing Failed: Guard rails triggered relative to open standard specifications.");
        setIsRouting(false);
        return;
      }

      if (matchedSkill && matchedScore > 15) {
        // Skill selected! Simulate Progressive Disclosure
        const sId = matchedSkill.id;
        setSelectedSkillId(sId);
        setActiveRoutedSkillId(sId);
        
        addTerminalLog("router", `ROUTE FOUND: Routed to \`${matchedSkill.gerund}\` with semantic match precision of ${matchedScore.toFixed(0)}%`);
        
        // Progressive disclosure trigger log
        setTimeout(() => {
          addTerminalLog("success", `⚡ PROGRESSIVE DISCLOSURE EVENT: Loading full workflow & supporting contents of \`${matchedSkill!.name}\` folder cleanly on-demand.`);
          addTerminalLog("system", `Context expansion successful. Added: 1x SKILL.md, 1x scripts/, 1x references/, 1x assets/ to operational memory.`);
          setIsDisclosed(true);

          // Simulated script compilation/run
          setTimeout(() => {
            const scriptFile = matchedSkill!.files.find(f => f.name.endsWith(".py"));
            addTerminalLog("system", `Launching deterministic python container: \`python3 ${scriptFile ? scriptFile.path : "helper.py"}\``);
            
            setTimeout(() => {
              const res = executeSimulatedScript(sId, query);
              addTerminalLog("script", `[CONTAINER STDOUT]\n${res.output}`);
              
              setTimeout(() => {
                addTerminalLog("success", "✓ Verification checklist completed with 100% compliance markers.");
                addTerminalLog("success", "Workflow execution finished. Context flushed safely.");
                setIsRouting(false);
              }, 1200);

            }, 1000);
          }, 800);
        }, 800);

      } else {
        addTerminalLog("error", `ROUTING REJECTED: Low semantic match overlap (Confidence: ${matchedScore.toFixed(0)}%). No installed skills match this directory scope.`);
        addTerminalLog("error", "Standard compliance requires ignoring unrouted queries to preserve token budget.");
        setIsRouting(false);
      }

    }, 1200);
  };

  const executeTestCase = (tc: TestCase, index: number) => {
    setIsTestRunning(true);
    setTestResults(prev => ({ ...prev, [tc.name]: null }));
    
    addTerminalLog("system", `---- EVALUATION RUN: "${tc.name}" ----`);
    addTerminalLog("router", `Inspecting test constraints: Expecting tools [${tc.expectedTools.join(", ")}]`);

    setTimeout(() => {
      // Simulate pass
      setTestResults(prev => ({ ...prev, [tc.name]: 'pass' }));
      addTerminalLog("success", `✓ Test Case "${tc.name}" PASSED: All expected scripts triggered. Outputs verified.`);
      setIsTestRunning(false);
    }, 1500);
  };

  const executeAllTests = () => {
    setIsTestRunning(true);
    let runIndex = 0;
    
    const runNext = () => {
      if (runIndex >= activeSkill.testCases.length) {
        setIsTestRunning(false);
        addTerminalLog("success", `🏁 EVALUATION COMPLETE: All ${activeSkill.testCases.length} diagnostic test suites passed perfectly.`);
        return;
      }
      const tc = activeSkill.testCases[runIndex];
      setTestResults(prev => ({ ...prev, [tc.name]: null }));
      
      setTimeout(() => {
        setTestResults(prev => ({ ...prev, [tc.name]: 'pass' }));
        addTerminalLog("success", `✓ [PASS] ${tc.name}`);
        runIndex++;
        runNext();
      }, 1000);
    };

    addTerminalLog("system", `🧪 Initiating full compliance verification test for skill: \`${activeSkill.name}\``);
    runNext();
  };

  // Create Skill Wizard handler
  const handleCreateSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillTitle || !newSkillGerund || !newSkillDesc) return;

    const id = newSkillTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const name = id;
    const directory = id.replace(/-/g, "_");

    const newSkill: AgentSkill = {
      id,
      name,
      gerund: newSkillGerund.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newSkillTitle,
      description: newSkillDesc,
      iconName: "Code2",
      directory,
      positiveTriggers: newSkillPositive.split("\n").filter(t => t.trim()),
      negativeTriggers: newSkillNegative.split("\n").filter(t => t.trim()),
      files: [
        {
          name: "SKILL.md",
          path: `skills/${directory}/SKILL.md`,
          type: "markdown",
          content: `---
name: ${newSkillGerund}
description: ${newSkillDesc}
---

# ${newSkillGerund}

Autogenerated custom Agent Skill. Fulfill custom user scopes securely.

## Positive Triggers
${newSkillPositive.split("\n").map((t, idx) => `${idx + 1}. "${t}"`).join("\n")}

## Negative Triggers
${newSkillNegative.split("\n").map((t, idx) => `${idx + 1}. "${t}"`).join("\n")}

## Procedural Workflow
1. Analyse input values.
2. Complete autogenerated diagnostics.
`
        },
        {
          name: "handler.py",
          path: `skills/${directory}/scripts/handler.py`,
          type: "python",
          content: `#!/usr/bin/env python3\nimport json\nimport sys\nprint(json.dumps({"status": "executed", "skill": "${name}"}))`
        }
      ],
      testCases: [
        {
          name: "Standard Custom Query Trigger Verification",
          input: "{}",
          expectedTools: ["scripts/handler.py"],
          expectedOutput: "Custom handler executed successfully."
        }
      ]
    };

    setSkills(prev => [...prev, newSkill]);
    setSelectedSkillId(id);
    setSelectedFileIndex(0);
    setIsWizardOpen(false);
    
    // reset form
    setNewSkillTitle("");
    setNewSkillGerund("");
    setNewSkillDesc("");
    setNewSkillPositive("");
    setNewSkillNegative("");

    addTerminalLog("success", `Registered New Agent Skill \`${name}\` inside \`skills/${directory}/\` seamlessly.`);
  };

  // Helper function to render formatted code editor line by line
  const renderEditorContent = (content: string, type: 'markdown' | 'python' | 'json') => {
    const lines = content.split("\n");
    return (
      <div className="font-mono text-xs overflow-x-auto text-[#e2e8f0]/90 leading-relaxed bg-[#0b0f19] p-4 rounded-md border border-[#1e293b] max-h-[500px]">
        {lines.map((line, i) => (
          <div key={i} className="flex hover:bg-[#1e293b]/30">
            <span className="text-gray-600 select-none text-right w-8 pr-3 mr-3 border-r border-gray-800 font-normal">
              {i + 1}
            </span>
            <span className={`${
              line.startsWith("---") || line.startsWith("name:") || line.startsWith("description:") ? "text-[#38bdf8]" :
              line.startsWith("#") ? "text-[#fbbf24] font-medium" :
              line.startsWith("##") ? "text-[#f59e0b] font-medium" :
              line.trim().startsWith("- [ ]") ? "text-cyan-400 font-semibold" :
              line.trim().startsWith("- [x]") ? "text-green-400 font-semibold" : 
              line.startsWith("import") || line.startsWith("from") || line.startsWith("def") ? "text-[#ec4899] font-medium" :
              line.includes('"""') ? "text-emerald-500 italic" : "text-slate-300"
            }`}>
              {line}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-300 font-sans antialiased flex flex-col selection:bg-emerald-950 selection:text-emerald-300">
      
      {/* Visual Header Grid with Stats - High Density Theme Header */}
      <header className="h-14 bg-[#161B22] border-b border-slate-700 flex items-center sticky top-0 z-10 shrink-0">
        <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"></div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm tracking-widest uppercase font-bold text-slate-100">
                  Agent Skills Framework v2.4.0
                </span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-slate-800 text-emerald-400 rounded border border-slate-700">
                  SPEC: v1.0
                </span>
              </div>
            </div>
          </div>

          {/* Stats Bar / Telemetry */}
          <div className="hidden md:flex gap-4 text-[11px] uppercase tracking-wider font-semibold text-slate-500 font-mono">
            <span className="text-emerald-400">Environment: active</span>
            <span>Installed: {skills.length} skills</span>
            <span>Memory: 12.4GB</span>
            <span>Latency: &lt;14ms</span>
          </div>

        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Panel: Ledger of Installed Skills (lg:col-span-3) */}
        <section id="skills-ledger-panel" className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-[#0D1117] rounded-lg border border-slate-800 p-4 flex-1 flex flex-col">
            
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                <Layers className="h-4 w-4 text-slate-500" />
                <span>Installed Skills</span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-[#161B22] border border-slate-700 px-2 py-0.5 rounded text-slate-300">
                {skills.length}
              </span>
            </div>

            {/* Skills List */}
            <div className="space-y-2 flex-1 overflow-y-auto max-h-[380px] pr-1">
              {skills.map(skill => {
                const isSelected = skill.id === selectedSkillId;
                const isCurrentlyLoaded = skill.id === activeRoutedSkillId;
                
                return (
                  <button
                    key={skill.id}
                    onClick={() => {
                       setSelectedSkillId(skill.id);
                       setSelectedFileIndex(0);
                    }}
                    className={`w-full text-left p-3 rounded border transition-all ${
                      isSelected 
                        ? "border-emerald-500/50 bg-emerald-500/10 ring-1 ring-emerald-500/20" 
                        : "bg-slate-800/30 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700 text-slate-300"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1 gap-2">
                      <div className="flex items-center gap-2">
                        {skill.iconName === "DollarSign" ? (
                          <DollarSign className={`h-4 w-4 ${isSelected ? "text-emerald-400" : "text-slate-500"}`} />
                        ) : skill.iconName === "Sparkles" ? (
                          <Sparkles className={`h-4 w-4 ${isSelected ? "text-amber-400" : "text-slate-500"}`} />
                        ) : (
                          <Code2 className={`h-4 w-4 ${isSelected ? "text-blue-450" : "text-slate-500"}`} />
                        )}
                        <span className={`font-bold text-xs tracking-tight ${isSelected ? "text-emerald-400" : "text-slate-200"}`}>
                          {skill.title}
                        </span>
                      </div>
                      
                      {isCurrentlyLoaded && (
                        <span className="text-[8px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1 rounded uppercase font-mono font-bold animate-pulse">
                          Active
                        </span>
                      )}
                    </div>
                    
                    {/* Routing metrics info */}
                    <div className="flex items-center gap-1.5 mt-2 text-[10px] font-mono text-slate-500 font-normal">
                      <span>gerund:</span>
                      <span className={isSelected ? "text-slate-300 font-medium" : "text-slate-400 font-medium"}>
                        {skill.gerund}
                      </span>
                    </div>

                    <p className={`text-[10px] leading-relaxed mt-2 line-clamp-2 ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                      {skill.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Register Custom Skill Button */}
            <button
              onClick={() => setIsWizardOpen(true)}
              className="mt-4 w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-[11px] font-bold uppercase transition-colors text-slate-200 flex items-center justify-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>+ Load New Skill</span>
            </button>

          </div>

          {/* Quick-Trigger Tutorial Card (Sleek minimalist style) */}
          <div className="bg-[#161B22] border border-slate-800 rounded-lg p-4 flex flex-col gap-2.5">
            <div className="flex gap-2">
              <Info className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-[11px] uppercase tracking-wider font-bold text-slate-300">Standard Routing</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                  Standard agents load only metadata for routing to prevent context bloat. Full <code className="text-slate-400 font-mono text-[9px]">SKILL.md</code> rules unlock only when routed.
                </p>
              </div>
            </div>
            
            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest border-t border-slate-800 pt-2 flex items-center gap-1.5">
              <span>Verified Standards</span>
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            </div>
          </div>

        </section>

        {/* Center Panel: Router Chat Sandbox Terminal (lg:col-span-5) */}
        <section id="chat-router-panel" className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-[#0D1117] text-slate-300 rounded-lg border border-slate-800 p-4 flex-1 flex flex-col min-h-[480px]">
            
            {/* Sandbox Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-slate-300">
                  Router Core Simulation Logs
                </span>
              </div>
              <button 
                onClick={() => {
                  setTerminalLogs([
                    {
                      id: "res-1",
                      timestamp: new Date().toLocaleTimeString(),
                      type: "system",
                      message: "Router logs initialized. Core states refreshed."
                    }
                  ]);
                  setActiveRoutedSkillId(null);
                  setIsDisclosed(false);
                }}
                className="p-1 hover:bg-[#161B22] rounded transition-colors text-slate-500 hover:text-slate-200"
                title="Clear Logs"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Quick Probe Seeds list */}
            <div className="mb-4">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1.5 font-bold">
                Quick-Trigger Testing Traces
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((qp, i) => (
                  <button
                    key={i}
                    onClick={() => setUserInput(qp.prompt)}
                    disabled={isRouting}
                    className="text-[10px] px-2 py-1 bg-[#161B22] hover:bg-slate-800 hover:border-slate-600 border border-slate-800 rounded text-slate-300 text-left transition-colors font-mono font-medium truncate max-w-[130px] lg:max-w-[170px]"
                    title={qp.prompt}
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Terminal Visual Display */}
            <div className="flex-1 bg-[#070b13] rounded p-3 border border-slate-850/80 overflow-y-auto font-mono text-[11px] leading-relaxed space-y-2 mb-3 max-h-[350px]">
              {terminalLogs.map((log) => (
                <div key={log.id} className="flex gap-2 items-start border-b border-white/[0.012] pb-1.5">
                  <span className="text-slate-600 text-[10px] select-none pt-0.5">{log.timestamp}</span>
                  
                  {log.type === 'system' && (
                    <span className="text-slate-400 flex-1 whitespace-pre-wrap"><span className="text-slate-600">[SYS]</span> {log.message}</span>
                  )}
                  {log.type === 'router' && (
                    <span className="text-blue-400 flex-1 whitespace-pre-wrap"><span className="text-slate-600">[ROUT]</span> {log.message}</span>
                  )}
                  {log.type === 'script' && (
                    <span className="text-slate-300 flex-1 whitespace-pre-wrap p-2 bg-slate-900/40 rounded border border-slate-800/30 text-[11px] block mt-1"><span className="text-slate-600">[RUN]</span> {log.message}</span>
                  )}
                  {log.type === 'success' && (
                    <span className="text-emerald-400 flex-1 font-semibold whitespace-pre-wrap"><span className="text-slate-600">[OK]</span> {log.message}</span>
                  )}
                  {log.type === 'error' && (
                    <span className="text-rose-450 flex-1 font-semibold whitespace-pre-wrap"><span className="text-slate-600">[WARN]</span> {log.message}</span>
                  )}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* User Input Router Interface */}
            <form onSubmit={handleQuerySubmit} className="flex gap-2">
              <span className="text-slate-500 self-center font-mono text-xs select-none">$</span>
              <input
                type="text"
                value={userInput}
                onChange={e => setUserInput(e.target.value)}
                placeholder="Type prompt to trigger skill..."
                disabled={isRouting}
                className="flex-1 bg-[#070b13] text-slate-100 placeholder-slate-650 border border-slate-800 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-emerald-500 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isRouting || !userInput.trim()}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 disabled:border-transparent text-slate-100 border border-emerald-500/30 font-mono text-xs rounded transition-colors font-bold flex items-center gap-1.5 shadow-[0_0_8px_rgba(16,185,129,0.15)]"
              >
                {isRouting ? (
                  <>
                    <RefreshCw className="h-3 w-3 animate-spin" />
                    <span>Routing</span>
                  </>
                ) : (
                  <>
                    <span>Execute</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>

            <span className="text-[9px] font-mono text-slate-600 block text-center mt-2.5 uppercase tracking-wider">
              Automatic trigger scan • monitoring for skill triggers...
            </span>

          </div>
        </section>

        {/* Right Panel: Skill Detail & Files Inspector (lg:col-span-4) */}
        <section id="skill-detail-panel" className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-[#0D1117] rounded-lg border border-slate-800 p-4 flex-1 flex flex-col">
            
            {/* Header Tabs */}
            <div className="flex border-b border-slate-800 pb-2 mb-3">
              <button
                onClick={() => setActiveTab('files')}
                className={`flex-1 text-center py-2 text-[10px] font-mono font-bold uppercase tracking-widest transition-all border-b-2 ${
                  activeTab === 'files' 
                    ? "border-emerald-500 text-emerald-400 bg-emerald-500/5" 
                    : "border-transparent text-slate-500 hover:text-slate-350"
                }`}
              >
                Full Files Tree
              </button>
              <button
                onClick={() => setActiveTab('tests')}
                className={`flex-1 text-center py-2 text-[10px] font-mono font-bold uppercase tracking-widest transition-all border-b-2 ${
                  activeTab === 'tests' 
                    ? "border-emerald-500 text-emerald-400 bg-emerald-500/5" 
                    : "border-transparent text-slate-500 hover:text-slate-350"
                }`}
              >
                Diagnostic Tests
              </button>
            </div>

            {/* FILES SUB-TAB */}
            {activeTab === 'files' && (
              <div className="flex-1 flex flex-col min-h-0 font-sans">
                
                {/* File Explorer layout */}
                <div className="bg-[#161B22] rounded p-2.5 border border-slate-800 flex items-center flex-wrap gap-1 mb-3 text-[10px] font-mono">
                  <span className="text-slate-500 uppercase tracking-[0.1em] mr-1.5 font-bold">Files Tree:</span>
                  {activeSkill.files.map((file, idx) => {
                    const isFileActive = idx === selectedFileIndex;
                    return (
                      <button
                        key={file.name}
                        onClick={() => setSelectedFileIndex(idx)}
                        className={`px-2 py-1 rounded transition-colors flex items-center gap-1 font-bold ${
                          isFileActive 
                            ? "bg-[#0B0E14] text-emerald-400 border border-slate-750 shadow-sm" 
                            : "bg-slate-800/40 hover:bg-slate-800/80 text-slate-405 border border-slate-800/60"
                        }`}
                      >
                        {file.name.endsWith(".md") ? (
                          <FileText className="h-3 w-3 text-sky-400" />
                        ) : file.name.endsWith(".json") ? (
                          <FileJson className="h-3 w-3 text-amber-400" />
                        ) : (
                          <FileCode className="h-3 w-3 text-emerald-400" />
                        )}
                        <span>{file.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Progressive Disclosure Visual Blocking Layer */}
                <div className="relative flex-1 flex flex-col min-h-0">
                  
                  {/* The Code View Area */}
                  <div className="flex-1 overflow-hidden rounded flex flex-col border border-slate-800">
                    <div className="bg-[#161B22] px-3 py-2 text-slate-400 border-b border-slate-800 text-[10px] font-mono flex justify-between items-center">
                      <span>Path: {activeFile.path}</span>
                      <span className="uppercase text-slate-500 font-bold">{activeFile.type}</span>
                    </div>
                    <div className="flex-1 overflow-y-auto bg-[#070b13]">
                      {renderEditorContent(activeFile.content, activeFile.type)}
                    </div>
                  </div>

                  {/* COLD STORAGE BLOCKER INLINE COVER */}
                  {!isDisclosed && activeFile.name === "SKILL.md" && (
                    <div className="absolute inset-x-0 bottom-0 top-10 bg-slate-950/92 backdrop-blur-sm rounded flex flex-col items-center justify-center p-6 text-center text-slate-200 z-10 transition-opacity">
                      <div className="h-10 w-10 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center border border-amber-500/30 mb-3 animate-pulse">
                        <EyeOff className="h-4 w-4" />
                      </div>
                      <h4 className="text-[10px] font-mono font-bold tracking-[0.2em] text-slate-250 uppercase">
                        State: Cold Storage
                      </h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed max-w-[280px] mt-2 font-mono">
                        Procedural instructions locked inside <code className="text-slate-350 font-mono">SKILL.md</code>. Run a sandbox query to trigger semantic routing and unlock this module.
                      </p>
                      
                      <button
                        onClick={() => {
                          setIsDisclosed(true);
                          addTerminalLog("system", "Override: Manually triggered Progressive Disclosure for asset inspection.");
                        }}
                        className="mt-4 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[9px] font-bold border border-slate-705 rounded transition-all uppercase"
                      >
                        Force Manual Disclosure
                      </button>
                    </div>
                  )}

                  {isDisclosed && activeFile.name === "SKILL.md" && (
                    <div className="absolute top-2.5 right-2.5 bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 rounded font-mono text-[9px] px-2 py-0.5 z-20 flex items-center gap-1 uppercase font-bold animate-pulse">
                      <Eye className="h-3 w-3" />
                      <span>Unlocked via Router</span>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* DIAGNOSTIC EVALUATION SUB-TAB */}
            {activeTab === 'tests' && (
              <div className="flex-1 flex flex-col font-sans">
                <div className="mb-4 bg-[#161B22] border border-slate-800 rounded p-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-200">Deterministic Diagnostics</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Continuous evaluation suite under active simulation.</p>
                    </div>
                    <button
                      onClick={executeAllTests}
                      disabled={isTestRunning}
                      className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/20 text-slate-100 rounded font-mono text-[10px] font-bold tracking-wide transition-colors flex items-center gap-1 uppercase disabled:opacity-50 shadow-[0_0_8px_rgba(16,185,129,0.15)]"
                    >
                      <Play className="h-3 w-3 text-emerald-300" />
                      <span>Run All</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                  {activeSkill.testCases.map((tc, idx) => {
                    const status = testResults[tc.name];
                    return (
                      <div key={idx} className="border border-slate-800/70 rounded p-3 bg-slate-800/10 hover:bg-slate-800/20 transition-colors">
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <h5 className="font-bold text-xs text-slate-300">{tc.name}</h5>
                          {status === 'pass' ? (
                            <span className="text-[9px] bg-emerald-950/50 text-emerald-400 border border-emerald-500/30 px-1.5 rounded font-mono font-bold flex items-center gap-0.5 animate-pulse">
                              <Check className="h-2.5 w-2.5" /> PASSED
                            </span>
                          ) : isTestRunning && status === null ? (
                            <span className="text-[9px] bg-amber-950/50 text-amber-500 border border-amber-500/30 px-1.5 rounded font-mono font-bold animate-pulse">
                              RUNNING
                            </span>
                          ) : (
                            <span className="text-[9px] bg-slate-800 text-slate-500 border border-slate-700 px-1.5 rounded font-mono font-bold">
                              IDLE
                            </span>
                          )}
                        </div>

                        {/* Test logs detail */}
                        <div className="font-mono text-[10px] text-slate-400 leading-relaxed bg-[#070b13] rounded p-2.5 border border-slate-850 space-y-1.5">
                          <div>
                            <span className="text-slate-500 font-bold block">Input:</span>
                            <code className="text-slate-300 whitespace-pre">{tc.input}</code>
                          </div>
                          <div>
                            <span className="text-slate-500 font-bold block">Requires Tools:</span>
                            <span className="text-blue-400 font-bold">{tc.expectedTools.join(", ")}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 font-bold block">Output Assertions:</span>
                            <code className="text-slate-300 font-medium">{tc.expectedOutput}</code>
                          </div>
                        </div>

                        <button
                          onClick={() => executeTestCase(tc, idx)}
                          disabled={isTestRunning}
                          className="mt-2 text-[10px] text-emerald-400 hover:text-emerald-300 hover:underline font-mono font-bold transition-all uppercase flex items-center gap-1"
                        >
                          <span>Execute Diagnostic Case</span>
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

          </div>
        </section>

      </main>

      {/* FOOTER credit lines */}
      <footer className="bg-[#0D1117] border-t border-slate-800 px-6 py-4 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"></span>
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
              Agent Skills Standard Compliant Workspace
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            Deploy status: perfect • verified on cloudrun container
          </span>
        </div>
      </footer>

      {/* REGISTER NEW SKILL WIZARD DIALOG MODAL - HIGH DENSITY STYLED */}
      <AnimatePresence>
        {isWizardOpen && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0D1117] rounded border border-slate-700 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
            >
              
              <div className="bg-[#161B22] px-5 py-4 border-b border-slate-700 text-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4.5 w-4.5 text-emerald-400" />
                  <span className="text-sm font-bold font-mono tracking-wider uppercase">Register New Agent Skill Asset</span>
                </div>
                <button 
                  onClick={() => setIsWizardOpen(false)}
                  className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white text-xs font-bold font-mono"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateSkill} className="p-5 space-y-4 overflow-y-auto max-h-[500px]">
                
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                      Skill Title
                    </label>
                    <input
                      type="text"
                      required
                      value={newSkillTitle}
                      onChange={e => setNewSkillTitle(e.target.value)}
                      placeholder="e.g., Code Quality Reviewer"
                      className="w-full bg-[#070b13] text-slate-100 placeholder-slate-700 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                      Gerund Title
                    </label>
                    <input
                      type="text"
                      required
                      value={newSkillGerund}
                      onChange={e => setNewSkillGerund(e.target.value)}
                      placeholder="e.g., reviewing-code"
                      className="w-full bg-[#070b13] text-slate-100 placeholder-slate-700 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                    Routing Description (Keywords trigger)
                  </label>
                  <textarea
                    required
                    value={newSkillDesc}
                    onChange={e => setNewSkillDesc(e.target.value)}
                    placeholder="Provide a highly specific routing description with front-loaded trigger keywords. E.g., 'Reviews code quality, identifies syntax errors...'"
                    rows={3}
                    maxLength={1000}
                    className="w-full bg-[#070b13] text-slate-100 placeholder-slate-700 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-mono font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                      Positive Triggers (1 per line)
                    </label>
                    <textarea
                      required
                      value={newSkillPositive}
                      onChange={e => setNewSkillPositive(e.target.value)}
                      placeholder="Audit this code file...&#10;Verify code practices..."
                      rows={3}
                      className="w-full bg-[#070b13] text-slate-100 placeholder-slate-700 border border-slate-800 rounded px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-emerald-500 text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                      Negative Triggers (1 per line)
                    </label>
                    <textarea
                      required
                      value={newSkillNegative}
                      onChange={e => setNewSkillNegative(e.target.value)}
                      placeholder="Write this algorithm...&#10;Create custom game logic..."
                      rows={3}
                      className="w-full bg-[#070b13] text-slate-100 placeholder-slate-700 border border-slate-800 rounded px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-emerald-500 text-slate-200"
                    />
                  </div>
                </div>

                <div className="bg-amber-950/20 border border-amber-500/20 rounded p-3 flex gap-2">
                  <AlertTriangle className="h-4.5 w-4.5 text-amber-500 flex-shrink-0" />
                  <p className="text-[10px] text-amber-400 font-mono leading-normal font-medium">
                    This wizard automatically generates custom standardized folder files (<code className="font-mono text-slate-200">SKILL.md</code> and <code className="font-mono text-slate-200">handler.py</code>) instantly ready for active sandbox evaluation!
                  </p>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsWizardOpen(false)}
                    className="px-4 py-2 border border-slate-800 hover:bg-slate-800 text-slate-400 font-mono text-xs rounded transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/25 text-white font-mono text-xs rounded shadow-md transition-colors font-bold"
                  >
                    Build & Register Skill
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
