import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the AWS SBG @ RMDSTIC headline', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Building Tomorrow's Innovators, Today\./i }),
    ).toBeInTheDocument();
  });
});
