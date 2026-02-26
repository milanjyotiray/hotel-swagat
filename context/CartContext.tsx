"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
    id: string;
    name: string;
    price: string;
    image: string;
    quantity: number;
    adults: number;
    children: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, field: 'quantity' | 'adults' | 'children', delta: number) => void;
    isCartOpen: boolean;
    setIsCartOpen: (open: boolean) => void;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (item: CartItem) => {
        setCart((prev) => {
            const existingItem = prev.find(i => i.id === item.id);
            if (existingItem) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, item];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id: string) => {
        setCart((prev) => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id: string, field: 'quantity' | 'adults' | 'children', delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newValue = Math.max(field === 'quantity' || field === 'adults' ? 1 : 0, item[field] + delta);
                return { ...item, [field]: newValue };
            }
            return item;
        }));
    };

    // Extract numeric value from string like "₹2,500 / night"
    const parsePrice = (priceStr: string) => {
        const rawNum = priceStr.replace(/[^\d]/g, '');
        return parseInt(rawNum, 10) || 0;
    };

    const cartTotal = cart.reduce((total, item) => total + (parsePrice(item.price) * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
