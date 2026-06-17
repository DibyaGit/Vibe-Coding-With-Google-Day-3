import { AgentSkill } from './types';

export const INITIAL_SKILLS: AgentSkill[] = [
  {
    id: 'personal-finance-auditor',
    name: 'personal-finance-auditor',
    gerund: 'auditing-finances',
    title: 'Personal Finance Auditor',
    description: 'Audits personal finances, analyzes transaction logs for anomalies, calculates budget ratios (like 50/30/20), checks savings rates, and flags overspending. Trigger when analyzing personal bank statements, financial transactions, monthly expenses, income reports, or checking compliance with savings goals and budget targets.',
    iconName: 'DollarSign',
    directory: 'personal_finance_auditor',
    positiveTriggers: [
      "Here are my credit card transactions from May. Can you check where I am overspending?",
      "Audit my monthly income of $5000 and expenses: Rent $2500, Food $800, Utilities $300, Savings $500. Do I satisfy the 50/30/20 rule?",
      "Identify duplicate or anomalous subscription charges in my recent transaction spreadsheet."
    ],
    negativeTriggers: [
      "Help me invest $1000 in cryptocurrency or stock portfolios.",
      "Create a professional PDF invoice template for my photography client.",
      "Calculate the mortgage amortization schedule for a $400,000 house loan."
    ],
    files: [
      {
        name: 'SKILL.md',
        path: 'skills/personal_finance_auditor/SKILL.md',
        type: 'markdown',
        content: `---
name: auditing-finances
description: Audits personal finances, analyzes transaction logs for anomalies, calculates budget ratios (like 50/30/20), checks savings rates, and flags overspending. Trigger when analyzing personal bank statements, financial transactions, monthly expenses, income reports, or checking compliance with savings goals and budget targets.
---

# auditing-finances

A specialist skill for auditing personal finances, calculating budget ratios, flagging billing anomalies, and creating constructive wealth reports.

## Positive Triggers
1. "Here are my credit card transactions from May. Can you check where I am overspending?"
2. "Audit my monthly income of $5000 and expenses: Rent $2500, Food $800, Utilities $300, Savings $500. Do I satisfy the 50/30/20 rule?"
3. "Identify duplicate or anomalous subscription charges in my recent transaction spreadsheet."

## Negative Triggers
1. "Help me invest $1000 in cryptocurrency or stock portfolios." (Rejected: This is investment advice, not historical auditing)
2. "Create a professional PDF invoice template for my photography client." (Rejected: This is invoicing/billing generation)
3. "Calculate the mortgage amortization schedule for a $400,000 house loan." (Rejected: This is loan math forecasting, not transaction auditing)

## Procedural Workflow

To perform a professional personal finance audit, follow these steps exactly:

### Step 1: Data Gathering & Validation
- Ensure you have income data and at least 1 expense or transaction entry.
- Validate that transactions conform to the schema defined in \`assets/transaction_schema.json\`.
- If raw transactions are provided in CSV or JSON, aggregate them using the metrics calculation script located in \`scripts/auditor.py\`.

### Step 2: Allocation Ratio Computation
Calculate the budget allocation using the three categories:
- **Needs (Essential)**: Rent/Mortgage, Utilities, Groceries, Insurance, Minimum Debt Payments.
- **Wants (Discretionary)**: Dining out, subscriptions, shopping, travel, entertainment.
- **Savings (Financial Progress)**: Investments, emergency savings, high-yield accounts, extra debt principal payments.

Compute the percentages:
- \`Needs % = (Needs / Total Income) * 100\`
- \`Wants % = (Wants / Total Income) * 100\`
- \`Savings % = (Savings / Total Income) * 100\`

### Step 3: Rule Benchmark Analysis
Compare computed percentages against the benchmark **50/30/20** rule:
- Needs should be \\le 50\\%. If exceeded, flag as a critical overhead bottleneck.
- Wants should be \\le 30\\%. If exceeded, identify the top three discretionary categories.
- Savings should be \\ge 20\\%. If deficient, calculate the dollar gap required to reach the target.

### Step 4: Billing Anomalies & Duplicate Audit
Scan raw transactions list for:
- Same-amount charges from the same vendor on the same day or within 48 hours.
- Active subscriptions that do not align with known subscription logs.
- Unexpected micro-charges (frequently associated with zombie trials).

### Step 5: Report Generation
Draft the final report using the layout defined in \`assets/audit_report_template.md\`. 
Include action-oriented recommendations for adjusting Wants to cover any Savings deficit.

## Verification Checklist
- [ ] Computed total income, Needs, Wants, and Savings correct to two decimal places.
- [ ] Compared ratios explicitly against the 50/30/20 budget framework.
- [ ] Indicated whether some expenses fall under special treatments (HCOL adjustments as documented in \`references/budget_edge_cases.md\`).
- [ ] Listed any identified double-billing anomalies or subscription warning flags.`
      },
      {
        name: 'auditor.py',
        path: 'skills/personal_finance_auditor/scripts/auditor.py',
        type: 'python',
        content: `#!/usr/bin/env python3
"""
Agent Skills Standard - Deterministic Finance Auditor
Calculates budget metrics and flags duplicate transaction anomalies.
"""

import json
import sys
from typing import Dict, List, Any

def audit_transactions(income: float, transactions: List[Dict[str, Any]]) -> Dict[str, Any]:
    needs_categories = {"rent", "mortgage", "utilities", "groceries", "insurance", "bills", "transportation"}
    wants_categories = {"dining", "shopping", "entertainment", "travel", "coffee", "subscriptions", "gym"}
    
    needs_total = 0.0
    wants_total = 0.0
    savings_total = 0.0
    
    category_breakdown = {}
    
    # Track potential double-billing anomalies
    seen_charges = {}  # key: (date, vendor, amount) -> list of tx ids
    duplicates = []
    
    for tx in transactions:
        tx_id = tx.get("id", "unknown")
        date = tx.get("date", "")
        vendor = tx.get("vendor", "").strip().lower()
        amount = float(tx.get("amount", 0.0))
        category = tx.get("category", "").strip().lower()
        
        # Breakdown sum
        category_breakdown[category] = category_breakdown.get(category, 0.0) + amount
        
        # Classification
        if category in needs_categories:
            needs_total += amount
        elif category in wants_categories:
            wants_total += amount
        else:
            # Uncategorized defaults to Wants unless explicitly designated as savings/investment
            if "saving" in category or "invest" in category:
                savings_total += amount
            else:
                wants_total += amount
                
        # Detect duplicates (same day, same vendor, same amount)
        charge_key = (date, vendor, amount)
        if charge_key in seen_charges:
            seen_charges[charge_key].append(tx_id)
            # Flag duplicate
            duplicates.append({
                "vendor": vendor.title(),
                "amount": amount,
                "date": date,
                "transaction_ids": seen_charges[charge_key].copy()
            })
        else:
            seen_charges[charge_key] = [tx_id]

    total_expenses = needs_total + wants_total
    # If savings is not explicitly registered in transaction logs, it is the remaining income
    calculated_savings = max(0.0, income - total_expenses) if savings_total == 0 else savings_total
    
    # Calculate percentage ratios
    needs_rate = (needs_total / income * 100) if income > 0 else 0
    wants_rate = (wants_total / income * 100) if income > 0 else 0
    savings_rate = (calculated_savings / income * 100) if income > 0 else 0

    return {
        "summary": {
            "monthly_income": round(income, 2),
            "total_needs": round(needs_total, 2),
            "total_wants": round(wants_total, 2),
            "total_savings": round(calculated_savings, 2),
            "total_expenses": round(total_expenses, 2),
        },
        "ratios": {
            "needs_percentage": round(needs_rate, 2),
            "wants_percentage": round(wants_rate, 2),
            "savings_percentage": round(savings_rate, 2),
        },
        "benchmarks": {
            "needs_status": "OK" if needs_rate <= 50 else f"OVER BUDGET (+{round(needs_rate - 50, 1)}%)",
            "wants_status": "OK" if wants_rate <= 30 else f"OVER BUDGET (+{round(wants_rate - 30, 1)}%)",
            "savings_status": "HEALTHY" if savings_rate >= 20 else f"DEFICIT (-{round(20 - savings_rate, 1)}%)",
        },
        "anomalies": duplicates,
        "category_breakdown": {cat: round(amt, 2) for cat, amt in category_breakdown.items()}
    }`
      },
      {
        name: 'budget_edge_cases.md',
        path: 'skills/personal_finance_auditor/references/budget_edge_cases.md',
        type: 'markdown',
        content: `# Financial Audit Reference Guidelines: Budgeting Edge Cases

Use these reference articles to handle complex or non-standard financial profiles. This background knowledge prevents rigid audits that fail to account for different life situations.

---

## Edge Case 1: High Cost of Living (HCOL) Adjustments
In hyper-expensive urban corridors (e.g., San Francisco, New York, London), housing alone frequently exceeds 40% to 50% of monthly net income.

### Directives:
- **Relax standard thresholds**: Adjust the benchmark 50/30/20 target to **60/20/20** (Needs / Wants / Savings) or **65/15/20**. 
- **Identify Offset Needs**: Verify if the user offset housing with transport savings (e.g., they commute via public transport or walk, meaning Transport is close to zero). If so, transport budget can be redistributed to housing.
- **Squeezing Discretionary Spend**: Flag that high rent *must* be counterbalanced by shrinking general discretionary Wants to preserve the critical 20% savings threshold.

---

## Edge Case 2: Variable and Freelancer Income streams
Freelancers, consultants, and contractors experience high fluctuation in month-to-month cash flow, leading to false alerts of "savings deficits" or "overspending."

### Directives:
- **Normalize using Baseline Trailing Average**: Use the trailing 3-to-6 month median income as the monthly denominator, *not* the current month's variable payout.
- **Buffer Reserves (The Tax Bucket)**: Deduct 25%–30% of gross earnings automatically for taxes before evaluating spend against the 50/30/20 categories.

---

## Edge Case 3: Dual-Character of Debt Payments
Debt repayments have high ambiguity, lying at the intersection of mandatory expenses (Needs) and long-term net-worth enhancement (Savings).

### Directives:
- **Segment Minimum vs. Extra Principal**:
  - **Needs**: Categorize all minimum payments (minimum credit card payments, monthly student loan installments, vehicle loans) strictly under **Needs** as they are legally binding.
  - **Savings**: Categorize extra payments made towards principal acceleration (e.g., paying $1,000 on a student loan when the minimum is $200) under **Savings/Debt Principal** as they directly boost net worth.`
      },
      {
        name: 'transaction_schema.json',
        path: 'skills/personal_finance_auditor/assets/transaction_schema.json',
        type: 'json',
        content: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "FinanceTransactionsPayload",
  "type": "object",
  "properties": {
    "income": { "type": "number", "minimum": 0 },
    "transactions": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": { "type": "string" },
          "date": { "type": "string" },
          "vendor": { "type": "string" },
          "amount": { "type": "number", "minimum": 0 },
          "category": { "type": "string" }
        },
        "required": ["id", "date", "vendor", "amount", "category"]
      }
    }
  },
  "required": ["income", "transactions"]
}`
      }
    ],
    testCases: [
      {
        name: "Standard 50/30/20 Compliance Check",
        input: '{"income": 4000, "transactions": [{"id": "1", "date": "2026-06-01", "vendor": "Apartment landlord", "amount": 1500, "category": "rent"}, {"id": "2", "date": "2026-06-02", "vendor": "Corner Store", "amount": 300, "category": "groceries"}, {"id": "3", "date": "2026-06-03", "vendor": "Fashion Boutique", "amount": 800, "category": "shopping"}, {"id": "4", "date": "2026-06-05", "vendor": "Stocks Fidelity", "amount": 1000, "category": "savings"}]}',
        expectedTools: ["scripts/auditor.py", "assets/transaction_schema.json"],
        expectedOutput: "Needs: 45.0% (OK), Wants: 20.0% (OK), Savings: 25.0% (HEALTHY), Anomalies: []"
      },
      {
        name: "Duplicate Charge Billing Audit",
        input: '{"income": 3000, "transactions": [{"id": "101", "date": "2026-06-10", "vendor": "Streaming Service", "amount": 14.99, "category": "subscriptions"}, {"id": "102", "date": "2026-06-10", "vendor": "Streaming Service", "amount": 14.99, "category": "subscriptions"}]}',
        expectedTools: ["scripts/auditor.py"],
        expectedOutput: "Anomalies found: Duplicate charges of $14.99 identified for vendor Streaming Service on 2026-06-10."
      },
      {
        name: "HCOL Benchmark Offset Adjustment Override",
        input: '{"income": 5000, "transactions": [{"id": "1", "date": "2026-06-01", "vendor": "Manhattan Landlord", "amount": 2800, "category": "rent"}, {"id": "2", "date": "2026-06-05", "vendor": "Pub dining", "amount": 400, "category": "dining"}]}',
        expectedTools: ["references/budget_edge_cases.md", "scripts/auditor.py"],
        expectedOutput: "Needs: 56.0% (HCOL Exemption Applied via references/budget_edge_cases.md, benchmark adjusted to 60/20/20)"
      }
    ]
  },
  {
    id: 'recipe-nutrition-converter',
    name: 'recipe-nutrition-converter',
    gerund: 'converting-recipes',
    title: 'Recipe & Diet Nutrition Converter',
    description: 'Converts cooking recipes to target nutritional frameworks (like keto, vegan, gluten-free, or low-sodium), scales ingredients based on portion size, calculates estimated macronutrients, and replaces target allergic ingredients with safe alternatives. Trigger when altering baking formulas, food recipes, scaling serving portions, or finding dietary replacements.',
    iconName: 'Sparkles',
    directory: 'recipe_nutrition_converter',
    positiveTriggers: [
      "Scale my traditional banana bread recipe for 10 servings and make it vegan and gluten-free.",
      "Convert this pasta carbonara recipe into a low-carb keto-certified dish.",
      "Check my grandmom's cookie recipe for soy and peanut allergies and recommend direct replacements."
    ],
    negativeTriggers: [
      "Explain the biological process of wild yeast sourdough fermentation.",
      "Create a weekly dining itinerary for a group of vegans traveling in Rome.",
      "Generate an Excel spreadsheet of global wheat crop commodity prices."
    ],
    files: [
      {
        name: 'SKILL.md',
        path: 'skills/recipe_nutrition_converter/SKILL.md',
        type: 'markdown',
        content: `---
name: converting-recipes
description: Converts cooking recipes to target nutritional frameworks (like keto, vegan, gluten-free, or low-sodium), scales ingredients based on portion size, calculates estimated macronutrients, and replaces target allergic ingredients with safe alternatives. Trigger when altering baking formulas, food recipes, scaling serving portions, or finding dietary replacements.
---

# converting-recipes

A professional skill for translating culinary recipes into specified diets (keto, vegan, diabetic-safe, allergen-free), scaling serving sizes, and calculating estimated macronutrients.

## Positive Triggers
1. "Scale my traditional banana bread recipe for 10 servings and make it vegan and gluten-free."
2. "Convert this pasta carbonara recipe into a low-carb keto-certified dish."
3. "Check my grandmom's cookie recipe for soy and peanut allergies and recommend direct replacements."

## Negative Triggers
1. "Explain the biological process of wild yeast sourdough fermentation."
2. "Create a weekly dining itinerary for a group of vegans traveling in Rome."
3. "Generate an Excel spreadsheet of global wheat crop commodity prices."

## Procedural Workflow

To successfully convert a cooking recipe, perform these instructions:

### Step 1: Ingredient Checklist & Isolation
- Identify all recipe ingredients, their raw measures, and their functions (leavening, binding, bulk, sweetener, moisture).
- Check if any ingredients violate the target diet restrictions (e.g., butter in vegan, white flour in keto).

### Step 2: Scale Quantity Adjustments
- Calculate the scale modifier \`M = target_servings / original_servings\`.
- Multiply every ingredient measurement by \`M\`.

### Step 3: Diet Translation & Substitution
- Apply substitutes based on nutritional science parameters (e.g. eggs swapped with ground flaxseeds for plant-based).

### Step 4: Macro Nutrient Aggregation
- Estimate macronutrient values based on average reference density.

### Step 5: Recipe Assembly
- Assemble the converted recipe instructions, warning of changes in bake time or liquids.

## Verification Checklist
- [ ] Multiplied all ingredient values correctly by the scale modifier.
- [ ] Confirmed no elements of the rejected dietary group remain.
- [ ] Logged the precise substitution ratio applied in instructions.`
      },
      {
        name: 'converter.py',
        path: 'skills/recipe_nutrition_converter/scripts/converter.py',
        type: 'python',
        content: `#!/usr/bin/env python3
"""
Agent Skills Standard - Deterministic Recipe Scaler and Diet Substitute.
Scales quantities and performs dietary substitutions for recipe conversions.
"""

import json
import sys
from typing import Dict, List, Any

# Substitution database
SUBSTITUTIONS = {
    "vegan": {
        "butter": {"replacement": "coconut oil", "ratio": 1.0, "note": "Use virgin coconut oil for a rich crumbly texture."},
        "milk": {"replacement": "almond milk", "ratio": 1.0, "note": "Use unsweetened almond milk for baking stability."},
        "egg": {"replacement": "flax egg (1 tbsp flaxmeal + 3 tbsp water)", "ratio": 1.0, "note": "Let the flax mixture sit for 5 minutes before mixing."},
        "honey": {"replacement": "maple syrup", "ratio": 1.0, "note": "Use pure maple syrup to preserve binding properties."},
        "cheese": {"replacement": "cashew nutritional yeast cheese", "ratio": 1.0, "note": "Adds a rich, savory, dairy-free cheese flavor."}
    },
    "keto": {
        "flour": {"replacement": "almond flour", "ratio": 0.35, "note": "Reduce volume, add 1/4 tsp xanthan gum to compensate for lack of gluten binding."},
        "wheat flour": {"replacement": "almond flour", "ratio": 0.35, "note": "Reduce volume, add 1/4 tsp xanthan gum to compensate for lack of gluten binding."},
        "sugar": {"replacement": "erythritol (sweetener)", "ratio": 1.0, "note": "1:1 sugar replacement. Bake cool since erythritol does not caramelize."},
        "cane sugar": {"replacement": "erythritol (sweetener)", "ratio": 1.0, "note": "1:1 sugar replacement."},
        "maple syrup": {"replacement": "monkfruit maple syrup", "ratio": 1.0, "note": "Zero carb syrup alternative."},
        "milk": {"replacement": "heavy cream mixed 1:1 with water", "ratio": 1.0, "note": "Reduces lactose carbs while preserving lipid fats."}
    }
}

def scale_and_convert_recipe(ingredients: List[Dict[str, Any]], scale: float, target_diet: str) -> Dict[str, Any]:
    diet_key = target_diet.lower().strip()
    subs_db = SUBSTITUTIONS.get(diet_key, {})
    
    converted_ingredients = []
    conversions_made = []
    
    for ing in ingredients:
        name = ing.get("name", "").lower().strip()
        qty = float(ing.get("quantity", 1.0))
        unit = ing.get("unit", "")
        
        # Scale first
        scaled_qty = qty * scale
        
        # Diet substitution
        was_substituted = False
        replacement_name = name
        note = ""
        
        # Exact or partial match search in substitutions
        match_found = False
        for key, sub_info in subs_db.items():
            if key in name:
                match_found = True
                replacement_name = sub_info["replacement"]
                scaled_qty = scaled_qty * sub_info["ratio"]
                note = sub_info["note"]
                conversions_made.append({
                    "original": name,
                    "replacement": replacement_name,
                    "reason": f"Violates \`{diet_key}\` guidelines. Swapped at {sub_info['ratio']}x ratio."
                })
                break
                
        converted_ingredients.append({
            "original_name": name,
            "name": replacement_name,
            "quantity": round(scaled_qty, 2),
            "unit": unit,
            "substituted": match_found,
            "note": note
        })
        
    return {
        "target_diet": target_diet,
        "scale_applied": scale,
        "ingredients": converted_ingredients,
        "modifications_log": conversions_made
    }`
      }
    ],
    testCases: [
      {
        name: "Standard Vegan Conversion & Scale (Double Serving)",
        input: '{"diet": "vegan", "scale": 2.0, "ingredients": [{"name": "Butter", "quantity": 100, "unit": "g"}]}',
        expectedTools: ["scripts/converter.py"],
        expectedOutput: 'Scaled 2x & Vegan Swapped: "Butter" -> "coconut oil" (200.0g, note: Use virgin coconut oil for a rich crumbly texture.)'
      },
      {
        name: "Standard Keto Conversion (Single Serving)",
        input: '{"diet": "keto", "scale": 1.0, "ingredients": [{"name": "cane sugar", "quantity": 1, "unit": "cup"}]}',
        expectedTools: ["scripts/converter.py"],
        expectedOutput: 'Scaled 1x & Keto Swapped: "cane sugar" -> "erythritol (sweetener)" (1.0 cup)'
      },
      {
        name: "Uncovered Diet Ingredient Retainment Warning",
        input: '{"diet": "paleo", "scale": 1.0, "ingredients": [{"name": "Greek Yogurt", "quantity": 1, "unit": "cup"}]}',
        expectedTools: ["scripts/converter.py"],
        expectedOutput: 'Diet profile "paleo" is unseeded. Standard scale applied (1.0 cup Greek Yogurt, warning generated for paleolithic rules).'
      }
    ]
  }
];
