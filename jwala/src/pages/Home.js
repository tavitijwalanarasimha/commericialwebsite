import React from 'react';
import products from "../data/Products";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
      minHeight: "100vh",
      padding: "0"
    }}>
      {/* Deals Section Title */}
      <div style={{
        padding: "20px",
        maxWidth: "1400px",
        margin: "0 auto"
      }}>
        <h3 style={{
          fontSize: "1.8em",
          fontWeight: "bold",
          color: "#131921",
          margin: "0 0 20px 0",
          borderBottom: "3px solid #FF9900",
          paddingBottom: "10px"
        }}>
          🔥 Today's Deals
        </h3>
      </div>

      {/* Products Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px",
        padding: "20px",
        maxWidth: "1400px",
        margin: "0 auto"
      }}>
        {products && products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p style={{textAlign: "center", width: "100%", gridColumn: "1/-1"}}>No products available</p>
        )}
      </div>

      {/* Footer Banner */}
      <div style={{
        background: "#131921",
        color: "white",
        padding: "30px 20px",
        textAlign: "center",
        marginTop: "40px"
      }}>
        <p style={{
          margin: "0",
          fontSize: "1.1em"
        }}>
          ✨ Join millions of customers shopping at SLN Electronics ✨
        </p>
      </div>
    </div>
  );
}

export default Home;
