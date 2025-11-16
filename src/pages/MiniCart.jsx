// MiniCart.jsx
import { useState, useContext } from "react";
import { CartContext } from "./CartContext";

function MiniCart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const [open, setOpen] = useState(false);

  const toggleCart = () => setOpen(!open);

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {/* Floating Cart Button */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        <button
          className="btn btn-primary position-relative"
          onClick={toggleCart}
        >
          🛒 {cart.length}
        </button>
      </div>

      {/* Mini Cart Panel */}
      {open && (
        <div
          className="card shadow-sm"
          style={{
            position: "fixed",
            bottom: "70px",
            right: "20px",
            width: "300px",
            maxHeight: "400px",
            overflowY: "auto",
            zIndex: 1000,
          }}
        >
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Your Cart ({cart.length})</h5>
            <button className="btn btn-sm btn-secondary" onClick={toggleCart}>
              ✖
            </button>
          </div>
          <div className="card-body p-2">
            {cart.length === 0 && <p className="text-center">Cart is empty</p>}
            {cart.map((pet) => (
              <div key={pet.id} className="d-flex mb-2 align-items-center">
                <img
                  src={pet.image}
                  alt={pet.name}
                  style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "5px" }}
                />
                <div className="ms-2 flex-grow-1">
                  <div className="small">{pet.name}</div>
                  <div className="small">₹{pet.price}</div>
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeFromCart(pet.id)}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
          {cart.length > 0 && (
            <div className="card-footer text-center">
              <strong>Total: ₹{totalAmount}</strong>
              <button className="btn btn-success btn-sm w-100 mt-2">
                Checkout 💳
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default MiniCart;
