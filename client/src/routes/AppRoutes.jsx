import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import HomePage from '../pages/HomePage';

const AboutPage = lazy(() => import('../pages/AboutPage'));
const WhatWeDoPage = lazy(() => import('../pages/WhatWeDoPage'));
const PillarPage = lazy(() => import('../pages/PillarPage'));
const WorkPage = lazy(() => import('../pages/WorkPage'));
const ProjectDetailPage = lazy(() => import('../pages/ProjectDetailPage'));
const InsightsPage = lazy(() => import('../pages/InsightsPage'));
const ArticleDetailPage = lazy(() => import('../pages/ArticleDetailPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="what-we-do" element={<WhatWeDoPage />} />
        <Route path="what-we-do/:pillarId" element={<PillarPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="work/:slug" element={<ProjectDetailPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="insights/:slug" element={<ArticleDetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
