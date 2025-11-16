// import { useContext, useEffect, useState } from "react";
// import { CartContext } from "./CartContext";

// function History() {
//   const { orders } = useContext(CartContext);
//   const [filteredOrders, setFilteredOrders] = useState([]);

//   useEffect(() => {
//     // Sort orders by most recent
//     const sorted = [...orders].sort((a, b) => new Date(b.date) - new Date(a.date));
//     setFilteredOrders(sorted);
//   }, [orders]);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Pending":
//         return "bg-warning text-dark";
//       case "Shipped":
//         return "bg-info text-white";
//       case "Out for Delivery":
//         return "bg-primary text-white";
//       case "Delivered":
//         return "bg-success text-white";
//       default:
//         return "bg-secondary text-white";
//     }
//   };

//   return (
//     <div className="container py-4">
//       <h2 className="mb-4 text-center">📦 Order Status & Delivery Details</h2>

//       {filteredOrders.length === 0 ? (
//         <p className="text-center text-muted">No orders found.</p>
//       ) : (
//         filteredOrders.map((order) => {
//           const total = order.items.reduce(
//             (sum, item) => sum + item.price * item.quantity,
//             0
//           );

//           return (
//             <div key={order.id} className="card mb-4 shadow-sm">
//               <div className={`card-header fw-bold ${getStatusColor(order.status)}`}>
//                 Order #{order.id} — {order.status}
//               </div>
//               <div className="card-body">
//                 <div className="mb-3">
//                   <h5 className="mb-1">👤 Customer Info</h5>
//                   <p className="mb-1"><strong>Name:</strong> {order.userInfo.name}</p>
//                   <p className="mb-1"><strong>Address:</strong> {order.userInfo.address}</p>
//                   <p className="mb-1">
//                     <strong>Phone:</strong> {order.userInfo.phone || "N/A"}
//                   </p>
//                   <p><strong>Email:</strong> {order.userInfo.email || "N/A"}</p>
//                 </div>

//                 <div className="mb-3">
//                   <h5>📋 Products</h5>
//                   <ul className="list-group">
//                     {order.items.map((item) => (
//                       <li
//                         key={item.id}
//                         className="list-group-item d-flex justify-content-between align-items-center"
//                       >
//                         <div>
//                           {item.name} × {item.quantity}
//                         </div>
//                         <span>₹{item.price * item.quantity}</span>
//                       </li>
//                     ))}
//                     <li className="list-group-item d-flex justify-content-between">
//                       <strong>Total</strong>
//                       <strong>₹{total.toFixed(2)}</strong>
//                     </li>
//                   </ul>
//                 </div>

//                 <div className="d-flex justify-content-between align-items-center mt-3">
//                   <p className="mb-0">
//                     <strong>Delivery Slot:</strong> {order.deliverySlot || "Standard"}
//                   </p>
//                   <p className="mb-0">
//                     <strong>Payment:</strong> {order.paymentMethod || "COD"}
//                   </p>
//                 </div>

//                 <p className="text-muted mt-2">
//                   📅 <strong>Date:</strong>{" "}
//                   {order.date
//                     ? new Date(order.date).toLocaleString()
//                     : new Date().toLocaleString()}
//                 </p>
//               </div>
//             </div>
//           );
//         })
//       )}
//     </div>
//   );
// }

// export default History;
import { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartContext";

function History() {
  const { orders } = useContext(CartContext);
  const [filteredOrders, setFilteredOrders] = useState([]);

  useEffect(() => {
    // Sort by most recent date
    const sorted = [...orders].sort((a, b) => new Date(b.date) - new Date(a.date));
    setFilteredOrders(sorted);
  }, [orders]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-warning text-dark";
      case "Shipped":
        return "bg-info text-white";
      case "Out for Delivery":
        return "bg-primary text-white";
      case "Delivered":
        return "bg-success text-white";
      default:
        return "bg-secondary text-white";
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center fw-bold">📦 Order History & Delivery Details</h2>

      {filteredOrders.length === 0 ? (
        <p className="text-center text-muted">No orders found.</p>
      ) : (
        filteredOrders.map((order) => {
          const total = order.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );

          return (
            <div key={order.id} className="card mb-4 shadow-sm border-0">
              <div className={`card-header fw-bold ${getStatusColor(order.status)}`}>
                Order #{order.id} — {order.status}
              </div>

              <div className="card-body">
                {/* Customer Info */}
                <div className="mb-3">
                  <h5 className="mb-2 text-secondary">👤 Customer Information</h5>
                  <p><strong>Name:</strong> {order.userInfo.name}</p>
                  <p><strong>Address:</strong> {order.userInfo.address}</p>
                  <p><strong>Phone:</strong> {order.userInfo.phone || "N/A"}</p>
                  <p><strong>Email:</strong> {order.userInfo.email || "N/A"}</p>
                </div>

                {/* Products */}
                <div className="mb-3">
                  <h5 className="mb-2 text-secondary">📋 Ordered Products</h5>
                  <ul className="list-group">
                    {order.items.map((item) => (
                      <li
                        key={item.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        {item.name} × {item.quantity}
                        <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                    <li className="list-group-item d-flex justify-content-between bg-light fw-bold">
                      <span>Total</span>
                      <span>₹{total.toFixed(2)}</span>
                    </li>
                  </ul>
                </div>

                {/* Extra Info */}
                <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap">
                  <p className="mb-1">
                    <strong>🚚 Delivery Slot:</strong> {order.deliverySlot || "Standard"}
                  </p>
                  <p className="mb-1">
                    <strong>💳 Payment:</strong> {order.paymentMethod || "Cash on Delivery"}
                  </p>
                </div>

                <p className="text-muted mt-2">
                  📅 <strong>Date:</strong>{" "}
                  {order.date
                    ? new Date(order.date).toLocaleString()
                    : new Date().toLocaleString()}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default History;
