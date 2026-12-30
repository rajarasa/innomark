import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Design1 } from './pages/Design1';
import { Design2 } from './pages/Design2';
import { Design3 } from './pages/Design3';
import { Design4 } from './pages/Design4';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Design2 />} />
        <Route path="/v1" element={<Design1 />} />
        <Route path="/v2" element={<Design2 />} />
        <Route path="/v3" element={<Design3 />} />
        <Route path="/v4" element={<Design4 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
