import React from 'react';
import { CheckCircle, X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, message }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2" style={{ color: 'var(--success)' }}>
                        <CheckCircle size={24} />
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{title}</h2>
                    </div>
                    <button onClick={onClose} className="btn btn-secondary" style={{ padding: '0.25rem', border: 'none' }}>
                        <X size={20} />
                    </button>
                </div>
                <p style={{ marginBottom: '1.5rem' }}>{message}</p>
                <button onClick={onClose} className="btn btn-primary btn-full">
                    Close
                </button>
            </div>
        </div>
    );
};

export default Modal;
