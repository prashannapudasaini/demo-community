import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const CommunitiesPage = lazy(() => import('./pages/CommunitiesPage'));
const CommunityDetailPage = lazy(() => import('./pages/CommunityDetailPage'));
const VerticalsPage = lazy(() => import('./pages/VerticalsPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const SustainabilityPage = lazy(() => import('./pages/SustainabilityPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-white px-6 text-center"
    >
      <span className="eyebrow-label text-azure mb-3">AURORA GROUP</span>
      <p className="font-serif text-2xl text-ink">Preparing Editorial Monograph…</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/communities" element={<CommunitiesPage />} />
            <Route path="/communities/:slug" element={<CommunityDetailPage />} />
            <Route path="/verticals" element={<VerticalsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<ArticleDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
