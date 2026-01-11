import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ background: 'var(--color-black)', padding: '4rem 0', color: 'var(--color-text-muted)' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                <div>
                    <h3 style={{ color: 'var(--color-white)', marginBottom: '1.5rem' }}>BARBER<span className="text-gold">SHOP</span></h3>
                    <p>Elevating your style, one cut at a time.</p>
                </div>
                <div>
                    <h4 style={{ color: 'var(--color-white)', marginBottom: '1rem' }}>Hours</h4>
                    <p>Mon - Fri: 9am - 8pm</p>
                    <p>Saturday: 10am - 6pm</p>
                    <p>Sunday: Closed</p>
                </div>
                <div>
                    <h4 style={{ color: 'var(--color-white)', marginBottom: '1rem' }}>Contact</h4>
                    <p>123 Barber Street</p>
                    <p>Cityville, ST 12345</p>
                    <p>(555) 123-4567</p>
                </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '3rem', paddingTop: '1rem', borderTop: '1px solid #333' }}>
                <p>&copy; {new Date().getFullYear()} BarberShop. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
