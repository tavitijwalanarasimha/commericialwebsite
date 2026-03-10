function Cart({ cart }) {
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{
      padding:"20px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "80vh",
      borderRadius: "10px",
      margin: "10px"
    }}>
      <h2 style={{
        color: "white",
        textAlign: "center",
        fontSize: "2.2em",
        marginBottom: "30px",
        textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
      }}>
        🛒 Your Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <div style={{
          textAlign: "center",
          color: "white",
          fontSize: "1.2em",
          padding: "50px"
        }}>
          <p style={{fontSize: "3em", marginBottom: "20px"}}>🛍️</p>
          <p>Your cart is empty!</p>
          <p>Add some amazing products to get started.</p>
        </div>
      ) : (
        <div>
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginBottom: "30px"
          }}>
            {cart.map((item, index) => (
              <div key={`${item.id}-${index}`} style={{
                background: "rgba(255,255,255,0.9)",
                padding: "20px",
                borderRadius: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                border: "2px solid rgba(255,255,255,0.3)"
              }}>
                <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      border: "2px solid rgba(255,255,255,0.5)"
                    }}
                  />
                  <div>
                    <h3 style={{
                      margin: "0",
                      color: "#333",
                      fontSize: "1.2em"
                    }}>
                      {item.name}
                    </h3>
                    <p style={{
                      margin: "5px 0 0 0",
                      color: "#666",
                      fontWeight: "bold"
                    }}>
                      ₹{item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div style={{
                  background: "#ff6b9d",
                  color: "white",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontWeight: "bold"
                }}>
                  Item {index + 1}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            background: "rgba(255,255,255,0.95)",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 6px 25px rgba(0,0,0,0.15)",
            border: "3px solid rgba(255,255,255,0.5)"
          }}>
            <h3 style={{
              color: "#333",
              margin: "0 0 15px 0",
              fontSize: "1.8em"
            }}>
              Total: ₹{totalPrice.toLocaleString()}
            </h3>
            <button style={{
              background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
              color: "white",
              border: "none",
              padding: "15px 30px",
              borderRadius: "25px",
              cursor: "pointer",
              fontSize: "1.1em",
              fontWeight: "bold",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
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
              Proceed to Checkout 💳
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;

