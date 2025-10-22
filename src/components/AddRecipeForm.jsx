import { useState } from 'react';

export default function AddRecipeForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [image, setImage] = useState('');
  const [tags, setTags] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const recipe = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim() || 'Anonymous',
      image: image.trim() || '',
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      ingredients: ingredients.split('\n').map(l => l.trim()).filter(Boolean),
      steps: steps.split('\n').map(l => l.trim()).filter(Boolean),
    };
    onAdd(recipe);
    setTitle(''); setAuthor(''); setImage(''); setTags(''); setIngredients(''); setSteps('');
  }

  return (
    <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:8}}>
      <input className="input" placeholder="Title *" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="input" placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
      <input className="input" placeholder="Image URL (optional)" value={image} onChange={e=>setImage(e.target.value)} />
      <input className="input" placeholder="Tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
      <textarea className="textarea" rows="4" placeholder="Ingredients (one per line)" value={ingredients} onChange={e=>setIngredients(e.target.value)} />
      <textarea className="textarea" rows="4" placeholder="Steps (one per line)" value={steps} onChange={e=>setSteps(e.target.value)} />
      <div style={{display:'flex',gap:8}}>
        <button className="button primary" type="submit">Save Recipe</button>
        <button type="button" className="button" onClick={()=>{ setTitle(''); setAuthor(''); setImage(''); setTags(''); setIngredients(''); setSteps(''); }}>Clear</button>
      </div>
    </form>
  );
}
