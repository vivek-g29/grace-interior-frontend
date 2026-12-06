import { useEffect, useState } from 'react';
import { DEFAULT_SITE } from './config.js';
import { fetchSiteConfig } from './api.js';
import { useRoute } from './router.js';
import { applySeo } from './seo.js';
import Layout from './components/Layout.jsx';
import PageHero from './components/PageHero.jsx';
import HomePage from './components/HomePage.jsx';
import ServicesPage from './components/ServicesPage.jsx';
import AboutPage from './components/AboutPage.jsx';
import ProjectsPage from './components/ProjectsPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import BookPage from './components/BookPage.jsx';
import AmcPage from './components/AmcPage.jsx';
import AreaPage from './components/AreaPage.jsx';
import CareersPage from './components/CareersPage.jsx';
import TermsPage from './components/TermsPage.jsx';
import PrivacyPage from './components/PrivacyPage.jsx';

const SITE_CACHE = 'site-config';
const readSite = () => {
  try { return { ...DEFAULT_SITE, ...JSON.parse(localStorage.getItem(SITE_CACHE) || '{}') }; } catch { return DEFAULT_SITE; }
};

export default function App() {
  const [site, setSite] = useState(readSite);
  const { path } = useRoute();

  useEffect(() => {
    fetchSiteConfig().then((cfg) => {
      const next = { ...DEFAULT_SITE, ...cfg };
      setSite(next);
      try { localStorage.setItem(SITE_CACHE, JSON.stringify(next)); } catch { /* no storage */ }
    }).catch(() => {});
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  useEffect(() => { applySeo(path); }, [path, site.brandName]);

  let page;
  if (path === '/services') page = <ServicesPage site={site} />;
  else if (path === '/about') page = <AboutPage site={site} />;
  else if (path === '/projects') page = <ProjectsPage site={site} />;
  else if (path === '/contact') page = <ContactPage site={site} />;
  else if (path === '/book') page = (<><PageHero eyebrow="Book a Service" title="Schedule Your Service" text="Choose a service, tell us what you need, and we'll get back to you as soon as possible." img={['design/book-hero.jpg', 'design/hero-interior.jpg', 'hero-dubai.jpg']} /><BookPage site={site} /></>);
  else if (path === '/amc') page = <AmcPage site={site} />;
  else if (path === '/careers') page = <CareersPage site={site} />;
  else if (path === '/terms') page = <TermsPage site={site} />;
  else if (path === '/privacy') page = <PrivacyPage site={site} />;
  else if (path.startsWith('/areas/')) page = <AreaPage site={site} slug={path.slice('/areas/'.length)} />;
  else page = <HomePage site={site} />;

  return <Layout site={site} path={path}>{page}</Layout>;
}
