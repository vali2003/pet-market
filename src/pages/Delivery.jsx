import { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartContext";
import { useParams } from "react-router-dom";

function Delivery() {
  const { orderId } = useParams();
  const { orders, updateOrderStatus } = useContext(CartContext);
  const [order, setOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const foundOrder = orders.find((o) => o.id === parseInt(orderId));
    if (foundOrder) setOrder(foundOrder);
  }, [orders, orderId]);

  useEffect(() => {
    if (!order) return;

    const statusStages = ["Pending", "Shipped", "Out for Delivery", "Delivered"];
    let currentIndex = statusStages.indexOf(order.status);

    const interval = setInterval(() => {
      if (currentIndex < statusStages.length - 1) {
        currentIndex += 1;
        const newStatus = statusStages[currentIndex];
        updateOrderStatus(order.id, newStatus);
        setToastMessage(`🚚 Order #${order.id} is now "${newStatus}"`);

        // Hide toast after 3 seconds
        setTimeout(() => setToastMessage(""), 3000);
      } else {
        clearInterval(interval);
      }
    }, 5000); // 5 seconds per stage

    return () => clearInterval(interval);
  }, [order, updateOrderStatus]);

  if (!order) return <div className="container py-4">Order not found!</div>;

  const statusStages = ["Pending", "Shipped", "Out for Delivery", "Delivered"];
  const currentStageIndex = statusStages.indexOf(order.status);

  return (
    <div className="container py-4">
      <h2 className="mb-4">🚚 Order #{order.id} - {order.status}</h2>

      {/* Delivery Progress */}
      <div className="mb-4">
        <h5>Delivery Progress</h5>
        <div className="progress" style={{ height: "30px" }}>
          {statusStages.map((stage, index) => (
            <div
              key={stage}
              className={`progress-bar ${index <= currentStageIndex ? "bg-success" : "bg-light"}`}
              role="progressbar"
              style={{ width: `${100 / statusStages.length}%` }}
            >
              {stage}
            </div>
          ))}
        </div>
      </div>

      {/* Toast Popup */}
      {toastMessage && (
        <div
          className="position-fixed top-0 end-0 m-3 p-3 bg-success text-white rounded shadow"
          style={{ zIndex: 2000 }}
        >
          {toastMessage}
        </div>
      )}

      {/* Order Items */}
      <div className="mt-4">
        <h5>Order Items</h5>
        <ul className="list-group mb-3">
          {order.items.map((item) => (
            <li key={item.id} className="list-group-item d-flex justify-content-between">
              {item.name} x {item.quantity} <span>₹{item.price * item.quantity}</span>
            </li>
          ))}
        </ul>

        {/* Customer Info */}
        <h5>Customer Info</h5>
        <ul className="list-group">
          <li className="list-group-item"><strong>Name:</strong> {order.userInfo.name}</li>
          <li className="list-group-item"><strong>Email:</strong> {order.userInfo.email}</li>
          <li className="list-group-item"><strong>Phone:</strong> {order.userInfo.phone}</li>
          <li className="list-group-item"><strong>Address:</strong> {order.userInfo.address}</li>
        </ul>
      </div>
    </div>
  );
}

export default Delivery;
