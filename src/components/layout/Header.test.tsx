import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Header from './Header';
import { vi, describe, it, expect } from 'vitest';

describe('Header', () => {
    it('renders navigation links', () => {
        render(<Header />);
        expect(screen.getByText('BARBER')).toBeInTheDocument();
        expect(screen.getByText('SHOP')).toBeInTheDocument();
        expect(screen.getByText('HOME')).toBeInTheDocument();
        expect(screen.getByText('SERVICES')).toBeInTheDocument();
    });

    it('updates style on scroll', async () => {
        render(<Header />);
        const header = screen.getByRole('banner');

        // Initial state
        expect(header).toHaveStyle({ padding: '2rem 0' });

        // Scroll down
        Object.defineProperty(window, 'scrollY', { value: 100, writable: true, configurable: true });
        fireEvent.scroll(window);

        // Expect change
        await waitFor(() => {
            expect(header).toHaveStyle({ padding: '1rem 0' });
        });
    });
});
