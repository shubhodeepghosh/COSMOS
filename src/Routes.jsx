import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AnalyticsHub from './pages/analytics-hub';
import WhatIfSimulator from './pages/what-if-simulator';
import OperationalDashboard from './pages/operational-dashboard';
import LoginAuthentication from './pages/login-authentication';
import DigitalTwinInterface from './pages/digital-twin-interface';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AnalyticsHub />} />
        <Route path="/analytics-hub" element={<AnalyticsHub />} />
        <Route path="/what-if-simulator" element={<WhatIfSimulator />} />
        <Route path="/operational-dashboard" element={<OperationalDashboard />} />
        <Route path="/login-authentication" element={<LoginAuthentication />} />
        <Route path="/digital-twin-interface" element={<DigitalTwinInterface />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
