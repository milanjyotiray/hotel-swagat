"use client";

import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import styles from "./page.module.css";
import { useCart } from "@/context/CartContext";

const ROOMS = [
    {
        id: "deluxe",
        name: "Deluxe Room",
        description: "Perfect for couples or solo travelers featuring modern amenities and city views.",
        price: "₹2,500 / night",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1500&auto=format&fit=crop",
        features: ["King Size Bed", "Free Wi-Fi", "Air Conditioning", "En-suite Bathroom"]
    },
    {
        id: "premium",
        name: "Premium Suite",
        description: "Spacious suite designed for maximum comfort with a dedicated living area.",
        price: "₹4,000 / night",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1500&auto=format&fit=crop",
        features: ["King Size Bed", "Living Room", "Mini Bar", "Premium Toiletries", "City View"]
    },
    {
        id: "family",
        name: "Family Suite",
        description: "Ideal for families, featuring two interconnected rooms and ample space.",
        price: "₹6,500 / night",
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1500&auto=format&fit=crop",
        features: ["2 Queen Beds", "Spacious Living Area", "Kitchenette", "2 Bathrooms"]
    }
];

export default function RoomsPage() {
    const { addToCart } = useCart();

    return (
        <>
            {/* Page Header */}
            <section className={styles.pageHeader}>
                <div className={`container ${styles.headerContent}`}>
                    <h1 className="animate-fade-in text-gradient">Rooms & Suites</h1>
                    <p className="animate-fade-in delay-100 text-secondary">
                        Experience unparalleled comfort and elegance. Choose from our handpicked selection of premium accommodations perfectly suited for every traveler.
                    </p>
                </div>
            </section>

            {/* Rooms Listing */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.roomsGrid}>
                        {ROOMS.map((room, idx) => (
                            <div key={room.id} className={`${styles.roomCard} animate-fade-in d-${(idx + 1) * 100}`}>
                                <div
                                    className={styles.roomImage}
                                    style={{ backgroundImage: `url(${room.image})` }}
                                >
                                    <div className={styles.priceTag}>{room.price}</div>
                                </div>

                                <div className={styles.roomContent}>
                                    <h2>{room.name}</h2>
                                    <p>{room.description}</p>

                                    <ul className={styles.featuresList}>
                                        {room.features.map((feature, i) => (
                                            <li key={i}>
                                                <Check size={16} className={styles.checkIcon} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className={styles.cardActions}>
                                        <button
                                            onClick={() => addToCart({ ...room, quantity: 1, adults: 2, children: 0 })}
                                            className="btn btn-primary"
                                            style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                                        >
                                            Add to Cart <ShoppingCart size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
