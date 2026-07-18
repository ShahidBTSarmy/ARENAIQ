/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Assistant from './pages/Assistant';
import MissionControl from './pages/MissionControl';
import DigitalTwin from './pages/DigitalTwin';
import CrowdIntelligence from './pages/CrowdIntelligence';
import IncidentAI from './pages/IncidentAI';
import VolunteerAI from './pages/VolunteerAI';
import AccessibilityCenter from './pages/AccessibilityCenter';
import SustainabilityDashboard from './pages/SustainabilityDashboard';
import TransportHub from './pages/TransportHub';
import EnterpriseAnalytics from './pages/EnterpriseAnalytics';
import Layout from './components/Layout';

export default function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}
