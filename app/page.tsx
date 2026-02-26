"use client";

import Link from "next/link";
import { ArrowRight, Star, Coffee, Wifi, Car, Utensils } from "lucide-react";
import styles from "./page.module.css";
import { useEffect, useRef } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBg} ref={heroRef}>
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className={`${styles.badge} animate-fade-in`}>Welcome to Bolpur</span>
          <h1 className={`${styles.title} animate-fade-in delay-100`}>
            Experience <span className="text-gradient">Luxury</span><br />
            Like Never Before
          </h1>
          <p className={`${styles.subtitle} animate-fade-in delay-200`}>
            Discover the perfect blend of modern comfort and traditional hospitality at Hotel Swagat.
          </p>
          <div className={`${styles.heroActions} animate-fade-in delay-300`}>
            <Link href="/rooms" className="btn btn-primary">
              Explore Rooms
            </Link>
            <Link href="/restaurant" className="btn btn-outline">
              Dining Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.section}>
        <div className={`container ${styles.aboutGrid}`}>
          <div className={styles.aboutImageWrapper}>
            <div className={styles.aboutImagePlaceholder}>
              {/* Image mapping goes here */}
              <div className={styles.decorativeSquare}></div>
            </div>
          </div>
          <div className={styles.aboutContent}>
            <h2 className={styles.sectionTitle}>
              A Heritage of <span className="text-gradient">Hospitality</span>
            </h2>
            <p className={styles.textLead}>
              Located in the heart of the city, Hotel Swagat is your serene getaway. We pride ourselves on offering an oasis of calm, exceptional culinary experiences, and rooms designed for absolute relaxation.
            </p>
            <p className={styles.textRegular}>
              Whether you are here to explore the vibrant surroundings of Shantiniketan or simply to unwind, our dedicated team ensures every moment of your stay is memorable and tailored to your desires.
            </p>
            <Link href="/about" className={styles.textLink}>
              Read Our Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights/Amenities Section */}
      <section className={`${styles.section} ${styles.bgDark}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Premium Amenities</h2>
            <p className={styles.textRegular}>Everything you need for a perfect stay</p>
          </div>

          <div className={styles.amenitiesGrid}>
            {[
              { icon: <Coffee size={32} />, title: "Breakfast Included", desc: "Start your day with a rich spread" },
              { icon: <Wifi size={32} />, title: "Free High-Speed Wi-Fi", desc: "Stay connected anywhere" },
              { icon: <Utensils size={32} />, title: "In-House Restaurant", desc: "Authentic multi-cuisine dining" },
              { icon: <Car size={32} />, title: "Private Parking", desc: "Secure and complimentary" },
            ].map((item, i) => (
              <div key={i} className={styles.amenityCard}>
                <div className={styles.iconWrapper}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Booking CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <h2>Ready for an unforgettable stay?</h2>
            <p>Book directly with us to get the best rates and exclusive perks.</p>
            <Link href="/contact" className="btn btn-primary">
              Book Your Stay Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
