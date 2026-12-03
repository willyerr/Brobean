import { NavLink, Outlet, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';

type IconName = 'home' | 'beans' | 'brew' | 'more' | 'methods' | 'recipe' | 'settings' | 'stats' | 'equipment';

function AppIcon({ name }: { name: IconName }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/></>,
    beans: <><path d="M12 3c4.4 0 7 3.4 7 8s-2.6 10-7 10-7-5.4-7-10 2.6-8 7-8Z"/><path d="M15.5 5.5c-3 3-4.5 7.5-7 13"/></>,
    brew: <><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 4c0 1 1 1 1 2M12 3c0 1 1 1 1 2"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    methods: <><path d="M4 5h16M4 12h16M4 19h16"/><circle cx="8" cy="5" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="19" r="2"/></>,
    recipe: <><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v5h4M9 12h7M9 16h7"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/></>,
    stats: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    equipment: <><path d="M4 8h16v12H4z"/><path d="M8 8V5h8v3M8 12h8"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

const navigation = [
  { label: 'Home', path: '/', icon: 'home' as const, end: true },
  { label: 'Beans', path: '/beans', icon: 'beans' as const },
  { label: 'Brews', path: '/brews', icon: 'brew' as const },
  { label: 'More', path: '/more', icon: 'more' as const },
];

const moreNavigation = [
  { label: 'Preparation methods', description: 'Manage your brewing methods', path: '/preparations', icon: 'methods' as const },
  { label: 'Recipe library', description: 'Save and revisit your recipes', path: '/recipes', icon: 'recipe' as const },
  { label: 'Equipment', description: 'Manage your coffee equipment', path: '/equipment', icon: 'equipment' as const },
  { label: 'Statistics', description: 'Explore your brewing insights', path: '/statistics', icon: 'stats' as const },
  { label: 'Settings', description: 'Application preferences', path: '/settings', icon: 'settings' as const },
];

function MorePage() {
  return (
    <main className="page-wrap more-page">
      <header className="simple-page-heading">
        <span className="section-kicker">YOUR WORKSPACE</span>
        <h1>More</h1>
        <p>Tools to organize your coffee routine.</p>
      </header>
      <section className="more-link-list" aria-label="More features">
        {moreNavigation.map((item) => (
          <NavLink className="more-link-card" to={item.path} key={item.path}>
            <span className="more-link-icon" aria-hidden="true"><AppIcon name={item.icon} /></span>
            <span className="more-link-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
            <span className="more-link-arrow" aria-hidden="true">›</span>
          </NavLink>
        ))}
      </section>
    </main>
  );
}

function AppLayout() {
  const location = useLocation();
  const isMoreRoute = ['/preparations', '/recipes', '/equipment', '/statistics', '/settings', '/more'].some(
    (path) => location.pathname === path || location.pathname.startsWith(`${path}/`),
  );

  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <NavLink className="sidebar-brand" to="/" aria-label="Brobean Home">
          <span className="brand-mark">b.</span>
          <span>brobean<span className="brand-period">.</span></span>
        </NavLink>
        <div className="sidebar-section-label">YOUR JOURNAL</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <span className="nav-icon" aria-hidden="true"><AppIcon name={item.icon} /></span><span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">A LITTLE MORE INTENTIONAL, ONE CUP AT A TIME.</div>
      </aside>

      <div className="app-content">
        <header className="mobile-app-header">
          <NavLink className="mobile-brand" to="/" aria-label="Brobean Home">
            <span className="brand-mark">b.</span>
            <strong>brobean<span>.</span></strong>
          </NavLink>
          <span className="mobile-header-caption">COFFEE JOURNAL</span>
        </header>
        <main className="app-main"><Outlet /></main>
      </div>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {navigation.map((item) => {
          const active = item.label === 'More' ? isMoreRoute : undefined;
          return (
            <NavLink key={item.path} to={item.path} end={item.end} className={({ isActive }) => `mobile-nav-link${(active ?? isActive) ? ' active' : ''}`}>
              <span className="mobile-nav-icon" aria-hidden="true"><AppIcon name={item.icon} /></span>
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export { MorePage };
export default AppLayout;
