import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './layout/AppLayout.jsx'

// Route-level code splitting: each page (and whatever it alone pulls in,
// e.g. jQuery via Contact/GuideArticle) ships as its own chunk, fetched
// only when that route is visited, instead of inflating the main bundle.
const lazyPage = (importer) => async () => {
  const { default: Component } = await importer()
  return { Component }
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, lazy: lazyPage(() => import('./pages/Home.jsx')) },
      { path: 'headphones', lazy: lazyPage(() => import('./pages/Headphones.jsx')) },
      { path: 'guides', lazy: lazyPage(() => import('./pages/Guides.jsx')) },
      { path: 'guides/:slug', lazy: lazyPage(() => import('./pages/GuideArticle.jsx')) },
      { path: 'contact', lazy: lazyPage(() => import('./pages/Contact.jsx')) },
      { path: '*', lazy: lazyPage(() => import('./pages/NotFound.jsx')) },
    ],
  },
])

export default router
