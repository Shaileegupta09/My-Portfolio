import React from 'react';
import Navbar from "./sections/Navbar";
import Hero from './sections/Hero';
import About from './sections/About';

import Education from './sections/Education';
import Certification from './sections/Certification';
import Contact from './sections/Contact';
import Footer from './sections/Footer';



const App = () => {
  return (
    <div className='container mx-auto max-w-7xl'>
     <Navbar />
    <Hero />
    <About />
    <Education />

    <Certification />
    <Contact />
    <Footer />
    <section className="min-h-screen"/>
    <section className="min-h-screen"/>
    <section className="min-h-screen"/>
    <section className="min-h-screen"/>
    
    {/* projects */}
    {/* internships */}
   
   
    
    </div>
  );
};

export default App;
