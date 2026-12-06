import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CommandSearchModal } from './components/CommandSearchModal';
import { Footer } from './components/Footer';
import { Navbar, TopHeader } from './components/Navbar';
import { OtpAuthModal } from './components/OtpAuthModal';
import { ContactModal, FreeVisitModal } from './components/ReplicaModals';
import { AppProvider } from './context/AppContext';
import { AiInteriorDesignPage } from './pages/AiInteriorDesignPage';
import { BookVisitPage } from './pages/BookVisitPage';
import { CompareQuotesPage } from './pages/CompareQuotesPage';
import { CostIndexPage } from './pages/CostIndexPage';
import { DesignerPortalPage } from './pages/DesignerPortalPage';
import { DesignerRegisterPage } from './pages/DesignerRegisterPage';
import { DesignIdeasPage } from './pages/DesignIdeasPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LegalSupportPage } from './pages/LegalSupportPage';
import { ProjectsPage } from './pages/ProjectsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex bg-[#FFFFFF] text-[#161616]">
          <Navbar
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
            mobileOpen={mobileMenuOpen}
            setMobileOpen={setMobileMenuOpen}
          />
          <div className="flex-1 min-w-0 flex flex-col">
            <TopHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
                <Route path="/book-visit" element={<BookVisitPage />} />
                <Route path="/designers/:citySlug" element={<DirectoryPage />} />
                <Route path="/ai-interior-design" element={<AiInteriorDesignPage />} />
                <Route path="/form/compare-quotes" element={<CompareQuotesPage />} />
                <Route path="/design-ideas" element={<DesignIdeasPage />} />
                <Route path="/interior-cost-index" element={<CostIndexPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/legal" element={<LegalSupportPage />} />
                <Route path="/designer/register" element={<DesignerRegisterPage />} />
                <Route path="/guide/designer-leads" element={<DesignerPortalPage defaultSection="leads" />} />
                <Route path="/guide/ai-quotes" element={<DesignerPortalPage defaultSection="boq" />} />
                <Route path="/guide/studio-workspace" element={<DesignerPortalPage defaultSection="workspace" />} />
                <Route path="/guide/designer-milestones" element={<DesignerPortalPage defaultSection="workspace" />} />
                <Route path="/guide/designer-quality" element={<DesignerPortalPage defaultSection="qc" />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <OtpAuthModal />
          <CommandSearchModal />
          <ContactModal />
          <FreeVisitModal />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
