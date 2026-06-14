import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Navbar } from './Navbar';
import React from 'react';

describe('Navbar Component', () => {
  it('renders the logo text', () => {
    render(<Navbar introFinished={true} />);
    expect(screen.getByText(/Tamaam.pk/i)).toBeInTheDocument();
  });

  it('displays the cart count if greater than 0', () => {
    render(<Navbar cartCount={3} introFinished={true} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('hides the cart count badge if 0', () => {
    render(<Navbar cartCount={0} introFinished={true} />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });
});
