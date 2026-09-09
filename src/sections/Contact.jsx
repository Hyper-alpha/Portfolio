import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import AnimatedCard from '../components/AnimatedCard';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in your name, email, and message.');
      return;
    }

    setStatus('Sending your message...');

    try {
      const response = await fetch('https://formspree.io/f/xaeyaorg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Portfolio Contact Form',
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus("✓ Message sent successfully! I'll get back to you soon.");
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('Error sending message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('Error sending message. Please check your connection and try again.');
    }
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Contact" title="Let’s build something meaningful together" description="Whether it’s an AI product, a web platform, or a unique idea, I’d love to hear about it." />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedCard className="p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Get in touch</h3>
            <div className="mt-6 space-y-4 text-slate-600">
              <a href="mailto:niteshguptacje@gmail.com" className="flex items-center gap-3 transition hover:text-sky-700"><FaEnvelope className="text-sky-700" /> <span>niteshguptacje@gmail.com</span></a>
              <a href="https://www.linkedin.com/in/nitesh-gupta-cje/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-sky-700"><FaLinkedin className="text-sky-700" /> <span>linkedin.com/in/nitesh-gupta-cje/</span></a>
              <a href="https://github.com/Hyper-alpha" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-sky-700"><FaGithub className="text-sky-700" /> <span>github.com/Hyper-alpha</span></a>
              <div className="flex items-center gap-3"><FaMapMarkerAlt className="text-sky-700" /> <span>India</span></div>
            </div>
          </AnimatedCard>

          <AnimatedCard className="p-8 border-sky-100" delay={0.08}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" value={formData.name} onChange={handleChange} required className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none ring-0" placeholder="Name" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none ring-0" placeholder="Email" />
              </div>
              <input name="subject" value={formData.subject} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none ring-0" placeholder="Subject" />
              <textarea name="message" value={formData.message} onChange={handleChange} rows="6" required className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none ring-0" placeholder="Message" />
              {status && <p className="text-sm text-sky-700">{status}</p>}
              <motion.button type="submit" whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 px-6 py-3 font-medium text-white">Send Message</motion.button>
            </form>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}

export default Contact;
