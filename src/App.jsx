// src/App.jsx
import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import RecipeCard from './components/RecipeCard.jsx';
import AddRecipeForm from './components/AddRecipeForm.jsx';
// <- single import line only (do NOT import the same names twice)
import { loadRecipes, saveRecipes, resetToDemo } from './lib/store.js';
import './styles.css';

export default function App() {
  const [recipes, setRecipes] = useState(loadRecipes());
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState('');

  useEffect(() => { saveRecipes(recipes); }, [recipes]);

  const allTags = useMemo(() => {
    const s = new Set();
    recipes.forEach(r => (r.tags || []).forEach(t => s.add(t)));
    return Array.from(s).sort();
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return recipes.filter(r => {
      if (filterTag && !(r.tags||[]).includes(filterTag)) return false;
      if (!q) return true;
      return r.title.toLowerCase().includes(q) || (r.tags||[]).some(t => t.toLowerCase().includes(q));
    });
  }, [recipes, search, filterTag]);

  function handleAdd(recipe) { setRecipes(prev => [recipe, ...prev]); }

  return (
    <div>
      <Header search={search} setSearch={setSearch} />
      <main className="container">
        <div className="grid-layout">
          <aside className="sidebar">
            <div className="card">
              <h3 style={{marginTop:0}}>Add Recipe</h3>
              <AddRecipeForm onAdd={handleAdd} />
            </div>

            <div style={{height:12}} />

            <div className="card">
              <h4 style={{marginTop:0}}>Browse Tags</h4>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                <button className="button" onClick={()=>setFilterTag('')}>All</button>
                {allTags.map(t => (
                  <button key={t} className="button" onClick={()=>setFilterTag(t)}>{t}</button>
                ))}
              </div>

              {/* Reload / Reset controls */}
              <div style={{display:'flex',gap:8, marginTop:12}}>
                <button
                  className="button"
                  onClick={() => {
                    // reload & merge demo with stored
                    setRecipes(loadRecipes());
                  }}
                >
                  Reload (merge)
                </button>

                <button
                  className="button"
                  onClick={() => {
                    // overwrite storage with demo list and set UI
                    setRecipes(resetToDemo());
                  }}
                >
                  Reset to Demo
                </button>
              </div>
            </div>
          </aside>

          <section>
            <div className="hero card">
              <div style={{flex:1}}>
                <h1 style={{margin:'0 0 .5rem 0'}}>🍽️ Online Recipe Share</h1>
                <p style={{margin:0, color:'#555'}}>Find, add, and share tasty recipes. Use the search or pick a tag to start.</p>
              </div>
              <img
                src={filtered[0]?.image || '/hero-food.jpg'}
                alt="hero"
                style={{width: '100%', maxWidth: 420, borderRadius: 14, objectFit: 'cover'}}
              />
            </div>

            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'1rem 0'}}>
              <h2 style={{margin:0}}>Recipes <span style={{color:'#888'}}>({filtered.length})</span></h2>
              {filterTag && <div style={{color:'#666'}}>Filtering: <strong>{filterTag}</strong></div>}
            </div>

            <div className="recipe-grid">
              {filtered.map(r => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
