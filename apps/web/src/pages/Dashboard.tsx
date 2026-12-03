import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBeanStore } from '../store/useBeanStore';

function Dashboard() {
  const beans = useBeanStore((state) => state.beans);
  const isLoading = useBeanStore((state) => state.isLoading);
  const error = useBeanStore((state) => state.error);
  const fetchBeans = useBeanStore((state) => state.fetchBeans);

  useEffect(() => {
    if (beans.length === 0) void fetchBeans();
  }, [beans.length, fetchBeans]);

  const activeBeans = beans.filter((bean) => !bean.archivedAt);
  const recentBeans = [...activeBeans]
    .sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime())
    .slice(0, 3);

  return (
    <main className="page-wrap dashboard-page">
      <section className="dashboard-heading">
        <div>
          <p className="dashboard-greeting">YOUR COFFEE JOURNAL</p>
          <h1>Make today a good coffee day.</h1>
          <p className="dashboard-subtitle">Keep track of the beans you love and every cup you brew.</p>
        </div>
      </section>

      <section className="dashboard-welcome-card" aria-label="Quick brew action">
        <div className="dashboard-welcome-copy">
          <span>READY FOR YOUR NEXT CUP?</span>
          <h2>Make a little time<br />for good coffee.</h2>
          <p>Record a brew and keep your coffee journey going.</p>
          <Link to="/brews" className="dashboard-primary-action">Log a brew <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="dashboard-cup-art" aria-hidden="true">
          <span className="cup-steam steam-one" />
          <span className="cup-steam steam-two" />
          <span className="cup-shape"><i /></span>
          <span className="cup-saucer" />
        </div>
      </section>

      <section className="dashboard-stats" aria-label="Coffee collection summary">
        <div className="dashboard-stat">
          <span className="dashboard-stat-label">Active beans</span>
          <strong className="dashboard-stat-value">{isLoading ? '—' : activeBeans.length}</strong>
          <Link to="/beans">View collection <span aria-hidden="true">→</span></Link>
        </div>
        <Link to="/beans" className="dashboard-add-stat">
          <span className="dashboard-add-symbol" aria-hidden="true">＋</span>
          <span><strong>Add a coffee</strong><small>Save a new bean to your library</small></span>
          <span className="dashboard-stat-arrow" aria-hidden="true">›</span>
        </Link>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div><span className="section-kicker">RECENTLY ADDED</span><h2>Your coffee collection</h2></div>
          <Link to="/beans">See all</Link>
        </div>

        {isLoading && beans.length === 0 ? (
          <p className="dashboard-message">Loading your collection...</p>
        ) : error && beans.length === 0 ? (
          <p className="dashboard-message dashboard-error">{error}</p>
        ) : recentBeans.length > 0 ? (
          <div className="dashboard-collection">
            {recentBeans.map((bean) => (
              <Link to={`/beans/${bean.id}`} className="dashboard-bean" key={bean.id ?? bean.name}>
                <span className="dashboard-bean-thumb" aria-hidden="true">
                  {bean.photoBase64 ? <img src={bean.photoBase64} alt="" /> : '☕'}
                </span>
                <span className="dashboard-bean-copy">
                  <strong>{bean.name}</strong>
                  <small>{bean.roastery}</small>
                  <span>{[bean.originRegion, bean.originCountry].filter(Boolean).join(', ') || bean.roastLevel || 'Coffee bean'}</span>
                </span>
                <span className="dashboard-bean-arrow" aria-hidden="true">›</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="dashboard-empty">
            <span aria-hidden="true">☕</span>
            <strong>Your collection starts here</strong>
            <p>Add your first coffee bean to keep its origin, roast, and tasting notes in one place.</p>
            <Link to="/beans">Add your first bean</Link>
          </div>
        )}
      </section>

      <section className="dashboard-section dashboard-quick-section">
        <div className="dashboard-section-heading"><div><span className="section-kicker">EXPLORE BROBEAN</span><h2>Your coffee tools</h2></div></div>
        <div className="dashboard-quick-actions">
          <Link to="/preparations" className="dashboard-quick-action"><span className="dashboard-quick-icon">≋</span><span><strong>Methods</strong><small>Brewing setup</small></span><span aria-hidden="true">›</span></Link>
          <Link to="/recipes" className="dashboard-quick-action"><span className="dashboard-quick-icon">▤</span><span><strong>Recipes</strong><small>Your favorite cups</small></span><span aria-hidden="true">›</span></Link>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
