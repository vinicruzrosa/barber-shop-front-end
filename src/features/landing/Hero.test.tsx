import { render, screen } from '@testing-library/react';
import Hero from './Hero';
import { describe, it, expect } from 'vitest';

describe('Hero', () => {
    it('renders main heading and buttons', () => {
        render(<Hero />);
        expect(screen.getByText('Premium Grooming')).toBeInTheDocument();
        expect(screen.getByText('Est. 2024')).toBeInTheDocument();
        expect(screen.getByText('Book Appointment')).toBeInTheDocument();
        expect(screen.getByText('View Services')).toBeInTheDocument();
    });
});
