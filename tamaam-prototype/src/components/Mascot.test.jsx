import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Mascot } from './Mascot';
import React from 'react';

describe('Mascot Component', () => {
  it('displays welcome message on idle startup', () => {
    render(<Mascot currentAction="idle" />);
    expect(screen.getByText(/Kese ho/i)).toBeInTheDocument();
  });

  it('displays witty Urglish line when a self-help book is added', async () => {
    const product = { title: "Atomic Habits", category: "Psychology" };
    render(<Mascot currentAction="add_to_cart" contextData={product} />);
    expect(screen.getByText(/fixing your life/i)).toBeInTheDocument();
  });
});
