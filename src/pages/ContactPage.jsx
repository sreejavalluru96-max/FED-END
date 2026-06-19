import React from 'react';
import ContactForm from '../components/ContactForm';

export default function ContactPage() {
  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <div style={{ maxWidth: 820, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <h1 className="section-title">Contact Us</h1>
            <p style={{ color: '#6B7280', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
              Have a suggestion for a new AI tool? Found an issue? Want to partner with us? We'd love to hear from you.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { icon: '📧', label: 'Email', value: 'hello@aihub.dev' },
                { icon: '🐦', label: 'Twitter', value: '@AIHubDev' },
                { icon: '💬', label: 'Discord', value: 'discord.gg/aihub' },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, background: '#E8E6FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 600 }}>{c.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#1A1B2E' }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 36, padding: '20px', background: '#F7F8FC', borderRadius: 12, border: '1px solid #E2E4F0' }}>
              <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.6 }}>
                <strong>🔧 React Demo Note:</strong> This form demonstrates both <strong>controlled components</strong> (name, email, category via useState) and <strong>uncontrolled components</strong> (message, file via useRef).
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #E2E4F0' }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}