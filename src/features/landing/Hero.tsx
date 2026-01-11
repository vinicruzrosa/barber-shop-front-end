import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
    return (
        <section id="home" style={{
            height: '100vh',
            background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: 'var(--color-white)'
        }}>
            <div className="container fade-in">
                <h2 style={{ fontSize: '1.5rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '1rem', color: 'var(--color-primary)' }}>Premium Grooming</h2>
                <h1 style={{ fontSize: '5rem', marginBottom: '2rem', textTransform: 'uppercase' }}>Est. 2024</h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem', color: 'var(--color-text-muted)' }}>Experience the art of traditional barbering with a modern touch. We don't just cut hair, we craft styles.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/book" className="btn btn-primary">Book Appointment</Link>
                    <a href="#services" className="btn btn-outline">View Services</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
