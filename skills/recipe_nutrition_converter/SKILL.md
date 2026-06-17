---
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
1. "Explain the biological process of wild yeast sourdough fermentation." (Rejected: Yeast biology, not recipe modification)
2. "Create a weekly dining itinerary for a group of vegans traveling in Rome." (Rejected: Travel itinerary, not individual recipe conversion)
3. "Generate an Excel spreadsheet of global wheat crop commodity prices." (Rejected: Agricultural trade markets)

## Procedural Workflow

To successfully convert a cooking recipe, perform these instructions:

### Step 1: Ingredient Checklist & Isolation
- Identify all recipe ingredients, their raw measures (e.g., 2 cups, 100g, 3 tbsp), and their functions (leavening, binding, bulk, sweetener, moisture).
- Check if any ingredients violate the target diet restrictions (e.g., butter in vegan diets, flour/sugar in keto diets, peanuts in allergen-safe requests).

### Step 2: Scale Quantity Adjustments
- Calculate the scale modifier `M = target_servings / original_servings`.
- Multiply every ingredient measurement by `M`. Convert measurements into sensible units (e.g., avoid writing "1.5 teaspoons" where "0.5 tablespoons" is more readable, or convert to metric weights).

### Step 3: Diet Translation & Substitution
Consult culinary chemistry charts to swap violating components without ruining texture:
- **Keto/Low-Carb**: Swap refined flour for almond/coconut flour (using a 1:0.3 ratio adjustment plus a binder like xanthan gum). Swap cane sugar for erythritol or stevia (using equivalent sweetness levels).
- **Vegan/Plant-based**: Swap dairy butter 1:1 for coconut oil or avocado oil. Swap chicken eggs for flax-egg binds (1 tbsp ground flax + 3 tbsp water per egg) or applesauce.
- **Gluten-Free**: Swap standard wheat flour for pre-blended 1-to-1 gluten-free baking flour.

### Step 4: Macro Nutrient Aggregation
Estimate macronutrient values (Protein, Net Carbs, Fats) based on standard ingredient weight charts for the target serving size.

### Step 5: Recipe Assembly
Recompile instructions. Check that baking times or liquid volumes are adjusted for alternative flour/binder additions.

## Verification Checklist
- [ ] Multiplied all ingredient values correctly by the scale modifier.
- [ ] Confirmed no elements of the rejected dietary group remain in the ingredient log.
- [ ] Warned the user of any modifications in cooking times due to flour substitutions (e.g. almond flour browns faster than wheat).
