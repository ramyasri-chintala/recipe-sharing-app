export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <div
        className="media"
        style={{
          backgroundImage: `url(${recipe.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=9e5f3b1a2c4d6f7a8b0c1d2e3f4a5b6c'})`
        }}
      />
      <div className="body">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h3 style={{margin:0,fontSize:'1.05rem'}}>{recipe.title}</h3>
          <div className="meta">{recipe.author}</div>
        </div>

        <div className="tags">
          {(recipe.tags||[]).slice(0,3).map(t => <span key={t} className="badge">{t}</span>)}
        </div>

        <p className="snippet">{(recipe.ingredients||[]).slice(0,3).join(', ')}{(recipe.ingredients||[]).length>3? '...' : ''}</p>
      </div>
    </article>
  );
}
