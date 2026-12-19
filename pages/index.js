// pages/index.js
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import SpringleHomeLead from "../components/SpringleHomeLead";
import styles from "../styles/SpringleHome.module.css";
import Footer from "../components/Footer";

export default function Home() {
  // Consultation form state
  const [formStatus, setFormStatus] = useState(null);
  const [interest, setInterest] = useState("");
  const router = useRouter();
  const enquiry = router.query.enquiry;
  const enquiryTypes = { assessment: "Site fit assessment", rental: "Robot as a Service", purchase: "Outright purchase", support: "Springle Care and support" };

  useEffect(() => {
    if (typeof enquiry === "string" && ["assessment", "rental", "purchase", "support"].includes(enquiry)) setInterest(enquiry);
  }, [enquiry]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    const formData = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      email: e.target.email.value,
      org: e.target.org.value,
      location: e.target.location.value,
      description: [enquiryTypes[interest] ? `Enquiry type: ${enquiryTypes[interest]}` : "", e.target.description.value].filter(Boolean).join("\n\n"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormStatus("success");
        e.target.reset();
        setTimeout(() => setFormStatus(null), 5000);
      } else {
        setFormStatus("error");
      }
    } catch (err) {
      console.error("Enquiry request failed", err);
      setFormStatus("error");
    }
  };

  // Reusable styles
  const inputStyle = {
    padding: 10,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    background: "#fff",
    fontSize: "16px",
  };

  const teaserCard = {
    display: "block",
    background: "#fff",
    border: "1px solid #ece6da",
    borderRadius: 10,
    overflow: "hidden",
    textDecoration: "none",
    color: "inherit",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    transition: "transform 0.2s ease",
  };

 const thumbStyle = {
  width: "100%",
  height: 130,        // smaller than before
  objectFit: "contain", // keeps full logo visible
  background: "#fff",   // clean background
  padding: 10,          // spacing around the logo
  display: "block",
};

  return (
    <>
      <Head>
        <title>
          Hospitality & Commercial Cleaning Robots | Springle Robotics
        </title>
      
        <meta 
          name="google-site-verification" content="xykoYa-UTiM4zHZclG2a6iSMHoPkwS-Xd2odkWAO-pc" 
        />
        <meta
          name="description"
          content="Springle Robotics provides service robots across Australia including delivery robots, hospitality robots and cleaning robots. 
          Based in Sydney with flexible leasing and pilot programs."
        />
        <meta
          name="keywords"
          content="service robots Australia, delivery robots Australia, hospitality robots, robotics Sydney, robot waiter Sydney, cleaning robots Australia"
        />
        <meta property="og:title" content="Service Robots Australia – Springle Robotics" />
        <meta
          property="og:description"
          content="Managed delivery, dish clearance and commercial cleaning robots for hospitality and facilities teams."
        />
      </Head>

      <div id="top" className={styles.home}>
        <SpringleHomeLead />

        {/* Case Studies teaser */}
        <section
          id="case-studies"
          style={{ background: "#ffffff", padding: "48px 24px", scrollMarginTop: 92 }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ color: "#2E7D32", marginBottom: 18, fontSize: 28 }}>
              Case Studies
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              <a href="/case-studies/kikato-cafe" style={teaserCard}>
                <img src="/case-studies/kikato-thumb.jpg" alt="Robot waiter serving in Sydney cafe case study" style={thumbStyle} />
                <div style={{ padding: 12 }}>
                  <h3 style={{ margin: 0, color: "#2E7D32" }}>
                    Kikato in a CBD Coffee Lounge
                  </h3>
                  <p style={{ color: "#444", marginTop: 8 }}>
                    One-month pilot showing efficiency, customer approval, and sales growth.
                  </p>
                </div>
              </a>

              <a href="/case-studies/robot-ready" style={teaserCard}>
                <img src="/case-studies/robotready-thumb.jpg" alt="Robot-ready case study"   style={thumbStyle} />
                <div style={{ padding: 12 }}>
                  <h3 style={{ margin: 0, color: "#2E7D32" }}>
                    Getting a Restaurant “Robot-Ready”
                  </h3>
                  <p style={{ color: "#444", marginTop: 8 }}>
                    Smart layout tweaks helped Kikato integrate smoothly in a busy venue.
                  </p>
                </div>
              </a>

              <a href="/case-studies/slope" style={teaserCard}>
                <img src="/case-studies/slope-thumb.jpg" alt="Slope case study" style={thumbStyle} />
                <div style={{ padding: 12 }}>
                  <h3 style={{ margin: 0, color: "#2E7D32" }}>
                    Navigating Slopes with Kikato
                  </h3>
                  <p style={{ color: "#444", marginTop: 8 }}>
                    A venue adapted layout to handle a tricky 11-degree incline.
                  </p>
                </div>
              </a>
            </div>
            <div style={{ marginTop: 18, textAlign: "center" }}>
              <a
                href="/case-studies"
                style={{
                  padding: "10px 14px",
                  background: "#2E7D32",
                  color: "#fff",
                  borderRadius: 8,
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                View all case studies
              </a>
            </div>
          </div>
        </section>

      {/* Product Catalogue teaser section */}
        <section
          id="product-catalog"
          style={{
            background: "#faf6ee",
            padding: "48px 24px",
            scrollMarginTop: 92,
          }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "left" }}>
            <h2
              style={{
                color: "#2E7D32",
                marginBottom: 16,
                fontSize: 28,
              }}
            >
              Product Catalogue
            </h2>
            <p
              style={{
                color: "#444",
                fontSize: 17,
                marginBottom: 20,
                maxWidth: 800,
              }}
            >
              Discover our full range of Delivery, Promotional, and Cleaning Robots
              designed to enhance service and operations across industries.
            </p>
            <a
              href="/catalog"
              style={{
                display: "inline-block",
                background: "#2E7D32",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 600,
                transition: "background 0.3s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#256428";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#2E7D32";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Click here for our complete products list →
            </a>
          </div>
        </section>

      
        {/* Consultation */}
        <section
          id="consult"
          style={{ background: "#ffffff", padding: "48px 24px", scrollMarginTop: 92 }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ color: "#2E7D32", marginBottom: 12, fontSize: 28 }}>
              Tell us what you need
            </h2>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 560 }}>
              <label htmlFor="enquiry-type">What can we help with?</label>
              <select id="enquiry-type" name="enquiryType" value={interest} onChange={e => setInterest(e.target.value)} style={inputStyle} required>
                <option value="" disabled>Select an enquiry type</option>
                {Object.entries(enquiryTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <input name="name" aria-label="Name" placeholder="Name" required style={inputStyle} />
              <input name="phone" type="tel" aria-label="Phone" placeholder="Phone" required style={inputStyle} />
              <input name="email" aria-label="Email address" placeholder="Email address" type="email" required style={inputStyle} />
              <input name="org" aria-label="Organisation" placeholder="Org/Company name" style={inputStyle} />
              <input name="location" aria-label="Location" placeholder="Location" style={inputStyle} />
              <textarea name="description" aria-label="Tell us about your site" placeholder="Description" rows={5} style={inputStyle} />
              <button
                type="submit"
                disabled={formStatus === "sending"}
                style={{
                  padding: "10px 14px",
                  background: "#2E7D32",
                  color: "#fff",
                  borderRadius: 8,
                  fontWeight: 700,
                }}
              >
                {formStatus === "sending" ? "Sending..." : "Send"}
              </button>
              {formStatus === "success" && (
                <div role="status"
                  style={{
                    color: "#0f5132",
                    background: "#d1e7dd",
                    padding: "8px 12px",
                    borderRadius: 8,
                  }}
                >
                  Thanks — we received your enquiry.
                </div>
              )}
              {formStatus === "error" && (
                <div role="alert"
                  style={{
                    color: "#842029",
                    background: "#f8d7da",
                    padding: "8px 12px",
                    borderRadius: 8,
                  }}
                >
                  We couldn’t send your enquiry. Please try again or email info@springlerobotics.com.au.
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          style={{ background: "#ffffff", padding: "48px 24px", scrollMarginTop: 92 }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ color: "#2E7D32", marginBottom: 6, fontSize: 28 }}>
              Contact Us
            </h2>
            <div style={{ color: "#444", lineHeight: 1.8, fontSize: "18px" }}>
              <p>
                Email:{" "}
                <a href="mailto:Info@springlerobotics.com.au">
                  Info@springlerobotics.com.au
                </a>
              </p>
              <p>
                Phone: <a href="tel:+61422502660">+61-422502660</a>
              </p>
              <p>
                Instagram:{" "}
                <a
                  href="https://www.instagram.com/springlebots/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @springlebots
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Quick FAQs */}
        <section
          id="quick-faqs"
          style={{ background: "#faf6ee", padding: "36px 24px", scrollMarginTop: 92 }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={{ color: "#2E7D32", marginBottom: 12, fontSize: 28 }}>
              Quick FAQs
            </h2>
            <ol style={{ margin: 0, paddingLeft: 18, color: "#444", lineHeight: 1.7 }}>
              <li style={{ marginBottom: 10 }}>
                <strong>How much does a robot waiter cost in Sydney?</strong> Costs vary based on leasing plans and features
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Can I rent or buy a robot?</strong> Yes. We offer managed rental and outright purchase, or you can start with a site fit assessment.
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>How do delivery robots improve efficiency?</strong> They reduce manual workload and speed up service.
              </li>
            </ol>
            <div style={{ marginTop: 16 }}>
              <a
                href="/faqs"
                style={{
                  color: "#fff",
                  background: "#2E7D32",
                  padding: "10px 14px",
                  borderRadius: 8,
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                more questions...
              </a>
            </div>
          </div>
        </section>
      <Footer />
      </div>
    </>
  );
}
