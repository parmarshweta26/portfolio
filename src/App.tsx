import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BotanicalEffects } from './components/BotanicalEffects';
import { Navbar } from './components/Navbar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { WorkLayout } from './components/WorkLayout';
import { Home } from './pages/Home';
import { CaseStudies } from './pages/CaseStudies';
import { CaseStudyDetail } from './pages/CaseStudyDetail';
import { Projects } from './pages/Projects';
import { MadeWithHands } from './pages/MadeWithHands';
import { Experience } from './pages/Experience';
import { About } from './pages/About';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [allowAutoIntro, setAllowAutoIntro] = useState(() => pathname === '/');
  const [heroIntroCovering, setHeroIntroCovering] = useState(() => pathname === '/');

  if (pathname !== '/' && (allowAutoIntro || heroIntroCovering)) {
    setAllowAutoIntro(false);
    setHeroIntroCovering(false);
  }

  const hideNavbar = pathname === '/' && heroIntroCovering;

  return (
    <div className="page-shell">
      <BotanicalEffects pathname={pathname} suppressOverlay={hideNavbar} />
      <Navbar hidden={hideNavbar} />
      <main className="page-main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                playIntroOnMount={allowAutoIntro}
                onIntroCoveringChange={setHeroIntroCovering}
              />
            }
          />
          <Route path="/work" element={<Navigate to="/case-studies" replace />} />
          <Route element={<WorkLayout />}>
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/made-with-hands" element={<MadeWithHands />} />
          </Route>
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ScrollToTopButton hidden={hideNavbar} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
