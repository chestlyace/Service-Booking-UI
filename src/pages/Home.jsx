import React from 'react';
import { useBooking } from '../context/BookingContext';
import ServiceCard from '../components/ServiceCard';
import { Sparkles, Wrench, BookOpen, Shovel, Droplets, Truck } from 'lucide-react';

const services = [
    {
        id: 'cleaning',
        name: 'Home Cleaning',
        description: 'Professional cleaning for your home.',
        icon: <Sparkles size={24} />
    },
    {
        id: 'repair',
        name: 'General Repairs',
        description: 'Fixing appliances and general maintenance.',
        icon: <Wrench size={24} />
    },
    {
        id: 'tutoring',
        name: 'Tutoring',
        description: 'Expert tutors for various subjects.',
        icon: <BookOpen size={24} />
    },
    {
        id: 'plumbing',
        name: 'Plumbing',
        description: 'Expert plumbing services.',
        icon: <Droplets size={24} />
    },
    {
        id: 'moving',
        name: 'Moving Help',
        description: 'Assistance with moving and packing.',
        icon: <Truck size={24} />
    },
];

const Home = () => {
    const { bookings } = useBooking();

    return (
        <div>
            <section className="mb-12" style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>Our Services</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {services.map(service => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </section>

            {bookings.length > 0 && (
                <section>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Your Bookings</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                        {bookings.map(booking => (
                            <div key={booking.id} className="card">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>{services.find(s => s.id === booking.service)?.name || booking.service}</h3>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', backgroundColor: 'var(--background)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>
                                        {new Date(booking.date).toLocaleDateString()}
                                    </span>
                                </div>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}><strong>Name:</strong> {booking.name}</p>
                                <p style={{ color: 'var(--text-muted)' }}><strong>Location:</strong> {booking.location}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;
