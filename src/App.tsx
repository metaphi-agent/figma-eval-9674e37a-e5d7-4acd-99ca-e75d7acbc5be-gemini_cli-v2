import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

const LandingPage = React.lazy(() => import('./pages/LandingPage'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/page:id" element={<LandingPage />} />
          <Route path="/mobile/page:id" element={<LandingPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
