import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import Modal from './Modal';
import { Calendar, MapPin, User, Briefcase } from 'lucide-react';

const services = [
    { id: 'cleaning', name: 'Home Cleaning' },
    { id: 'repair', name: 'General Repairs' },
    { id: 'tutoring', name: 'Tutoring' },
    { id: 'plumbing', name: 'Plumbing' },
    { id: 'moving', name: 'Moving Help' },
];

const BookingForm = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { addBooking } = useBooking();
    const preselectedService = searchParams.get('service') || '';

    const [formData, setFormData] = useState({
        name: '',
        service: preselectedService,
        date: '',
        location: '',
    });

    const [errors, setErrors] = useState({});
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (preselectedService) {
            setFormData(prev => ({ ...prev, service: preselectedService }));
        }
    }, [preselectedService]);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.service) newErrors.service = 'Service is required';
        if (!formData.date) newErrors.date = 'Date is required';
        if (!formData.location.trim()) newErrors.location = 'Location is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            addBooking(formData);
            setShowModal(true);
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        navigate('/');
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="card" style={{ maxWidth: '32rem', margin: '0 auto', padding: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'left' }}>Finish booking</h2>

                <div className="input-container">
                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder=" "
                    />
                    <label htmlFor="name">Full Name</label>
                </div>
                {errors.name && <span className="error-text">{errors.name}</span>}

                <div className="input-container">
                    <select
                        id="service"
                        value={formData.service}
                        onChange={e => setFormData({ ...formData, service: e.target.value })}
                    >
                        <option value="" disabled></option>
                        {services.map(s => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                    </select>
                    <label htmlFor="service">Service Type</label>
                </div>
                {errors.service && <span className="error-text">{errors.service}</span>}

                <div className="input-container">
                    <input
                        type="date"
                        id="date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                    />
                    <label htmlFor="date">Date</label>
                </div>
                {errors.date && <span className="error-text">{errors.date}</span>}

                <div className="input-container">
                    <input
                        type="text"
                        id="location"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        placeholder=" "
                    />
                    <label htmlFor="location">Location</label>
                </div>
                {errors.location && <span className="error-text">{errors.location}</span>}

                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                    By selecting <strong>Agree and continue</strong>, I agree to the Terms of Service, Payments Terms of Service and Anti-Discrimination Policy, and acknowledge the Privacy Policy.
                </p>

                <button type="submit" className="btn btn-primary btn-full" style={{ fontSize: '1.125rem' }}>
                    Agree and continue
                </button>
            </form>

            <Modal
                isOpen={showModal}
                onClose={handleCloseModal}
                title="Booking Confirmed!"
                message={`Thank you, ${formData.name}. Your ${services.find(s => s.id === formData.service)?.name} service has been booked for ${formData.date}.`}
            />
        </>
    );
};

export default BookingForm;
