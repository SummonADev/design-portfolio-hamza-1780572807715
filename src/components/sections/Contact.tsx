import { useState } from 'react';
import { Send, Mail, MapPin, Clock } from 'lucide-react';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

const info = [
  { icon: Mail, label: 'Email', value: 'alex@example.com' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
  { icon: Clock, label: 'Timezone', value: 'PST (UTC-8)' },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1400);
  };

  const inputStyle = {
    background: 'rgba(108,99,255,0.06)',
    border: '1px solid rgba(108,99,255,0.2)',
    color: '#f0f0ff',
    borderRadius: '12px',
    padding: '12px 16px',
    width: '100%',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Get in Touch" title="Let's Work Together" />

        <div className="grid md:grid-cols-5 gap-12 mt-14">
          {/* Info column */}
          <div className="md:col-span-2 flex flex-col gap-8">
            <p className="text-base leading-relaxed" style={{ color: '#7070a0' }}>
              Have a project in mind or just want to chat? I'm always open to discussing new opportunities,
              collaborations, or interesting ideas.
            </p>

            <div className="flex flex-col gap-5">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.25)' }}
                  >
                    <Icon size={16} style={{ color: '#6c63ff' }} />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: '#505070' }}>{label}</p>
                    <p className="text-sm font-medium" style={{ color: '#d0d0f0' }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="p-5 rounded-2xl mt-2"
              style={{
                background: 'linear-gradient(135deg, rgba(108,99,255,0.12) 0%, rgba(255,101,132,0.08) 100%)',
                border: '1px solid rgba(108,99,255,0.2)',
              }}
            >
              <p className="text-sm font-semibold mb-1 text-white">Response Time</p>
              <p className="text-sm" style={{ color: '#7070a0' }}>I typically respond within 24 hours on weekdays.</p>
            </div>
          </div>

          {/* Form column */}
          <form
            className="md:col-span-3 flex flex-col gap-4"
            onSubmit={handleSubmit}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium" style={{ color: '#7070a0' }}>Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Alex Morgan"
                  required
                  style={inputStyle}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = 'rgba(108,99,255,0.6)'; }}
                  onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = 'rgba(108,99,255,0.2)'; }}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium" style={{ color: '#7070a0' }}>Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  required
                  style={inputStyle}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = 'rgba(108,99,255,0.6)'; }}
                  onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = 'rgba(108,99,255,0.2)'; }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium" style={{ color: '#7070a0' }}>Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                required
                style={inputStyle}
                onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = 'rgba(108,99,255,0.6)'; }}
                onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = 'rgba(108,99,255,0.2)'; }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium" style={{ color: '#7070a0' }}>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                rows={5}
                style={{ ...inputStyle, resize: 'vertical' as const }}
                onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(108,99,255,0.6)'; }}
                onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(108,99,255,0.2)'; }}
              />
            </div>

            {status === 'success' && (
              <div
                className="px-5 py-3 rounded-xl text-sm font-medium"
                style={{ background: 'rgba(67,233,123,0.12)', border: '1px solid rgba(67,233,123,0.3)', color: '#43e97b' }}
              >
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 glow-hover disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #6c63ff, #ff6584)' }}
            >
              {status === 'sending' ? (
                <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <Send size={15} />
              )}
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-2">
      <p
        className="text-sm font-semibold tracking-widest uppercase mb-2"
        style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace" }}
      >
        {eyebrow}
      </p>
      <h2 className="text-4xl md:text-5xl font-black">
        <span className="gradient-text">{title}</span>
      </h2>
    </div>
  );
}
