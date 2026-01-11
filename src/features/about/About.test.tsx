import { render, screen } from '@testing-library/react';
import About from './About';
import { describe, it, expect } from 'vitest';

describe('About', () => {
    it('renders about section', () => {
        render(<About />);
        expect(screen.getByText(/About/i)).toBeInTheDocument();
        expect(screen.getByText(/Us/i)).toBeInTheDocument();
        expect(screen.getByText(/Founded in 2024/i)).toBeInTheDocument();
    });
});
