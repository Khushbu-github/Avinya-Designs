import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, User, MessageSquare, Clock } from 'lucide-react';
import Interiors1 from '../assets/Interiors1.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const contactInfo = {
    primaryPhone: "+91 99001 92790",
    alternatePhone: "+91 6364451117",
    email: "contact@avinyadesigns.co.in",
    address: "#27, Subhash Chandra Bose Rd, Banashankari Stage II, Bendre Nagar, Bengaluru, Karnataka 560070",
    hours: "Mon - Sat: 10:00 AM - 7:00 PM"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const whatsappMessage = `*New Contact Form Submission*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Subject:* ${formData.subject}%0A%0A*Message:*%0A${formData.message}`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/919900192790?text=${whatsappMessage}`, '_blank');
    
    // Reset form
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-50/70 to-yellow-50 z-10" />
        <img 
          src={Interiors1} 
          alt="Contact Us" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-wider sm:tracking-widest text-gray-800 mb-3 sm:mb-4 uppercase">
            Contact Us
          </h1>
          <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-[#D29632] mx-auto"></div>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg mt-4 sm:mt-6 max-w-2xl mx-auto px-2">
            Let's bring your dream space to life. Get in touch with us today!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Contact Details Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12 md:mb-16">
            {/* Primary Phone */}
            <div className="bg-gradient-to-br from-[#64A064]/10 to-transparent border-2 border-[#64A064]/30 rounded-xl p-5 sm:p-6 hover:border-[#64A064] transition-all duration-300 hover:scale-105 group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#64A064] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 text-center">Primary Phone</h3>
              <a 
                href={`tel:${contactInfo.primaryPhone}`}
                className="text-gray-700 hover:text-[#64A064] transition-colors text-center block text-base sm:text-lg font-medium"
              >
                {contactInfo.primaryPhone}
              </a>
            </div>

            {/* Email */}
            <div className="bg-gradient-to-br from-[#D29632]/10 to-transparent border-2 border-[#D29632]/30 rounded-xl p-5 sm:p-6 hover:border-[#D29632] transition-all duration-300 hover:scale-105 group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#D29632] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 text-center">Email Address</h3>
              <a 
                href={`mailto:${contactInfo.email}`}
                className="text-gray-700 hover:text-[#D29632] transition-colors text-center block text-xs sm:text-sm font-medium break-all px-2"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Alternate Phone */}
            <div className="bg-gradient-to-br from-[#64A064]/10 to-transparent border-2 border-[#64A064]/30 rounded-xl p-5 sm:p-6 hover:border-[#64A064] transition-all duration-300 hover:scale-105 group sm:col-span-2 md:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#64A064] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 text-center">Alternate Phone</h3>
              <a 
                href={`tel:${contactInfo.alternatePhone}`}
                className="text-gray-700 hover:text-[#64A064] transition-colors text-center block text-base sm:text-lg font-medium"
              >
                {contactInfo.alternatePhone}
              </a>
            </div>
          </div>

          {/* Contact Form and Info Section */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12 md:mb-16">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-white via-[#64A064]/5 to-[#D29632]/5 rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-[#64A064]/30 shadow-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-5 sm:mb-6 tracking-wide">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 transition-colors ${focusedField === 'name' ? 'text-[#64A064]' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-white border-2 border-gray-300 rounded-lg px-10 sm:px-12 py-2.5 sm:py-3 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:border-[#64A064] focus:outline-none transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 transition-colors ${focusedField === 'email' ? 'text-[#64A064]' : 'text-gray-400'}`} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-white border-2 border-gray-300 rounded-lg px-10 sm:px-12 py-2.5 sm:py-3 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:border-[#64A064] focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 transition-colors ${focusedField === 'phone' ? 'text-[#64A064]' : 'text-gray-400'}`} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-white border-2 border-gray-300 rounded-lg px-10 sm:px-12 py-2.5 sm:py-3 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:border-[#64A064] focus:outline-none transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Subject *
                  </label>
                  <div className="relative">
                    <MessageSquare className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 transition-colors ${focusedField === 'subject' ? 'text-[#64A064]' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full bg-white border-2 border-gray-300 rounded-lg px-10 sm:px-12 py-2.5 sm:py-3 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:border-[#64A064] focus:outline-none transition-colors"
                      placeholder="How can we help you?"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-700 mb-2 text-xs sm:text-sm font-medium">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows="4"
                    className={`w-full bg-white border-2 border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition-colors resize-none ${focusedField === 'message' ? 'border-[#64A064]' : ''}`}
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#64A064] hover:bg-[#64A064]/80 text-white py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[#64A064]/50 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4 sm:mb-6 tracking-wide">
                  Contact Information
                </h2>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                  Have questions about our services? Want to discuss your project? Feel free to reach out to us through any of these channels. Our team is ready to assist you!
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3 sm:gap-4 bg-gradient-to-br from-[#64A064]/10 to-transparent border-2 border-[#64A064]/30 rounded-xl p-5 sm:p-6 hover:border-[#64A064] transition-all duration-300">
                <div className="bg-[#64A064] p-2.5 sm:p-3 rounded-full flex-shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-[#D29632] font-semibold mb-2 text-base sm:text-lg">Visit Our Showroom</h3>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{contactInfo.address}</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3 sm:gap-4 bg-gradient-to-br from-[#D29632]/10 to-transparent border-2 border-[#D29632]/30 rounded-xl p-5 sm:p-6 hover:border-[#D29632] transition-all duration-300">
                <div className="bg-[#D29632] p-2.5 sm:p-3 rounded-full flex-shrink-0">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-[#D29632] font-semibold mb-2 text-base sm:text-lg">Working Hours</h3>
                  <p className="text-gray-700 text-xs sm:text-sm">{contactInfo.hours}</p>
                  <p className="text-gray-600 text-[10px] sm:text-xs mt-1">Sunday: Closed</p>
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Quick Contact</h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <a
                    href={`tel:${contactInfo.primaryPhone}`}
                    className="bg-[#64A064] hover:bg-[#64A064]/80 text-white py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg text-center"
                  >
                    Call Now
                  </a>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="bg-[#D29632] hover:bg-[#D29632]/80 text-white py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg text-center"
                  >
                    Email Us
                  </a>
                </div>
                <a
                  href="https://wa.me/919900192790"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-green-600 hover:bg-green-700 text-white py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg text-center"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-[#64A064]/10 via-[#D29632]/10 to-[#64A064]/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-[#64A064]/30 text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-5 sm:mb-6 max-w-2xl mx-auto px-2">
              Schedule a free consultation with our design experts and let's create something extraordinary together!
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
              <a
                href={`tel:${contactInfo.primaryPhone}`}
                className="inline-flex items-center gap-2 bg-[#D29632] hover:bg-[#D29632]/80 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;