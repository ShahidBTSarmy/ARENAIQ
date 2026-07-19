import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Assistant from '../pages/Assistant';
import IncidentAI from '../pages/IncidentAI';
import Login from '../pages/Login';
import AccessibilityCenter from '../pages/AccessibilityCenter';

describe('Assistant', () => {
  it('renders and allows input', () => {
    render(
      <BrowserRouter>
        <Assistant />
      </BrowserRouter>
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'test message' } });
    expect(input.value).toBe('test message');
  });
});

describe('IncidentAI', () => {
  it('renders and allows reporting', () => {
    render(
      <BrowserRouter>
        <IncidentAI />
      </BrowserRouter>
    );
    const heading = screen.getByText('Incident AI');
    expect(heading).toBeInTheDocument();
  });
});

describe('Login', () => {
  it('handles role selection and forgot password flow', async () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
    const securityRole = screen.getByText('Security');
    fireEvent.click(securityRole);
    
    const forgotBtn = screen.getByText('Forgot?');
    fireEvent.click(forgotBtn);
    
    expect(await screen.findByText('Reset Password')).toBeInTheDocument();
    
    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    expect(emailInput.value).toBe('test@example.com');
  });
});

describe('AccessibilityCenter', () => {
  it('allows starting a route', async () => {
    render(
      <BrowserRouter>
        <AccessibilityCenter />
      </BrowserRouter>
    );
    const sensoryBtn = screen.getByText('Low Sensory / Quiet');
    fireEvent.click(sensoryBtn);
    
    expect(await screen.findByText(/Live Telemetry/i)).toBeInTheDocument();
  });
});

