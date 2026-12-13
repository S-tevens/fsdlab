import { useState } from 'react';

function Login({ switchForm }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  function submit(event) {
    event.preventDefault();
    alert(`Login form submitted for ${email}`);
  }
  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} minLength="6" required />
      <button>Login</button>
      <p>New user? <button type="button" onClick={switchForm}>Sign up</button></p>
    </form>
  );
}

function Signup({ switchForm }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  function submit(event) {
    event.preventDefault();
    alert(`Account form submitted for ${name}`);
  }
  return (
    <form onSubmit={submit}>
      <h2>Sign Up</h2>
      <input placeholder="Full name" value={name}
        onChange={(e) => setName(e.target.value)} required />
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password (6+ chars)" value={password}
        onChange={(e) => setPassword(e.target.value)} minLength="6" required />
      <button>Create account</button>
      <p>Already registered? <button type="button" onClick={switchForm}>Login</button></p>
    </form>
  );
}

export default function App() {
  const [login, setLogin] = useState(true);
  return (
    <main>
      {login
        ? <Login switchForm={() => setLogin(false)} />
        : <Signup switchForm={() => setLogin(true)} />}
    </main>
  );
}
