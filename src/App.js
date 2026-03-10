import React, { useState } from 'react';

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home addToCart={addToCart} />;
      case 'cart':
        return <Cart cart={cart} />;
      default:
        return <Home addToCart={addToCart} />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: "#f0f0f0",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <header style={{
        padding: "15px 25px",
        background: "#131921",
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
      }}>
        <div style={{
          fontSize: "2em",
          fontWeight: "bold",
          color: "#FF9900"
        }}>
          TechStore
        </div>
        <p style={{
          margin: "0",
          fontSize: "0.9em",
          opacity: "0.8"
        }}>
          Your Ultimate Tech Destination
        </p>
      </header>
      <Navbar navigateTo={navigateTo} />
      {renderPage()}
    </div>
  );
}

export default App;