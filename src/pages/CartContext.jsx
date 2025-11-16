import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]); // <-- Wishlist state

  // ---------------------- Cart Functions ----------------------
  const addToCart = (pet) => {
    const existing = cart.find((item) => item.id === pet.id);
    if (!existing) setCart([...cart, { ...pet, quantity: 1 }]);
  };

  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));

  const updateQuantity = (id, qty) =>
    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));

  const clearCart = () => setCart([]);

  // ---------------------- Wishlist Functions ----------------------
  const addToWishlist = (pet) => {
    if (!wishlist.find((item) => item.id === pet.id)) {
      setWishlist([...wishlist, pet]);
    }
  };

  const removeFromWishlist = (id) => setWishlist(wishlist.filter((item) => item.id !== id));

  // ---------------------- Orders Functions ----------------------
  const placeOrder = (userInfo) => {
    const newOrder = {
      id: Date.now(),
      items: cart,
      userInfo,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: "Pending",
      history: [{ status: "Pending", time: new Date().toLocaleString() }],
    };
    setOrders([...orders, newOrder]);
    clearCart();
    return newOrder.id;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
              history: [...order.history, { status, time: new Date().toLocaleString() }],
            }
          : order
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,          // expose wishlist
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addToWishlist,     // expose wishlist functions
        removeFromWishlist,
        placeOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
