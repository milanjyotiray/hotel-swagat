import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerGrid}`}>
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo}>
                        HOTEL <br /><span>SWAGAT</span>
                    </Link>
                    <p className={styles.description}>
                        Experience luxury and comfort. Premium stays, exquisite dining, and unforgettable memories await.
                    </p>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                    </div>
                </div>

                <div className={styles.links}>
                    <h3 className={styles.footerHeading}>Quick Links</h3>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/rooms">Rooms & Suites</Link></li>
                        <li><Link href="/restaurant">Restaurant</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className={styles.contact}>
                    <h3 className={styles.footerHeading}>Contact Us</h3>
                    <ul>
                        <li>
                            <MapPin size={18} className={styles.icon} />
                            <span>AC Dasgupta Road, Shri Rajat Gupta Marg, main town, Dhubri, Assam 783301</span>
                        </li>
                        <li>
                            <Phone size={18} className={styles.icon} />
                            <span>+91 XXXXX XXXXX</span>
                        </li>
                        <li>
                            <Mail size={18} className={styles.icon} />
                            <span>info@hotelswagat.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Hotel Swagat. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
