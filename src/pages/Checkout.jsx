import { useContext, useState, useEffect } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, placeOrder } = useContext(CartContext);
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    note: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [deliverySlot, setDeliverySlot] = useState("Morning (9 AM - 12 PM)");
  const [coupon, setCoupon] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);
  const [generatedPromo, setGeneratedPromo] = useState(null);

  // 🔹 Promo codes (temporary in-memory DB)
  const [promoCodes, setPromoCodes] = useState([]);

  // Validate user info
  useEffect(() => {
    const newErrors = {};
    if (!userInfo.name.trim()) newErrors.name = "Name is required";
    if (!userInfo.address.trim()) newErrors.address = "Address is required";
    if (cart.length === 0) newErrors.cart = "Your cart is empty";
    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  }, [userInfo, cart]);

  // Calculate subtotal
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Calculate discount and total
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = subtotal - discountAmount;

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  // 🎯 Apply promo code
  const applyCoupon = () => {
    const found = promoCodes.find(
      (p) => p.code === coupon && new Date(p.expiry) > new Date() && p.usesLeft > 0
    );

    if (found) {
      setDiscountPercent(found.discount);
      alert(`🎉 Promo Applied: ${found.discount}% OFF`);
      found.usesLeft -= 1;
      setPromoCodes([...promoCodes]);
    } else {
      alert("⚠️ Invalid, expired, or already used promo code");
      setDiscountPercent(0);
    }
  };

  // 🪄 Generate new promo
  const generatePromoCode = () => {
    const discountPercent = Math.floor(Math.random() * 25) + 5; // 5–30%
    const randomText = Math.random().toString(36).substring(2, 5).toUpperCase();
    const code = `PET${randomText}${discountPercent}`;
    const expiry = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000); // valid 3 days
    const newPromo = { code, discount: discountPercent, expiry, usesLeft: 3 };

    setPromoCodes([...promoCodes, newPromo]);
    setGeneratedPromo(newPromo);
    setCoupon(code);
    setDiscountPercent(discountPercent); // auto apply
    alert(`🎁 Promo Generated: ${code} (${discountPercent}% OFF, valid 3 days)`);
  };

  const handleProceed = () => {
    if (!isValid) return;
    setIsPlacing(true);
    setTimeout(() => {
      const orderId = placeOrder({
        ...userInfo,
        paymentMethod,
        deliverySlot,
        total,
        discountPercent,
      });
      alert("🎉 Order placed successfully! Redirecting to delivery tracking...");
      navigate(`/delivery/${orderId}`);
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3>🛍️ Your Cart is Empty</h3>
        <p className="text-muted">Add some items before proceeding to checkout.</p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Go Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center">🛒 Checkout</h2>
      <div className="row">
        {/* Left column */}
        <div className="col-md-6 mb-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Customer Info</h5>

              <input
                className={`form-control mb-2 ${errors.name ? "is-invalid" : ""}`}
                placeholder="Full Name"
                name="name"
                value={userInfo.name}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.name}</div>

              <input
                className="form-control mb-2"
                placeholder="Email"
                name="email"
                value={userInfo.email}
                onChange={handleChange}
              />

              <input
                className="form-control mb-2"
                placeholder="Phone"
                name="phone"
                value={userInfo.phone}
                onChange={handleChange}
              />

              <textarea
                className={`form-control mb-2 ${errors.address ? "is-invalid" : ""}`}
                placeholder="Delivery Address"
                name="address"
                rows="3"
                value={userInfo.address}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{errors.address}</div>

              <textarea
                className="form-control mb-2"
                placeholder="Order Note (optional)"
                name="note"
                rows="2"
                value={userInfo.note}
                onChange={handleChange}
              />

              <label className="form-label mt-2">Delivery Slot</label>
              <select
                className="form-select mb-3"
                value={deliverySlot}
                onChange={(e) => setDeliverySlot(e.target.value)}
              >
                <option>Morning (9 AM - 12 PM)</option>
                <option>Afternoon (12 PM - 4 PM)</option>
                <option>Evening (4 PM - 8 PM)</option>
              </select>

              <label className="form-label mt-2">Payment Method</label>
              <select
                className="form-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option>COD (Cash on Delivery)</option>
                <option>UPI / Google Pay</option>
                <option>Credit / Debit Card</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-md-6 mb-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Order Summary</h5>

              <ul className="list-group mb-3">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {item.name} × {item.quantity}
                    <span>₹{item.price * item.quantity}</span>
                  </li>
                ))}
                <li className="list-group-item d-flex justify-content-between">
                  <strong>Subtotal</strong> <strong>₹{subtotal}</strong>
                </li>
                {discountPercent > 0 && (
                  <li className="list-group-item d-flex justify-content-between text-success">
                    <strong>Discount ({discountPercent}%)</strong>
                    <strong>-₹{discountAmount.toFixed(2)}</strong>
                  </li>
                )}
                <li className="list-group-item d-flex justify-content-between">
                  <strong>Total</strong> <strong>₹{total.toFixed(2)}</strong>
                </li>
              </ul>

              {/* Coupon Area */}
              <div className="input-group mb-2">
                <input
                  className="form-control"
                  placeholder="Enter Promo Code (e.g., PET15)"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <button className="btn btn-outline-success" onClick={applyCoupon}>
                  Apply
                </button>
              </div>

              <button
                className="btn btn-outline-primary w-100 mb-3"
                onClick={generatePromoCode}
              >
                🎁 Generate New Promo
              </button>

              <button
                className="btn btn-success w-100"
                onClick={handleProceed}
                disabled={!isValid || isPlacing}
              >
                {isPlacing ? "⏳ Placing Order..." : "✅ Place Order & Track Delivery"}
              </button>

              {!isValid && (
                <small className="text-danger d-block mt-2">
                  Please fill required fields before proceeding.
                </small>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview */}
      <div className="mt-4">
        <h5>📝 Live Order Preview</h5>
        <p><strong>Name:</strong> {userInfo.name || "..."}</p>
        <p><strong>Delivery Slot:</strong> {deliverySlot}</p>
        <p><strong>Payment:</strong> {paymentMethod}</p>
        <ul className="list-group">
          {cart.map((item) => (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {item.name} × {item.quantity}
              <span>₹{item.price * item.quantity}</span>
            </li>
          ))}
        </ul>
        <h6 className="mt-3 text-success">
          {discountPercent > 0
            ? `Discount Applied: ${discountPercent}%`
            : "No Discount Applied"}
        </h6>
        <h6>Total Payable: ₹{total.toFixed(2)}</h6>
      </div>
    </div>
  );
}

export default Checkout;
