import React, { createContext, useContext, useReducer } from 'react';

const BookingContext = createContext();

const initialState = {
    bookings: JSON.parse(localStorage.getItem('bookings')) || [],
};

const bookingReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_BOOKING':
            const newBookings = [action.payload, ...state.bookings];
            localStorage.setItem('bookings', JSON.stringify(newBookings));
            return { ...state, bookings: newBookings };
        default:
            return state;
    }
};

export const BookingProvider = ({ children }) => {
    const [state, dispatch] = useReducer(bookingReducer, initialState);

    const addBooking = (booking) => {
        dispatch({ type: 'ADD_BOOKING', payload: { ...booking, id: Date.now(), createdAt: new Date().toISOString() } });
    };

    return (
        <BookingContext.Provider value={{ bookings: state.bookings, addBooking }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
};
