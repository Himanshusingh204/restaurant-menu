/**
 * Contact.jsx — Contact & reservation page
 * Features: clickable phone, clickable Google Maps link, embedded map, contact form
 */
import { useState } from "react";
import { RESTAURANT_INFO } from "../constants.js";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <main className="page section">
      <div className="container">
        <div className="contact-grid">

          {/* ── LEFT: Info + Map ── */}
          <div className="contact-info">
            <span className="eyebrow">📞 Get in Touch</span>
            <h2>Visit Us or Call Ahead</h2>
            <p>Have a question about our menu or want to book a table? We're happy to help.</p>

            {/* Clickable phone number */}
            <div className="contact-detail">
              <h4>📞 Phone</h4>
              <a href={RESTAURANT_INFO.tel} style={{ color: "var(--text)", fontSize: "1.2rem", fontWeight: "600", textDecoration: "none" }}>
                {RESTAURANT_INFO.phone}
              </a>
            </div>

            {/* Clickable Google Maps address */}
            <div className="contact-detail">
              <h4>📍 Location</h4>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--red)", fontWeight: "600", textDecoration: "underline", display: "flex", alignItems: "center", gap: "6px" }}
              >
                {RESTAURANT_INFO.address}
                <span style={{ fontSize: "0.8rem" }}>↗</span>
              </a>
              <p style={{ marginTop: "4px", fontSize: "0.875rem" }}>Tap to open in Google Maps</p>
            </div>

            {/* Opening hours */}
            <div className="contact-detail">
              <h4>🕙 Hours</h4>
              <p style={{ color: "var(--text)" }}>{RESTAURANT_INFO.hours}</p>
            </div>

            {/* Embedded Google Map iframe */}
            <div style={{ marginTop: "24px", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border)", height: "220px" }}>
              <iframe
                title="Restaurant location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.6!2d73.0243!3d26.2789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418c5cc3c3b40d%3A0xae46527fe2f2e5b8!2sSardarpura%2C%20Jodhpur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ── RIGHT: Contact Form ── */}
          <form className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.5rem", marginBottom: "24px", color: "var(--text)" }}>
              Send Us a Message
            </h3>

            <div className="field">
              <label>Your Name</label>
              <input className="input" type="text" placeholder="Ramesh Kumar" required />
            </div>
            <div className="field">
              <label>Phone Number</label>
              <input className="input" type="tel" placeholder="+91 9876543210" required />
            </div>
            <div className="field">
              <label>Message</label>
              <textarea className="input" rows="5" placeholder="I'd like to book a table for 4 this Sunday…" required />
            </div>

            {sent
              ? (
                <div style={{ background: "rgba(76,175,80,0.1)", border: "1px solid rgba(76,175,80,0.3)", borderRadius: "10px", padding: "16px", textAlign: "center", color: "#4caf50", fontWeight: "600" }}>
                  ✓ Message sent! We'll call you shortly.
                </div>
              )
              : (
                <button className="btn-red" type="submit" style={{ width: "100%", padding: "14px", fontSize: "1rem" }}>
                  Send Message
                </button>
              )
            }
          </form>

        </div>
      </div>
    </main>
  );
}
