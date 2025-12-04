import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Calendar, PlusCircle } from 'lucide-react';

const Layout = () => {
    const location = useLocation();

    return (
        <div className="layout">
            <header className="header" style={{ borderBottom: '1px solid var(--border)', padding: '1rem 0', backgroundColor: 'var(--surface)', position: 'sticky', top: 0, zIndex: 10 }}>
                <div className="container flex justify-between items-center">
                    <Link to="/" className="logo flex items-center gap-2" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>
                        <Calendar size={24} />
                        <span>ServiceBook</span>
                    </Link>
                    <nav className="nav flex gap-4">
                        <Link
                            to="/"
                            className={`btn ${location.pathname === '/' ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ textDecoration: 'none' }}
                        >
                            <Home size={18} />
                            <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'inline' } }}>Home</span>
                        </Link>
                        <Link
                            to="/book"
                            className={`btn ${location.pathname === '/book' ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ textDecoration: 'none' }}
                        >
                            <PlusCircle size={18} />
                            <span>Book Now</span>
                        </Link>
                    </nav>
                </div>
            </header>
            <main className="main" style={{ padding: '2rem 0', minHeight: 'calc(100vh - 140px)' }}>
                <div className="container">
                    <Outlet />
                </div>
            </main>
            <footer className="footer" style={{ borderTop: '1px solid var(--border)', padding: '1.5rem 0', textAlign: 'center', color: 'var(--text-muted)', backgroundColor: 'var(--surface)' }}>
                <div className="container">
                </div>
            </footer>
        </div>
    );
};

export default Layout;
