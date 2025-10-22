export default function Header({ search, setSearch }) {
  return (
    <header>
      <div className="header-inner container">
        <div className="brand">🍲 <span>RecipeShare</span></div>
        <input
          className="input search"
          placeholder="Search recipes by title or tag…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="button primary">Sign in</button>
      </div>
    </header>
  );
}
