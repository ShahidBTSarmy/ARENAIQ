import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';

import AccessibilityCenter from '../pages/AccessibilityCenter';
import Assistant from '../pages/Assistant';
import CrowdIntelligence from '../pages/CrowdIntelligence';
import Dashboard from '../pages/Dashboard';
import DigitalTwin from '../pages/DigitalTwin';
import EnterpriseAnalytics from '../pages/EnterpriseAnalytics';
import IncidentAI from '../pages/IncidentAI';
import Login from '../pages/Login';
import MissionControl from '../pages/MissionControl';
import SustainabilityDashboard from '../pages/SustainabilityDashboard';
import TransportHub from '../pages/TransportHub';
import VolunteerAI from '../pages/VolunteerAI';

import { vi } from 'vitest';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  LineChart: () => <div>LineChart</div>,
  Line: () => <div>Line</div>,
  XAxis: () => <div>XAxis</div>,
  YAxis: () => <div>YAxis</div>,
  CartesianGrid: () => <div>CartesianGrid</div>,
  Tooltip: () => <div>Tooltip</div>,
  AreaChart: () => <div>AreaChart</div>,
  Area: () => <div>Area</div>,
  BarChart: () => <div>BarChart</div>,
  Bar: () => <div>Bar</div>,
  PieChart: () => <div>PieChart</div>,
  Pie: () => <div>Pie</div>,
  Cell: () => <div>Cell</div>,
  Legend: () => <div>Legend</div>,
  RadarChart: () => <div>RadarChart</div>,
  PolarGrid: () => <div>PolarGrid</div>,
  PolarAngleAxis: () => <div>PolarAngleAxis</div>,
  PolarRadiusAxis: () => <div>PolarRadiusAxis</div>,
  Radar: () => <div>Radar</div>,
  ComposedChart: () => <div>ComposedChart</div>,
  ReferenceLine: () => <div>ReferenceLine</div>,
}));

vi.mock('three', () => ({
  WebGLRenderer: vi.fn(),
  Scene: vi.fn(),
  PerspectiveCamera: vi.fn(),
  DirectionalLight: vi.fn(),
  AmbientLight: vi.fn(),
  BoxGeometry: vi.fn(),
  MeshStandardMaterial: vi.fn(),
  Mesh: vi.fn(),
  Group: vi.fn(),
  CylinderGeometry: vi.fn(),
}));

// Provide a mock for matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

describe('Pages Rendering', () => {
  const pages = [
    { name: 'AccessibilityCenter', component: <AccessibilityCenter /> },
    { name: 'Assistant', component: <Assistant /> },
    { name: 'CrowdIntelligence', component: <CrowdIntelligence /> },
    { name: 'Dashboard', component: <Dashboard /> },
    { name: 'DigitalTwin', component: <DigitalTwin /> },
    { name: 'EnterpriseAnalytics', component: <EnterpriseAnalytics /> },
    { name: 'IncidentAI', component: <IncidentAI /> },
    { name: 'Login', component: <Login /> },
    { name: 'MissionControl', component: <MissionControl /> },
    { name: 'SustainabilityDashboard', component: <SustainabilityDashboard /> },
    { name: 'TransportHub', component: <TransportHub /> },
    { name: 'VolunteerAI', component: <VolunteerAI /> },
  ];

  pages.forEach(({ name, component }) => {
    it(`renders ${name} without crashing`, () => {
      const { container } = render(
        <BrowserRouter>
          {component}
        </BrowserRouter>
      );
      expect(container).toBeInTheDocument();
    });
  });
});
