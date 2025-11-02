import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import axios from 'axios'

function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    
    useEffect(() => {
        axios.get('https://fakestoreapi.com/products').then((res) => {
            setProducts(res.data);
        });
    }, []);


    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ padding: "20px" }}>
            <h1>Latest Products</h1>

        
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    background: "#fff",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    maxWidth: "300px",
                    margin: "15px 0"
                }}
            >
                <span style={{ marginRight: "10px", fontSize: "18px" }}>🔍</span>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        border: "none",
                        outline: "none",
                        width: "100%",
                        fontSize: "16px"
                    }}
                />
            </div>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px"
            }}>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))
                ) : (
                    <h3>No products found</h3>
                )}
            </div>
        </div>
    );
}

export default Products;
