import { useState } from 'react';
import { supabase } from '../lib/supabase';
import type { View } from '../types';

interface Props {
  setView: (v: View) => void;
}

export default function SignUpView({ setView }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    // If email confirmation is ON in Supabase Auth settings, there's no session
    // yet — tell the user to check their inbox. If it's OFF, we're signed in.
    if (data.session) {
      setView('list');
    } else {
      setMessage('Account created. Check your email to confirm, then sign in.');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Sign Up</h1>
        {error && <p className="error">{error}</p>}
        {message && <p className="auth-message">{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </label>
          <button className="primary" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p className="auth-link">
          Already have an account?{' '}
          <button
            onClick={() => setView('signin')}
            className="link-button"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
