function ProductCard({ product, addToCart }) {
  // Define different color schemes for each product
  const colorSchemes = {
    1: { bg: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)", button: "#FF9900" }, // Laptop - Deep blue gradient
    2: { bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", button: "#FF9900" }, // Mobile - Purple gradient
    3: { bg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", button: "#FF9900" },  // Headphones - Pink-red gradient
    4: { bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", button: "#FF9900" }  // Camera - Cyan gradient
  };

  const scheme = colorSchemes[product.id] || { bg: "#f0f0f0", button: "#333" };

  return (
    <div style={{
      border:"2px solid rgba(255,255,255,0.3)",
      padding:"20px",
      width:"250px",
      textAlign:"center",
      borderRadius: "15px",
      background: scheme.bg,
      boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
      backdropFilter: "blur(10px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.1)";
    }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "180px",
          height: "180px",
          borderRadius: "10px",
          marginBottom: "15px",
          objectFit: "cover",
          border: "3px solid rgba(255,255,255,0.5)"
        }}
      />
      <h3 style={{
        color: "#131921",
        margin: "10px 0",
        fontSize: "1.4em",
        fontWeight: "bold"
      }}>
        {product.name}
      </h3>
      <p style={{
        color: "#FF9900",
        fontSize: "1.3em",
        fontWeight: "bold",
        margin: "10px 0"
      }}>
        ₹{product.price.toLocaleString()}
      </p>
      <button
        onClick={() => addToCart(product)}
        style={{
          background: scheme.button,
          color: "white",
          border: "none",
          padding: "12px 24px",
          borderRadius: "25px",
          cursor: "pointer",
          fontSize: "1em",
          fontWeight: "bold",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
        }}
      >
        Add to Cart 🛒
      </button>
    </div>
  );
}

export default ProductCard;
