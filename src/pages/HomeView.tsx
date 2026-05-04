import type { View } from '../types';

export default function HomeView({ setView }: { setView: (v: View) => void }) {
  return (
    <div className="home-view">
      <section className="home-hero">
        <p className="home-tag">Travel Journal</p>
        <h1 className="home-title">Log every place you want to remember.</h1>
        <p className="home-text">
          Wanderlog is a simple travel destination tracker where you can save places,
          note what made them special, and keep your favorite trips in one place.
        </p>

        <div className="hero-actions">
          <button
            className="primary hero-cta"
            onClick={() => setView('list')}
            aria-label="Explore destinations"
          >
            Explore destinations
          </button>

          <button
            className="hero-secondary"
            onClick={() => setView('signin')}
            aria-label="Sign in to your account"
          >
            Sign in
          </button>
        </div>
      </section>

      <section className="features">
        <div className="feature" role="article" aria-label="Browse destinations">
          <div className="feature-emoji">🌍</div>
          <h3>Browse destinations</h3>
          <p>Anyone can explore the destination list and see what others have saved.</p>
        </div>

        <div className="feature" role="article" aria-label="Log your travels">
          <div className="feature-emoji">✈️</div>
          <h3>Log your travels</h3>
          <p>Signed-in users can add places, dates, ratings, and notes for each destination.</p>
        </div>

        <div className="feature" role="article" aria-label="Keep it organized">
          <div className="feature-emoji">🗺️</div>
          <h3>Keep it organized</h3>
          <p>Use one clean place to track everything you want to visit, revisit, or remember.</p>
        </div>
      </section>
    </div>
  );
}
