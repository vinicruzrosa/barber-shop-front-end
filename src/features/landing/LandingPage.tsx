import React from 'react';
import Hero from './Hero';
import Services from '../services/Services';
import About from '../about/About';

const LandingPage: React.FC = () => {
    return (
        <>
            <Hero />
            <Services />
            <About />
        </>
    );
};

export default LandingPage;
