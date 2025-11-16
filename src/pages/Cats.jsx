import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Cats() {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Filter cat data
  const catData = pets.filter((pet) => pet.category === "Cat");

  // Add to Cart → redirect to cart
  const handleAddToCart = (cat) => {
    addToCart(cat);
    alert(`${cat.name} added to cart 🛒`);
    navigate("/cart");
  };

  // Buy Now → show message
  const handleBuyNow = (cat) => {
    alert(`You selected to buy ${cat.name} for ₹${cat.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🐱 Cats for Adoption / Sale
      </h2>

      {catData.length === 0 ? (
        <p className="text-center text-muted fs-5">No cats available right now 😿</p>
      ) : (
        <div className="row">
          {catData.map((cat) => (
            <div className="col-md-4 mb-4" key={cat.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={cat.image}
                  className="card-img-top"
                  alt={cat.name}
                  style={{ height: "250px", objectFit: "cover", borderTopLeftRadius: "8px", borderTopRightRadius: "8px" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{cat.name}</h5>
                  <p className="card-text text-secondary">{cat.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {cat.breed}</li>
                    <li><strong>Age:</strong> {cat.age}</li>
                    <li><strong>Location:</strong> {cat.location}</li>
                    <li><strong>Price:</strong> ₹{cat.price}</li>
                  </ul>

                  {/* Buttons */}
                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(cat)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
                      onClick={() => handleBuyNow(cat)}
                    >
                      💰 Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cats;
