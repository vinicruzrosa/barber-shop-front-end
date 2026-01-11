import React, { useState } from 'react';

const BookingForm: React.FC = () => {
    const [service, setService] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ service, date, time });
        alert('Booking submitted (check console)');
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Service</label>
                <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem' }}
                    required
                >
                    <option value="">Select a service</option>
                    <option value="haircut">Haircut</option>
                    <option value="beard">Beard Trim</option>
                    <option value="combo">Full Combo</option>
                </select>
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Date</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem' }}
                    required
                />
            </div>
            <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Time</label>
                <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem' }}
                    required
                />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                Confirm Booking
            </button>
        </form>
    );
};

export default BookingForm;
