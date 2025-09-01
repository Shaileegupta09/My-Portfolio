import React from 'react';

const Certification = () => {
  const certifications = [
    {
      title: 'Data Analytics & Visualization - Accenture',
      pdf: '/assets/certificates/Accenture Certificate.pdf',
    },
    {
      title: 'Cloud Platform - Verizon Communications',
      pdf: '/assets/certificates/Verizon Certificate.pdf',
    },
    {
      title: 'CCNA Course - Cisco Networking Academy',
      pdf: '/assets/certificates/merged CCNA Certificates.pdf',
    },
    // Add more certifications here
  ];

  return (
    <section
      id="certifications"
      className="relative py-24 text-gray-200"
      style={{
        backgroundImage: "url('/assets/starfield.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-80"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center text-white">Certifications</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.8)] transition-transform duration-300 cursor-pointer overflow-hidden group"
              onClick={() => window.open(cert.pdf, '_blank')}
            >
              {/* Animated star */}
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-400 rounded-full animate-ping opacity-70"></span>

              <h3 className="text-xl font-semibold mb-2 text-indigo-400 group-hover:text-indigo-300">{cert.title}</h3>
              <p className="text-gray-400 mt-2">Click to view certificate</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certification;
