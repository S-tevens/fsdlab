import { useState } from 'react';

function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  function submit(event) {
    event.preventDefault();
    onAdd(text);
    setText('');
  }
  return (
    <form onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
      <button>Add</button>
    </form>
  );
}

function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <label>
            <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
            <span className={task.done ? 'done' : ''}>{task.text}</span>
          </label>
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const add = (text) => {
    if (text.trim()) setTasks((old) => [...old, { id: Date.now(), text: text.trim(), done: false }]);
  };
  const toggle = (id) => setTasks((old) => old.map((t) => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTasks((old) => old.filter((t) => t.id !== id));

  return (
    <main>
      <h1>To-do List</h1>
      <TaskForm onAdd={add} />
      <TaskList tasks={tasks} onToggle={toggle} onDelete={remove} />
    </main>
  );
}
