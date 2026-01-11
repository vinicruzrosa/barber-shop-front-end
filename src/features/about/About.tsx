import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="section" style={{ background: 'var(--color-secondary)' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <img
                        src="https://images.unsplash.com/photo-1503951914205-98c4346536af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Barber working"
                        style={{ width: '100%', borderRadius: '4px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)' }}
                    />
                </div>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <h2 className="section-title" style={{ textAlign: 'left' }}>About <span>Us</span></h2>
                    <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
                        Founded in 2024, BarberShop started with a simple mission: to bring back the lost art of traditional grooming services while providing a modern, comfortable atmosphere.
                    </p>
                    <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
                        Our barbers are masters of their craft, trained in both classic techniques and contemporary styles. Whether you want a timeless pompadour or a fresh fade, we have the skills to make it happen.
                    </p>
                    <a href="#contact" className="btn btn-outline">Learn More</a>
                </div>
            </div>
        </section>
    );
};

export default About;
