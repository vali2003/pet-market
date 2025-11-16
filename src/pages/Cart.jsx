import { useContext } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, updateQuantity, setCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleClearCart = () => setCart([]);

  if (cart.length === 0) {
    return (
      <div className="container py-4 text-center">
        <h2>🛒 Your Cart is Empty</h2>
        <p>Add some pets from the <button className="btn btn-link p-0" onClick={() => navigate("/")}>Dashboard</button>.</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2>🛒 Your Cart ({totalItems} items)</h2>
      <div className="row">
        {cart.map((item) => (
          <div key={item.id} className="col-lg-4 col-md-6 mb-3">
            <div className="card h-100 shadow-sm d-flex flex-row">
              <img
                src={item.image}
                alt={item.name}
                className="img-fluid"
                style={{ width: "120px", objectFit: "cover", borderRadius: "8px" }}
              />
              <div className="card-body d-flex flex-column ms-2">
                <h5 className="card-title">{item.name}</h5>
                <p className="mb-1">Price: ₹{item.price}</p>

                <div className="d-flex align-items-center mb-2">
                  <button
                    className="btn btn-sm btn-secondary me-2"
                    onClick={() => updateQuantity(item.id, item.quantity > 1 ? item.quantity - 1 : 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="btn btn-sm btn-secondary ms-2"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="mt-auto d-flex justify-content-between">
                  <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 border rounded bg-light d-flex justify-content-between align-items-center flex-wrap">
        <div>
          <h4>Total: ₹{totalPrice}</h4>
          <p className="mb-0">{totalItems} item(s) in cart</p>
        </div>
        <div className="d-flex gap-2 mt-2 mt-md-0 flex-wrap">
          <button className="btn btn-warning" onClick={handleClearCart}>Clear Cart</button>
          <button className="btn btn-success" onClick={() => navigate("/checkout")} >Proceed to Checkout</button>       
        </div>
      </div>
    </div>
  );
}

export default Cart;
