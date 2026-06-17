#!/usr/bin/env python3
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
                    "reason": f"Violates `{diet_key}` guidelines. Swapped at {sub_info['ratio']}x ratio."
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
    }

if __name__ == "__main__":
    try:
        input_data = json.load(sys.stdin)
        ingredients = input_data.get("ingredients", [])
        scale = float(input_data.get("scale", 1.0))
        target_diet = input_data.get("diet", "standard")
        
        result = scale_and_convert_recipe(ingredients, scale, target_diet)
        print(json.dumps(result, indent=2))
    except Exception as e:
        print(json.dumps({"error": f"Failed to execute recipe converter: {str(e)}"}))
        sys.exit(1)
