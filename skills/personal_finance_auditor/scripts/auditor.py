#!/usr/bin/env python3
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
    }

if __name__ == "__main__":
    # Expects JSON string from stdin with key "income" and "transactions"
    try:
        input_data = json.load(sys.stdin)
        income = float(input_data.get("income", 0.0))
        transactions = input_data.get("transactions", [])
        result = audit_transactions(income, transactions)
        print(json.dumps(result, indent=2))
    except Exception as e:
        print(json.dumps({"error": f"Failed to execute calculation: {str(e)}"}))
        sys.exit(1)
