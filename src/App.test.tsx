import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('AWS SBG @ RMDSTIC Landing Page', () => {
  it('renders hero headline, founding chapter identity, and primary CTAs', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Building Tomorrow's Innovators, Today\./i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Founding Chapter/i).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Join Our Community/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Explore Events/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Learning Resources/i })).toBeInTheDocument();
  });

  it('toggles hero ambient motion pause/play control', () => {
    render(<App />);
    const pauseBtn = screen.getByRole('button', { name: /Pause Motion/i });
    fireEvent.click(pauseBtn);
    expect(screen.getByRole('button', { name: /Play Motion/i })).toBeInTheDocument();
  });

  it('renders all 7 tracks in What We Do section', () => {
    render(<App />);
    const expectedTracks = [
      'Cloud Computing & AWS',
      'AI & Emerging Tech',
      'Technical Workshops',
      'Hackathons & Technical Challenges',
      'Project Development',
      'Expert Sessions & Industry Interaction',
      'Community Building & Collaboration',
    ];
    for (const track of expectedTracks) {
      expect(screen.getByRole('heading', { name: track })).toBeInTheDocument();
    }
  });

  it('filters featured events between Upcoming and Past tabs', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /AWS SBG @ RMDSTIC — Founding Chapter Kickoff/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Past' }));
    expect(
      screen.getByRole('heading', { name: /Founding Core Strategy & Track Design Session/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /AWS SBG @ RMDSTIC — Founding Chapter Kickoff/i }),
    ).not.toBeInTheDocument();
  });

  it('filters student projects by category tab', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('tab', { name: 'DevOps' }));
    expect(screen.getByText(/Student CI\/CD Workflow Pack/i)).toBeInTheDocument();
    expect(screen.queryByText(/Campus Cloud Starter Kit/i)).not.toBeInTheDocument();
  });

  it('opens Join Our Community dialog and shows preview confirmation', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Join Our Community/i })[0]);
    expect(screen.getByRole('heading', { name: /Join AWS SBG @ RMDSTIC/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Aarav' } });
    fireEvent.change(screen.getByLabelText(/College \/ Personal Email/i), {
      target: { value: 'aarav@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Preview Submit/i }));
    expect(screen.getByText(/Preview captured for Aarav/i)).toBeInTheDocument();
  });

  it('switches themes via floating ThemeSwitcher button', () => {
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('zine');

    const switchToBuilder = screen.getByRole('button', { name: /Switch theme to Builder Grid/i });
    fireEvent.click(switchToBuilder);
    expect(document.documentElement.dataset.theme).toBe('builder');

    const switchToZine = screen.getByRole('button', { name: /Switch theme to Tactile Zine/i });
    fireEvent.click(switchToZine);
    expect(document.documentElement.dataset.theme).toBe('zine');
  });
});
