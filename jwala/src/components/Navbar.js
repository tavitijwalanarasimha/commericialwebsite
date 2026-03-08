import React from 'react';

function Navbar({ navigateTo }) {
  return (
    <nav style={{
      padding:"15px 25px",
      background:"#131921",
      marginBottom: "0",
      boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
      display: "flex",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap"
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
        flex: "1",
        minWidth: "300px"
      }}>
        <input 
          type="text"
          placeholder="Search products..."
          style={{
            padding: "10px 15px",
            borderRadius: "5px",
            border: "none",
            width: "100%",
            fontSize: "14px",
            outline: "none"
          }}
        />
        <button style={{
          background: "#FF9900",
          color: "#131921",
          border: "none",
          padding: "10px 18px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "14px",
          transition: "all 0.3s ease"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = "#FFA500"}
        onMouseLeave={(e) => e.currentTarget.style.background = "#FF9900"}
        >
          Search
        </button>
      </div>
      <div style={{
        display: "flex",
        gap: "15px"
      }}>
        <button
          onClick={() => navigateTo('home')}
          style={{
            color:"white",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            padding: "8px 15px",
            borderRadius: "5px",
            fontWeight: "500",
            transition: "all 0.3s ease",
            whiteSpace: "nowrap"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          🏠 Home
        </button>
        <button
          onClick={() => navigateTo('cart')}
          style={{
            color:"white",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            padding: "8px 15px",
            borderRadius: "5px",
            fontWeight: "500",
            transition: "all 0.3s ease",
            whiteSpace: "nowrap"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          🛒 Cart
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
