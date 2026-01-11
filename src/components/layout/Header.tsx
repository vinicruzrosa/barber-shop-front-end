import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            backgroundColor: scrolled ? 'var(--color-secondary)' : 'transparent',
            padding: scrolled ? '1rem 0' : '2rem 0',
            transition: 'all 0.3s ease',
            boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.3)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)', letterSpacing: '2px', textDecoration: 'none' }}>
                    BARBER<span style={{ color: 'var(--color-white)' }}>SHOP</span>
                </Link>
                <nav>
                    <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                        <li>
                            {isHome ? (
                                <a href="#home" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">HOME</a>
                            ) : (
                                <Link to="/" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">HOME</Link>
                            )}
                        </li>
                        <li>
                            {isHome ? (
                                <a href="#services" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">SERVICES</a>
                            ) : (
                                <Link to="/#services" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">SERVICES</Link>
                            )}
                        </li>
                        <li>
                            {isHome ? (
                                <a href="#about" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">ABOUT</a>
                            ) : (
                                <Link to="/#about" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">ABOUT</Link>
                            )}
                        </li>
                        <li>
                            {isHome ? (
                                <a href="#contact" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">CONTACT</a>
                            ) : (
                                <Link to="/#contact" style={{ color: 'var(--color-white)', fontWeight: 500, transition: 'color 0.2s' }} className="nav-link">CONTACT</Link>
                            )}
                        </li>
                    </ul>
                </nav>
                <Link to="/book" className="btn btn-primary">BOOK NOW</Link>
            </div>
        </header>
    );
};

export default Header;
