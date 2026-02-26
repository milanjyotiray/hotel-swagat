"use client";

import { useState, useEffect } from "react";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import styles from "./page.module.css";
import { useCart } from "@/context/CartContext";

export default function ContactPage() {
    const { cart } = useCart();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        dates: "",
        message: ""
    });

    useEffect(() => {
        if (cart.length > 0) {
            const bookingDetails = cart.map(item =>
                `${item.quantity}x ${item.name} (${item.adults} Adults, ${item.children} Children)`
            ).join("\n- ");

            setFormData(prev => ({
                ...prev,
                subject: "Room Booking",
                message: prev.message === "" ? `I would like to request a booking for:\n- ${bookingDetails}` : prev.message
            }));
        }
    }, [cart]);

    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", dates: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        } finally {
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <>
            <section className={styles.contactHeader}>
                <div className="container">
                    <h1 className="animate-fade-in text-gradient">Get in Touch</h1>
                    <p className="animate-fade-in delay-100 text-secondary">
                        We are here to assist you with your bookings, event planning, and any special requests.
                    </p>
                </div>
            </section>

            <section className={styles.contactSection}>
                <div className={`container ${styles.contactGrid}`}>
                    {/* Info Side */}
                    <div className={`${styles.contactInfo} animate-fade-in delay-200`}>
                        <h2>Contact Information</h2>
                        <p>Reach out to us directly or drop by to experience our hospitality firsthand.</p>

                        <div className={styles.infoCards}>
                            <div className={styles.infoCard}>
                                <div className={styles.iconBox}><MapPin /></div>
                                <div>
                                    <h3>Our Address</h3>
                                    <p>AC Dasgupta Road, Shri Rajat Gupta Marg<br />main town, Dhubri, Assam 783301</p>
                                </div>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.iconBox}><Phone /></div>
                                <div>
                                    <h3>Phone Number</h3>
                                    <p>+91 XXXXX XXXXX<br />+91 XXXXX XXXXX</p>
                                </div>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.iconBox}><Mail /></div>
                                <div>
                                    <h3>Email Address</h3>
                                    <p>info@hotelswagat.com<br />bookings@hotelswagat.com</p>
                                </div>
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.iconBox}><Clock /></div>
                                <div>
                                    <h3>Hours</h3>
                                    <p>Reception: 24/7 Support<br />Restaurant: 7:00 AM - 11:00 PM</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className={styles.mapContainer}>
                            <iframe
                                src="https://maps.google.com/maps?q=Hotel+Swagat,+AC+Dasgupta+Road,+Shri+Rajat+Gupta+Marg,+main+town,+Dhubri,+Assam+783301&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                title="Google Maps Location for Hotel Swagat"
                            ></iframe>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className={`${styles.formContainer} animate-fade-in delay-300`}>
                        <h2>Send a Message</h2>
                        <form onSubmit={handleSubmit} className={styles.contactForm}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 99999 99999"
                                    />
                                </div>
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="subject">Inquiry Type</label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                    >
                                        <option value="General Inquiry">General Inquiry</option>
                                        <option value="Room Booking">Room Booking</option>
                                        <option value="Restaurant Reservation">Restaurant Reservation</option>
                                        <option value="Events">Events & Banquets</option>
                                    </select>
                                </div>

                                {formData.subject === "Room Booking" && (
                                    <div className={styles.formGroup}>
                                        <label htmlFor="dates">Proposed Dates</label>
                                        <input
                                            type="text"
                                            id="dates"
                                            name="dates"
                                            value={formData.dates}
                                            onChange={handleChange}
                                            placeholder="e.g., Oct 15 - Oct 18"
                                        />
                                    </div>
                                )}
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className={`btn btn-primary ${styles.submitBtn}`}
                                disabled={status === "submitting"}
                            >
                                {status === "submitting" ? (
                                    "Sending..."
                                ) : (
                                    <>Send Message <Send size={18} /></>
                                )}
                            </button>

                            {status === "success" && (
                                <div className={styles.successMsg}>
                                    Thank you! Your message has been sent successfully. We will get back to you shortly.
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
