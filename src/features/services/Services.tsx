import React from 'react';

interface ServiceItemProps {
    title: string;
    price: string;
    description: string;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ title, price, description }) => (
    <div style={{
        background: 'var(--color-secondary-light)',
        padding: '2rem',
        borderRadius: '4px',
        textAlign: 'center',
        transition: 'transform 0.3s ease',
        border: '1px solid #333'
    }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
        <div style={{ color: 'var(--color-primary)', fontSize: '2rem', marginBottom: '1rem' }}>✂</div>
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-primary)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>{price}</p>
        <p style={{ color: 'var(--color-text-muted)' }}>{description}</p>
    </div>
);

const Services: React.FC = () => {
    const services = [
        { title: "Classic Haircut", price: "$35", description: "Traditional scissor cut with hot towel finish." },
        { title: "Beard Trim", price: "$25", description: "Shape up and trim with razor lining." },
        { title: "Hot Towel Shave", price: "$40", description: "The ultimate relaxation with precise straight razor shave." },
        { title: "The Full Service", price: "$70", description: "Haircut, beard trim, and facial treatment." }
    ];

    return (
        <section id="services" className="section">
            <div className="container">
                <h2 className="section-title">Our <span>Services</span></h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((s, index) => (
                        <ServiceItem key={index} {...s} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
