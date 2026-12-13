import { useEffect, useState } from 'react';
const API = 'http://localhost:5000/api/books';
const EMPTY = { title: '', author: '', isbn: '', price: '', description: '' };

export default function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error('Could not load books');
      setBooks(await response.json());
    } catch (err) { setError('Start the backend server and MongoDB.'); }
  }

  useEffect(() => { load(); }, []);
  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function save(event) {
    event.preventDefault();
    setError('');
    const url = editId ? `${API}/${editId}` : API;
    const response = await fetch(url, {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, price: Number(form.price) })
    });
    const data = await response.json();
    if (!response.ok) { setError(data.message || 'Save failed'); return; }
    setForm(EMPTY);
    setEditId(null);
    load();
  }

  function startEdit(book) {
    setEditId(book._id);
    setForm({ title: book.title, author: book.author, isbn: book.isbn,
      price: book.price, description: book.description || '' });
  }

  async function remove(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <main>
      <h1>Online Book Store</h1>
      <form onSubmit={save}>
        <h2>{editId ? 'Update' : 'Add'} Book</h2>
        {['title', 'author', 'isbn', 'price', 'description'].map((field) => (
          <input key={field} name={field} placeholder={field}
            type={field === 'price' ? 'number' : 'text'}
            value={form[field]} onChange={change} required={field !== 'description'} />
        ))}
        <button>{editId ? 'Update' : 'Add book'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm(EMPTY); }}>Cancel</button>}
      </form>
      {error && <p className="error">{error}</p>}
      <h2>Available Books</h2>
      {books.map((book) => (
        <article key={book._id}>
          <b>{book.title}</b> by {book.author} | Rs. {book.price}
          <p>ISBN: {book.isbn} {book.description}</p>
          <button onClick={() => startEdit(book)}>Edit</button>
          <button onClick={() => remove(book._id)}>Delete</button>
        </article>
      ))}
    </main>
  );
}
