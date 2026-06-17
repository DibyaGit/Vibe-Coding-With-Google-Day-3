---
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
- Validate that transactions conform to the schema defined in `assets/transaction_schema.json`.
- If raw transactions are provided in CSV or JSON, aggregate them using the metrics calculation script located in `scripts/auditor.py`.

### Step 2: Allocation Ratio Computation
Calculate the budget allocation using the three categories:
- **Needs (Essential)**: Rent/Mortgage, Utilities, Groceries, Insurance, Minimum Debt Payments.
- **Wants (Discretionary)**: Dining out, subscriptions, shopping, travel, entertainment.
- **Savings (Financial Progress)**: Investments, emergency savings, high-yield accounts, extra debt principal payments.

Compute the percentages:
- `Needs % = (Needs / Total Income) * 100`
- `Wants % = (Wants / Total Income) * 100`
- `Savings % = (Savings / Total Income) * 100`

### Step 3: Rule Benchmark Analysis
Compare computed percentages against the benchmark **50/30/20** rule:
- Needs should be $\le 50\%$. If exceeded, flag as a critical overhead bottleneck.
- Wants should be $\le 30\%$. If exceeded, identify the top three discretionary categories.
- Savings should be $\ge 20\%$. If deficient, calculate the dollar gap required to reach the target.

### Step 4: Billing Anomalies & Duplicate Audit
Scan raw transactions list for:
- Same-amount charges from the same vendor on the same day or within 48 hours.
- Active subscriptions that do not align with known subscription logs.
- Unexpected micro-charges (frequently associated with zombie trials).

### Step 5: Report Generation
Draft the final report using the layout defined in `assets/audit_report_template.md`. 
Include action-oriented recommendations for adjusting Wants to cover any Savings deficit.

## Verification Checklist
- [ ] Computed total income, Needs, Wants, and Savings correct to two decimal places.
- [ ] Compared ratios explicitly against the 50/30/20 budget framework.
- [ ] Indicated whether some expenses fall under special treatments (HCOL adjustments as documented in `references/budget_edge_cases.md`).
- [ ] Listed any identified double-billing anomalies or subscription warning flags.
