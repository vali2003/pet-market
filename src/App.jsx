import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./pages/CartContext"; 
import Navbar from "./components/Navbar";
import All from "./pages/All";
import Dogs from "./pages/Dogs";
import Cats from "./pages/Cats";
import Birds from "./pages/Birds";
import Aquatic from "./pages/Aquatic";
import Rabbits from "./pages/Rabbits";
import Livestock from "./pages/Livestock";
import Poultry from "./pages/Poultry";
import Horses from "./pages/Horses";
import Special from "./pages/Special";
import Cart from "./pages/cart";
import Dashboard from "./pages/Dashboard";
import Checkout from "./pages/Checkout";
import Delivery from "./pages/Delivery";
import History from "./pages/History";
import Wishlist from "./pages/Wishlist";
import Chart from "./pages/Chart";


function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<All />} />
          <Route path="/dogs" element={<Dogs />} />
          <Route path="/cats" element={<Cats />} />
          <Route path="/birds" element={<Birds />} />
          <Route path="/aquatic" element={<Aquatic />} />
          <Route path="/rabbits" element={<Rabbits />} />
          <Route path="/livestock" element={<Livestock />} />
          <Route path="/poultry" element={<Poultry />} />
          <Route path="/horses" element={<Horses />} />
          <Route path="/special" element={<Special />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/delivery/:orderId" element={<Delivery/>} />
          <Route path="/checkout" element={<Checkout/>} />
           <Route path="/history" element={<History />} />
            <Route path="/wishlist" element={<Wishlist />} />
           <Route path="/chart" element={<Chart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
