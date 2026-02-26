import styles from "./page.module.css";
import Image from "next/image";

const MENU_CATEGORIES = [
    {
        title: "Starters & Appetizers",
        items: [
            { name: "Crispy Chilli Baby Corn", price: "₹250", desc: "Golden fried baby corn tossed in spicy garlic soy sauce" },
            { name: "Chicken Tikka Kebab", price: "₹380", desc: "Clay oven roasted chicken chunks marinated in yogurt and spices" },
            { name: "Paneer Malai Tikka", price: "₹320", desc: "Creamy, melt-in-the-mouth cottage cheese marinated in mild spices" },
            { name: "Fish Fry (Bengali Style)", price: "₹450", desc: "Crumb-coated delicate white fish served with mustard sauce (Kasundi)" }
        ]
    },
    {
        title: "Main Course - Indian",
        items: [
            { name: "Mutton Rogan Josh", price: "₹550", desc: "Tender lamb simmered in a rich, aromatic Kashmiri curry" },
            { name: "Butter Chicken", price: "₹450", desc: "Classic tandoori chicken simmered in a creamy tomato gravy" },
            { name: "Dal Makhani", price: "₹280", desc: "Slow-cooked black lentils with butter and cream" },
            { name: "Paneer Butter Masala", price: "₹350", desc: "Cottage cheese cubes cooked in a rich, creamy tomato gravy" }
        ]
    },
    {
        title: "Bengali Specialties",
        items: [
            { name: "Kosha Mangsho", price: "₹580", desc: "Traditional Bengali slow-cooked spicy mutton curry" },
            { name: "Ilish Macher Jhol", price: "₹650", desc: "Hilsa fish cooked in a light mustard sauce (Seasonal)" },
            { name: "Chingri Malai Curry", price: "₹600", desc: "Prawns cooked in a rich coconut milk gravy" },
            { name: "Shorshe Pabda", price: "₹480", desc: "Pabda fish curried in a pungent mustard paste" }
        ]
    },
    {
        title: "Breads & Rice",
        items: [
            { name: "Garlic Naan", price: "₹80", desc: "Leavened flatbread topped with garlic and butter" },
            { name: "Lachha Paratha", price: "₹70", desc: "Flaky, multi-layered Indian flatbread" },
            { name: "Jeera Rice", price: "₹150", desc: "Basmati rice tempered with cumin seeds" },
            { name: "Chicken Biryani", price: "₹380", desc: "Fragrant basmati rice cooked with tender chicken and aromatic spices" }
        ]
    }
];

export default function RestaurantPage() {
    return (
        <>
            {/* Page Header */}
            <section className={styles.heroSection}>
                <div className={styles.heroBg}>
                    <div className={styles.heroOverlay}></div>
                </div>
                <div className={`container ${styles.heroContent}`}>
                    <span className="badge animate-fade-in">Culinary Excellence</span>
                    <h1 className="animate-fade-in delay-100 text-gradient" style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>Dining</h1>
                    <p className="animate-fade-in delay-200 text-secondary" style={{ fontSize: "1.25rem", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
                        A symphony of flavors. Savor authentic Bengali delicacies, robust North Indian curries, and international favorites in an elegant setting.
                    </p>
                </div>
            </section>

            {/* Menu Section */}
            <section className={styles.menuSection}>
                <div className="container">
                    <div className={styles.menuHeader}>
                        <h2>Our Menu</h2>
                        <p>Curated with passion, crafted with the finest ingredients.</p>
                        <div className={styles.divider}></div>
                    </div>

                    <div className={styles.menuGrid}>
                        {MENU_CATEGORIES.map((category, idx) => (
                            <div key={idx} className={`${styles.menuCategory} animate-fade-in delay-${(idx % 3 + 1) * 100}`}>
                                <h3 className={styles.categoryTitle}>{category.title}</h3>
                                <ul className={styles.itemList}>
                                    {category.items.map((item, itemIdx) => (
                                        <li key={itemIdx} className={styles.menuItem}>
                                            <div className={styles.itemHeader}>
                                                <h4 className={styles.itemName}>{item.name}</h4>
                                                <div className={styles.itemDots}></div>
                                                <span className={styles.itemPrice}>{item.price}</span>
                                            </div>
                                            <p className={styles.itemDesc}>{item.desc}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ambiance Gallery */}
            <section className={styles.gallerySection}>
                <div className="container">
                    <div className={styles.galleryGrid}>
                        <div className={`${styles.galleryItem} ${styles.tall}`}>
                            <div className={styles.imageBg} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1500&auto=format&fit=crop')" }}></div>
                        </div>
                        <div className={styles.galleryItem}>
                            <div className={styles.imageBg} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1500&auto=format&fit=crop')" }}></div>
                        </div>
                        <div className={styles.galleryItem}>
                            <div className={styles.imageBg} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1500&auto=format&fit=crop')" }}></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
