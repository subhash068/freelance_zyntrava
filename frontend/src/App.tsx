import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import MarketingPage from './pages/(marketing)/MarketingPage';
import LoginPage from './pages/(auth)/login/loginPage';
import AdminDashboard from './pages/admin/dashboard/dashboardPage';
import ClientDashboard from './pages/client/dashboard/dashboardPage';
import AboutPage from './pages/(marketing)/about/aboutPage';
import { Navbar } from './components/Navbar';
import { AuthGuard } from './components/AuthGuard';
import ClientLayout from './pages/client/layout';
import AdminLayout from './pages/admin/layout';
import { motion, AnimatePresence } from 'framer-motion';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          {/* Marketing Routes */}
          <Route path="/" element={
            <PageWrapper>
              <Navbar />
              <MarketingPage />
            </PageWrapper>
          } />
          <Route path="/about" element={
            <PageWrapper>
              <Navbar />
              <AboutPage />
            </PageWrapper>
          } />

          {/* Auth Routes */}
          <Route path="/login" element={<PageWrapper><LoginPage /></PageWrapper>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AuthGuard requiredRole="admin"><AdminLayout /></AuthGuard>}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
          </Route>

          {/* Client Routes */}
          <Route path="/client" element={<AuthGuard requiredRole="client"><ClientLayout /></AuthGuard>}>
            <Route index element={<Navigate to="/client/dashboard" replace />} />
            <Route path="dashboard" element={<ClientDashboard />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}

export default App;
