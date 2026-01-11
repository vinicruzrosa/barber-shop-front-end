import React from 'react';
import BookingForm from './components/BookingForm';

const BookingPage: React.FC = () => {
    return (
        <section style={{ padding: '8rem 0 4rem', backgroundColor: 'var(--color-background)', minHeight: '80vh' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Book Your <span style={{ color: 'var(--color-primary)' }}>Appointment</span></h2>
                    <p style={{ color: '#ccc' }}>Select your preferred service and time.</p>
                </div>
                <BookingForm />
            </div>
        </section>
    );
};

export default BookingPage;
