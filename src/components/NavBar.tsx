import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { View } from '../types';

interface Props {
  view: View;
  setView: (v: View) => void;
  user: User | null;
}

export default function NavBar({ view, setView, user }: Props) {
  async function handleSignOut() {
    await supabase.auth.signOut();
    setView('home');
  }

  // Helper: highlight the button for the current view.
  const cls = (target: View) => (view === target ? 'active' : '');

  return (
    <nav className="nav">
      <span className="brand">Wanderlog</span>

      <button className={cls('home')} onClick={() => setView('home')}>
        Home
      </button>
      <button className={cls('list')} onClick={() => setView('list')}>
        Destinations
      </button>

      {user ? (
        <div className="nav-user">
          <span className="nav-user-status" title={user.email ?? 'Signed in'}>
            Signed in
          </span>
          <span className="nav-user-email" title={user.email ?? ''}>
            {user.email}
          </span>
          <button onClick={handleSignOut}>Sign Out</button>
        </div>
      ) : (
        <>
          <button className={cls('signin')} onClick={() => setView('signin')}>
            Sign In
          </button>
          <button
            className={`primary ${cls('signup')}`}
            onClick={() => setView('signup')}
          >
            Sign Up
          </button>
        </>
      )}
    </nav>
  );
}
