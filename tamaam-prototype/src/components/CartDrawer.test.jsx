import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CartDrawer } from './CartDrawer';

describe('CartDrawer Component', () => {
  const mockItems = [
    { id: 1, title: 'The Silent Patient', category: 'Thriller', price: 950, quantity: 2, image: 'test.jpg' },
    { id: 2, title: 'Atomic Habits', category: 'Self-Help', price: 1200, quantity: 1, image: 'test2.jpg' }
  ];

  it('renders nothing when closed', () => {
    const { container } = render(<CartDrawer isOpen={false} cartItems={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders empty cart state with message', () => {
    render(<CartDrawer isOpen={true} cartItems={[]} />);
    expect(screen.getByText(/Your library is empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Kitabein intezar kar rahi hain/i)).toBeInTheDocument();
  });

  it('renders cart items, subtotal, and titles', () => {
    render(<CartDrawer isOpen={true} cartItems={mockItems} />);
    expect(screen.getByText('The Silent Patient')).toBeInTheDocument();
    expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
    // Subtotal = 950 * 2 + 1200 * 1 = 3100
    expect(screen.getByText('Rs. 3100')).toBeInTheDocument();
  });

  it('calls onUpdateQuantity when quantity buttons are clicked', () => {
    const onUpdateQuantity = vi.fn();
    render(<CartDrawer isOpen={true} cartItems={mockItems} onUpdateQuantity={onUpdateQuantity} />);
    
    // Click plus button of first item
    fireEvent.click(screen.getByTestId('plus-1'));
    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 3);

    // Click minus button of first item
    fireEvent.click(screen.getByTestId('minus-1'));
    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 1);
  });

  it('calls onRemoveItem when delete button is clicked', () => {
    const onRemoveItem = vi.fn();
    render(<CartDrawer isOpen={true} cartItems={mockItems} onRemoveItem={onRemoveItem} />);
    
    fireEvent.click(screen.getByTestId('delete-1'));
    expect(onRemoveItem).toHaveBeenCalledWith(1);
  });

  it('calls onCheckout when checkout button is clicked', () => {
    const onCheckout = vi.fn();
    render(<CartDrawer isOpen={true} cartItems={mockItems} onCheckout={onCheckout} />);
    const checkoutBtn = screen.getByRole('button', { name: /Proceed to Checkout/i });
    fireEvent.click(checkoutBtn);
    expect(onCheckout).toHaveBeenCalled();
  });
});
