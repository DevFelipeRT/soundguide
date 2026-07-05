import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './layout/AppLayout.jsx'
import Home from './pages/Home.jsx'
import Headphones from './pages/Headphones.jsx'
import Guides from './pages/Guides.jsx'
import GuideArticle from './pages/GuideArticle.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'headphones', element: <Headphones /> },
      { path: 'guides', element: <Guides /> },
      { path: 'guides/:slug', element: <GuideArticle /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
