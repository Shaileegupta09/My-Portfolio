import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show toast
    setShowToast(true);

    // Hide toast after 3 seconds
    setTimeout(() => setShowToast(false), 3000);

    // Open mail client
    window.location.href = `mailto:shaileegupta2912@gmail.com?subject=Portfolio%20Contact&body=Name:%20${formData.name}%0AEmail:%20${formData.email}%0A%0A${formData.message}`;

    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative py-24 text-gray-200"
      style={{
        backgroundImage: "url('/assets/space.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-80"></div>

      {/* Toast notification */}
      {showToast && (
        <div className="fixed top-5 right-5 bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg animate-slideIn z-50">
          Your message has been sent!
        </div>
      )}

      <div className="relative max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center text-white">Contact Me</h2>

        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-xl space-y-6"
        >
          <div className="flex flex-col">
            <label className="mb-2 text-gray-300 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-gray-300 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-gray-300 font-semibold">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
              className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-indigo-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg shadow-md transition-colors duration-300"
          >
            Send Message
          </button>

          <p className="text-gray-400 text-center mt-4">
            Or email me directly at{' '}
            <a
              href="mailto:shaileegupta2912@gmail.com"
              className="text-indigo-400 hover:underline"
            >
              shaileegupta2912@gmail.com
            </a>
          </p>
        </form>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes slideIn {
          0% { transform: translateX(100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Contact;
