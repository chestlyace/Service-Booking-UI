import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ service }) => {
    return (
        <div className="card flex flex-col justify-between h-full">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div style={{ color: 'var(--text-main)' }}>
                        {service.icon}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{service.name}</h3>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>{service.description}</p>
            </div>
            <Link
                to={`/book?service=${service.id}`}
                className="btn btn-secondary"
                style={{ textDecoration: 'none', width: '100%', justifyContent: 'space-between', border: '1px solid var(--text-main)' }}
            >
                Book Now
                <ArrowRight size={16} />
            </Link>
        </div>
    );
};

export default ServiceCard;
