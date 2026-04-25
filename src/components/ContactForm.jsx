import { useState } from 'react';

const initialState = { name: '', email: '', message: '' };

function ContactForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (result.success) {
        setStatus({ type: 'success', message: 'Inquiry submitted successfully!' });
        setFormData(initialState);
      } else {
        setStatus({ type: 'error', message: 'There was an issue submitting the form.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Unable to reach the server. Please try again.' });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="6"
          placeholder="Tell us about your project"
          required
        />
      </label>

      {status && (
        <div className={`status-message ${status.type}`}>{status.message}</div>
      )}

      <button className="btn-secondary" type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}

export default ContactForm;
