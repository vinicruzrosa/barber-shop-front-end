import { render, screen } from '@testing-library/react';
import Services from './Services';
import { describe, it, expect } from 'vitest';

describe('Services', () => {
    it('renders service items with prices', () => {
        render(<Services />);
        expect(screen.getByText('Classic Haircut')).toBeInTheDocument();
        expect(screen.getByText('$35')).toBeInTheDocument();
        expect(screen.getByText('Hot Towel Shave')).toBeInTheDocument();
        expect(screen.getByText('$40')).toBeInTheDocument();
    });
});
