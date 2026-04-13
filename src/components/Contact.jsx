import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const clearForm = () => {
    setFormData({ name: '', email: '', message: '' });
  };

  const handleSendMessage = () => {
    const emailBody = `Hi Unnati,

I'd like to discuss a project with you.

---
Name: ${formData.name || '[Not provided]'}
Email: ${formData.email || '[Not provided]'}
Message: ${formData.message || '[Not provided]'}

Best regards,
${formData.name || 'Visitor'}`;

    const mailtoLink = `https://mail.google.com/mail/?view=cm&to=thakurunnati794@gmail.com&su=Project%20Inquiry&body=${encodeURIComponent(emailBody)}`;

    window.open(mailtoLink, '_blank'); 
    clearForm();
  };

  return (
    <section id="contact" className="py-32 px-8 bg-surface-lowest">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-8xl leading-[0.9] mb-8">
            Get in<br/>
            <span className="italic text-primary">touch</span>
          </h2>
          <p className="text-on-surface-variant text-xl mb-12 max-w-sm font-serif">
            Have a vision for a high-performance application? Let's build it together.
          </p>
        </div>
        
        <form className="space-y-12">
          <div className="space-y-2 group">
            <label className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">Name</label>
            <input 
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              type="text" 
              placeholder="Your Name"
              className="w-full bg-transparent border-b border-outline-variant py-4 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-on-surface/20"
            />
          </div>
          
          <div className="space-y-2 group">
            <label className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">Email</label>
            <input 
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              type="email" 
              placeholder="Your Email"
              className="w-full bg-transparent border-b border-outline-variant py-4 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-on-surface/20"
            />
          </div>
          
          <div className="space-y-2 group">
            <label className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">Message</label>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows={4}
              placeholder="Tell me about your project"
              className="w-full bg-transparent border-b border-outline-variant py-4 focus:outline-none focus:border-primary transition-colors text-lg placeholder:text-on-surface/20 resize-none"
            />
          </div>
          
          <button
            type="button"
            onClick={handleSendMessage}
            className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 rounded-full font-bold tracking-[0.2em] text-[10px] hover:scale-[1.02] active:scale-[0.98] transition-all inline-block"
          >
            SEND MESSAGE
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;