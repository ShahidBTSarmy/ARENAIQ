/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Assistant = lazy(() => import('./pages/Assistant'));
const MissionControl = lazy(() => import('./pages/MissionControl'));
const DigitalTwin = lazy(() => import('./pages/DigitalTwin'));
const CrowdIntelligence = lazy(() => import('./pages/CrowdIntelligence'));
const IncidentAI = lazy(() => import('./pages/IncidentAI'));
const VolunteerAI = lazy(() => import('./pages/VolunteerAI'));
const AccessibilityCenter = lazy(() => import('./pages/AccessibilityCenter'));
const SustainabilityDashboard = lazy(() => import('./pages/SustainabilityDashboard'));
const TransportHub = lazy(() => import('./pages/TransportHub'));
const EnterpriseAnalytics = lazy(() => import('./pages/EnterpriseAnalytics'));

// Simple loading fallback
const LoadingFallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-[#E0E5EC]">
    <div className="w-16 h-16 rounded-full border-4 border-[#A0AEC0] border-t-[#2A4365] animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/mission-control" element={<MissionControl />} />
            <Route path="/digital-twin" element={<DigitalTwin />} />
            <Route path="/crowd-intelligence" element={<CrowdIntelligence />} />
            <Route path="/incident-ai" element={<IncidentAI />} />
            <Route path="/volunteer-ai" element={<VolunteerAI />} />
            <Route path="/accessibility" element={<AccessibilityCenter />} />
            <Route path="/sustainability" element={<SustainabilityDashboard />} />
            <Route path="/transport" element={<TransportHub />} />
            <Route path="/analytics" element={<EnterpriseAnalytics />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
