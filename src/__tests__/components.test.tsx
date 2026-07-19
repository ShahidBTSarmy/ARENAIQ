import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';

import Hero from '../components/Hero';
import Landing from '../pages/Landing';

// Need to mock canvas elements / framer motion sometimes
import { vi } from 'vitest';

vi.mock('three', () => ({
  WebGLRenderer: vi.fn(),
  Scene: vi.fn(),
  PerspectiveCamera: vi.fn(),
}));

describe('Hero Component', () => {
  it('renders heading', () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    );
    expect(screen.getByText(/THE AI OS/i)).toBeInTheDocument();
  });
});

describe('Landing Page', () => {
  it('renders sections', () => {
    const { container } = render(
      <BrowserRouter>
        <Landing />
      </BrowserRouter>
    );
    expect(container).toBeInTheDocument();
  });
});
