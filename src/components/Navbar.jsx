// import { Link, Outlet } from "react-router-dom";
// import { useContext } from "react";
// import { CartContext } from "../pages/CartContext";

// function Navbar() {
//   const { cart } = useContext(CartContext);

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//         <div className="container-fluid">
//           <Link className="navbar-brand fw-bold" to="/">
//             🐾 Pet Marketplace
//           </Link>

//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNav"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto">
//               <li className="nav-item">
//                 <Link className="nav-link" to="/dashboard">
//                   Dashboard
//                 </Link>
//               </li>

//               <li className="nav-item dropdown">
//                 <a
//                   className="nav-link dropdown-toggle"
//                   href="#"
//                   id="petDropdown"
//                   role="button"
//                   data-bs-toggle="dropdown"
//                   aria-expanded="false"
//                 >
//                   Categories
//                 </a>
//                 <ul className="dropdown-menu" aria-labelledby="petDropdown">
//                   <li><Link className="dropdown-item" to="/dogs">Dogs</Link></li>
//                   <li><Link className="dropdown-item" to="/cats">Cats</Link></li>
//                   <li><Link className="dropdown-item" to="/birds">Birds</Link></li>
//                   <li><Link className="dropdown-item" to="/aquatic">Aquatic</Link></li>
//                   <li><Link className="dropdown-item" to="/rabbits">Rabbits</Link></li>
//                   <li><Link className="dropdown-item" to="/livestock">Livestock</Link></li>
//                   <li><Link className="dropdown-item" to="/poultry">Poultry</Link></li>
//                   <li><Link className="dropdown-item" to="/horses">Horses</Link></li>
//                   <li><Link className="dropdown-item" to="/special">Special</Link></li>
//                   <li><hr className="dropdown-divider" /></li>
//                   <li><Link className="dropdown-item" to="/">All Pets</Link></li>
//                 </ul>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link" to="/cart">
//                   🛒 Cart ({cart.length})
//                 </Link>
//               </li>
// <li className="nav-item">
//   <Link className="nav-link" to="/wishlist">
//     💛 Wishlist 
//   </Link>
// </li>

//               <li className="nav-item">
//                 <Link className="nav-link" to="/checkout">
//                   Checkout
//                 </Link>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link" to="/history">
//                   History
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       <div className="container mt-4">
//         <Outlet />
//       </div>
//     </>
//   );
// }

// export default Navbar;
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../pages/CartContext"; // adjust path if needed

function Navbar() {
  const { cart, wishlist } = useContext(CartContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          🐾 Pet Marketplace
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/Dashboard">
                Dashboard
              </Link>
            </li>
                  <li className="nav-item dropdown">
                 <a
                   className="nav-link dropdown-toggle"
                   href="#"
                   id="petDropdown"
                   role="button"
                   data-bs-toggle="dropdown"
                   aria-expanded="false"
                 >
                   Categories
                 </a>
                 <ul className="dropdown-menu" aria-labelledby="petDropdown">
                   <li><Link className="dropdown-item" to="/dogs">Dogs</Link></li>
                   <li><Link className="dropdown-item" to="/cats">Cats</Link></li>
                   <li><Link className="dropdown-item" to="/birds">Birds</Link></li>
                   <li><Link className="dropdown-item" to="/aquatic">Aquatic</Link></li>
                   <li><Link className="dropdown-item" to="/rabbits">Rabbits</Link></li>
                   <li><Link className="dropdown-item" to="/livestock">Livestock</Link></li>
                   <li><Link className="dropdown-item" to="/poultry">Poultry</Link></li>
                   <li><Link className="dropdown-item" to="/horses">Horses</Link></li>
                   <li><Link className="dropdown-item" to="/special">Special</Link></li>
                   <li><hr className="dropdown-divider" /></li>
                   <li><Link className="dropdown-item" to="/">All Pets</Link></li>
                 </ul>
               </li>
            {/* Cart */}
            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                🛒 Cart ({cart.length})
              </Link>
            </li>

            {/* Wishlist */}
            <li className="nav-item">
              <Link className="nav-link" to="/wishlist">
                💛 Wishlist ({wishlist.length})
              </Link>
            </li>

            {/* Other Links */}
            <li className="nav-item">
              <Link className="nav-link" to="/Checkout">
                Checkout
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Delivery">
                Delivery
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/history">
                History
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/chart">
                Chart
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
