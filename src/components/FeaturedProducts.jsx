import React from "react";
import "../styles/featured.css";

function FeaturedProducts() {
    const products = [
        {
            id: 1,
            category: "teléfonos inteligentes",
            name: "Teléfono inteligente Pro Max",
            price: 899.99,
            oldPrice: 999.99,
            rating: 4.8,
            img: "https://images.unsplash.com/photo-1627691673558-cf76f304f273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbGFwdG9wJTIwaGVhZHBob25lcyUyMHRlY2h8ZW58MXx8fHwxNzU4NTY0NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        },
        {
            id: 2,
            category: "Juego de azar",
            name: "Configuración de juego completada",
            price: 1299.99,
            oldPrice: 1499.99,
            rating: 4.9,
            img: "https://images.unsplash.com/photo-1733945761533-727f49908d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGNvbXB1dGVyfGVufDF8fHx8MTc1ODQ0MjExM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        },
        {
            id: 3,
            category: "Audio",
            name: "Auriculares inalámbricos Pro",
            price: 199.99,
            oldPrice: 249.99,
            rating: 4.7,
            img: "https://images.unsplash.com/photo-1755182529034-189a6051faae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHMlMjBtb2Rlcm58ZW58MXx8fHwxNzU4NTY0NTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        },
    ];

    return (
        <section className="featured">
            <h2>Productos destacados</h2>
            <p>
                Descubre nuestros productos más populares con las mejores ofertas y
                tecnología de vanguardia
            </p>
            <div className="featured-grid">
                {products.map((p) => (
                    <div key={p.id} className="card">
                        <img src={p.img} alt={p.name} />
                        <div className="card-info">
                            <span className="category">{p.category}</span>
                            <h3>{p.name}</h3>
                            <div className="rating">
                                ⭐⭐⭐⭐☆ <span>({p.rating})</span>
                            </div>
                            <p className="price">${p.price}</p>
                            <p className="old-price">${p.oldPrice}</p>
                            <button className="btn-agregar">Agregar</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="btn-ver-todos">
                <button>Ver todos los productos</button>
            </div>
        </section>
    );
}

export default FeaturedProducts;
