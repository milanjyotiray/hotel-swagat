"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import styles from "./Navbar.module.css";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cart, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    HOTEL <br /><span>SWAGAT</span>
                </Link>

                <nav className={`${styles.navLinks} ${isMobileMenuOpen ? styles.mobileOpen : ""}`}>
                    <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <Link href="/rooms" onClick={() => setIsMobileMenuOpen(false)}>Rooms & Suites</Link>
                    <Link href="/restaurant" onClick={() => setIsMobileMenuOpen(false)}>Dining</Link>
                    <Link href="/contact" className="btn btn-primary" onClick={() => setIsMobileMenuOpen(false)}>
                        Book Now
                    </Link>
                    <button
                        className={styles.cartIcon}
                        onClick={() => {
                            setIsCartOpen(true);
                            setIsMobileMenuOpen(false);
                        }}
                        aria-label="Open cart"
                    >
                        <ShoppingBag size={24} />
                        {cart.length > 0 && <span className={styles.cartBadge}>{cart.length}</span>}
                    </button>
                </nav>

                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
}
