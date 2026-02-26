"use client";

import { X, ShoppingBag, Trash2, Plus, Minus, User, Baby, BedDouble } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import styles from "./Cart.module.css";

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            <div
                className={styles.overlay}
                onClick={() => setIsCartOpen(false)}
                aria-label="Close Cart"
            />
            <div className={`${styles.sidebar} ${isCartOpen ? styles.open : ""}`}>
                <div className={styles.header}>
                    <h2>Your Booking Cart <ShoppingBag size={20} /></h2>
                    <button onClick={() => setIsCartOpen(false)} className={styles.closeBtn}>
                        <X size={24} />
                    </button>
                </div>

                <div className={styles.itemsList}>
                    {cart.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>Your cart is empty.</p>
                            <button
                                className="btn btn-outline"
                                onClick={() => setIsCartOpen(false)}
                            >
                                Continue Browsing
                            </button>
                        </div>
                    ) : (
                        cart.map((item, index) => (
                            <div key={`${item.id}-${index}`} className={styles.cartItem}>
                                <div
                                    className={styles.itemImage}
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className={styles.itemDetails}>
                                    <div className={styles.itemHeader}>
                                        <h3>{item.name}</h3>
                                        <button
                                            className={styles.removeBtn}
                                            onClick={() => removeFromCart(item.id)}
                                            aria-label="Remove item"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <p className={styles.price}>{item.price}</p>

                                    <div className={styles.quantityControls}>
                                        <div className={styles.controlGroup}>
                                            <BedDouble size={14} className={styles.controlIcon} />
                                            <span>Rooms</span>
                                            <div className={styles.stepper}>
                                                <button onClick={() => updateQuantity(item.id, 'quantity', -1)}><Minus size={12} /></button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 'quantity', 1)}><Plus size={12} /></button>
                                            </div>
                                        </div>
                                        <div className={styles.controlGroup}>
                                            <User size={14} className={styles.controlIcon} />
                                            <span>Adults</span>
                                            <div className={styles.stepper}>
                                                <button onClick={() => updateQuantity(item.id, 'adults', -1)}><Minus size={12} /></button>
                                                <span>{item.adults}</span>
                                                <button onClick={() => updateQuantity(item.id, 'adults', 1)}><Plus size={12} /></button>
                                            </div>
                                        </div>
                                        <div className={styles.controlGroup}>
                                            <Baby size={14} className={styles.controlIcon} />
                                            <span>Children</span>
                                            <div className={styles.stepper}>
                                                <button onClick={() => updateQuantity(item.id, 'children', -1)}><Minus size={12} /></button>
                                                <span>{item.children}</span>
                                                <button onClick={() => updateQuantity(item.id, 'children', 1)}><Plus size={12} /></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.totalRow}>
                            <span>Estimated Total (per night)</span>
                            <span className={styles.totalPrice}>₹{cartTotal.toLocaleString()}</span>
                        </div>
                        {/* Proceed to checkout uses the contact page, but we could prefill it or just link it */}
                        <Link
                            href="/contact?type=checkout"
                            className={`btn btn-primary ${styles.checkoutBtn}`}
                            onClick={() => setIsCartOpen(false)}
                        >
                            Proceed to Booking Request
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
