import React, { useState } from 'react';
import Layout from '../layouts/Layout';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Form Submitted:', formData);
    // Message submit hone ke baad reset karne ke liye
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      title: 'Our Location',
      detail: '123 Food Street, Tasty City, FC 45678',
      icon: '📍',
    },
    {
      title: 'Phone Number',
      detail: '+1 (555) 000-1234',
      icon: '📞',
    },
    {
      title: 'Email Address',
      detail: 'support@foodapp.com',
      icon: '✉️',
    },
    {
      title: 'Working Hours',
      detail: 'Mon - Sun: 10:00 AM - 11:00 PM',
      icon: '🕒',
    },
  ];

  return (
    <Layout>

    <div className="w-full bg-gray-50/50 px-4 py-8 md:px-8 md:py-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Section */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Contact Us</h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            Have a question, feedback, or need help with your order? Send us a message or reach out using the info below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left - Contact Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex items-start gap-4"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-md text-xl shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{info.title}</h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{info.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Contact Form */}
          <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-lg border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Send Us A Message</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-semibold py-3 px-4 rounded transition duration-150"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
    </Layout>
  );
};

export default Contact;