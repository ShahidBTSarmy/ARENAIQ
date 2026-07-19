import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';

import Layout from '../components/Layout';
import Stadium3D from '../components/Stadium3D';
import App from '../App';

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

describe('Layout', () => {
  it('renders Layout', () => {
    const { container } = render(
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    );
    expect(container).toBeInTheDocument();
  });
});

describe('Stadium3D', () => {
  it('renders Stadium3D', () => {
    const { container } = render(<Stadium3D activeLayer="overview" />);
    expect(container).toBeInTheDocument();
  });
});

describe('App', () => {
  it('renders App router', () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });
});
