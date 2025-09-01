import React from 'react';

const Education = () => {
  const educationData = [
    {
      level: '10th Grade',
      school: 'Radiant Convent High School, Rajpur',
      percentage: '95%',
      year: '2020',
    },
    {
      level: '12th Grade',
      school: 'Saket International School, Anjad',
      percentage: '76.2%',
      year: '2022',
    },
    {
      level: 'University',
      school: 'Medicaps University, Indore',
      cgpa: '7.54/10',
      year: '2022 - Present',
    },
  ];

  return (
    <section
      id="education"
      className="relative py-24 text-gray-200"
      style={{
        backgroundImage: "url('/assets/starsky.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-80"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center text-white">Education</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold mb-2 text-indigo-400">{edu.level}</h3>
              <p className="text-gray-300 mb-1">
                <span className="font-semibold">School/College:</span> {edu.school}
              </p>
              {edu.percentage && (
                <p className="text-gray-300 mb-1">
                  <span className="font-semibold">Percentage:</span> {edu.percentage}
                </p>
              )}
              {edu.cgpa && (
                <p className="text-gray-300 mb-1">
                  <span className="font-semibold">CGPA:</span> {edu.cgpa}
                </p>
              )}
              <p className="text-gray-400 mt-2">
                <span className="font-semibold">Year:</span> {edu.year}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
