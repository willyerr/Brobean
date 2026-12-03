import './brew.css';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import AppLayout, { MorePage } from './layouts/AppLayout';
import BeanCatalog from './pages/BeanCatalog';
import BeanDetail from './pages/BeanDetail';
import Dashboard from './pages/Dashboard';
import BrewLog from './pages/BrewLog';
import BrewDetail from './pages/BrewDetail';
import PreparationLibrary from './pages/PreparationLibrary';
import RecipeLibrary from './pages/RecipeLibrary';

function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="page-wrap">
      <section className="intro-block">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          BROBEAN WORKSPACE
        </div>
        <h1 id="page-title">{title}</h1>
        <p className="intro-copy">{description}</p>
      </section>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
         <Route path="/" element={<Dashboard />} />

          <Route path="/beans" element={<BeanCatalog />} />
          <Route path="/beans/:id" element={<BeanDetail />} />

          <Route path="/brews" element={<BrewLog />} />
          <Route path="/brews/:id" element={<BrewDetail />} />
          <Route path="/preparations" element={<PreparationLibrary />} />
          <Route path="/recipes" element={<RecipeLibrary />} />

          <Route
            path="/equipment"
            element={
              <PlaceholderPage
                title="Equipment."
                description="Manage your coffee brewing equipment here."
              />
            }
          />

          <Route
            path="/statistics"
            element={
              <PlaceholderPage
                title="Statistics."
                description="Your coffee insights will appear here."
              />
            }
          />

          <Route
            path="/settings"
            element={
              <PlaceholderPage
                title="Settings."
                description="Manage your application preferences here."
              />
            }
          />

          <Route path="/more" element={<MorePage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
