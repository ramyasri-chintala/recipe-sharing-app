// src/lib/store.js
// Simple, single-source-of-truth store for demo recipes.
// Exports: loadRecipes, saveRecipes, resetToDemo

const KEY = 'recipes_v2';

// Demo recipes
const demoRecipes = [
  {
    id: crypto.randomUUID(),
    title: 'Paneer Butter Masala',
    author: 'Anita',
    image: 'https://images.unsplash.com/photo-1604908177522-8b8f3d0e7a6b?q=80&w=1200&auto=format&fit=crop',
    tags: ['Indian', 'Vegetarian', 'Curry'],
    ingredients: ['250g paneer', '3 tbsp butter', '1 cup tomato puree', '1/2 cup cream', 'garam masala', 'salt'],
    steps: [
      'Heat butter, sauté onions & ginger-garlic paste',
      'Add tomato puree, simmer',
      'Add spices and cream',
      'Toss in paneer cubes and simmer 5 minutes'
    ]
  },
  {
    id: crypto.randomUUID(),
    title: 'Chocolate Mug Cake',
    author: 'Rohit',
    image: 'https://images.unsplash.com/photo-1599785209707-0a7b6a1a2f1a?q=80&w=1200&auto=format&fit=crop',
    tags: ['Dessert', 'Quick', 'Microwave'],
    ingredients: ['4 tbsp flour', '3 tbsp sugar', '2 tbsp cocoa powder', '3 tbsp milk', '1 tbsp oil', '1/4 tsp baking powder'],
    steps: ['Mix dry ingredients in a mug', 'Add milk and oil, stir to a smooth batter', 'Microwave 90-120 seconds']
  },
  {
    id: crypto.randomUUID(),
    title: 'Classic Margherita Pizza',
    author: 'Luca',
    image: 'https://images.unsplash.com/photo-1548365328-8b6e31b32f0d?q=80&w=1200&auto=format&fit=crop',
    tags: ['Italian', 'Vegetarian', 'Baking'],
    ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Fresh basil', 'Olive oil', 'Salt'],
    steps: ['Preheat oven at highest temperature', 'Roll dough, spread sauce, add mozzarella', 'Bake until crust is golden', 'Scatter basil and drizzle olive oil']
  },
  // you can add more demo items here...
];

// Load recipes from localStorage; if none or invalid, return demo recipes.
// Also merges: if stored list exists, append any missing demo recipes (by title)
export function loadRecipes() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return demoRecipes.slice();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return demoRecipes.slice();

    // merge stored with demo (avoid duplicates by title)
    const stored = parsed;
    const titleSet = new Set(stored.map(r => (r.title || '').toLowerCase()));
    const merged = stored.slice();
    for (const d of demoRecipes) {
      if (!titleSet.has((d.title || '').toLowerCase())) merged.push(d);
    }
    return merged;
  } catch (err) {
    console.error('loadRecipes error:', err);
    return demoRecipes.slice();
  }
}

// Save recipes to localStorage
export function saveRecipes(recipes) {
  try {
    localStorage.setItem(KEY, JSON.stringify(recipes));
  } catch (err) {
    console.error('saveRecipes error:', err);
  }
}

// Overwrite storage with the demo list and return it
export function resetToDemo() {
  try {
    localStorage.setItem(KEY, JSON.stringify(demoRecipes));
  } catch (err) {
    console.error('resetToDemo error:', err);
  }
  return demoRecipes.slice();
}
