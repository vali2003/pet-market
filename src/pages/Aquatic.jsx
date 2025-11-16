import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Aquatic() {
  const aquaticData = pets.filter((pet) => pet.category === "Aquatic");
  const { addToCart } = useContext(CartContext);

  // Add to Cart → only add, no redirect
  const handleAddToCart = (fish) => {
    addToCart(fish);
    alert(`${fish.name} added to cart 🛒`);
  };

  // Buy Now
  const handleBuyNow = (fish) => {
    alert(`You selected to buy ${fish.name} for ₹${fish.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🐠 Aquatic Pets for Sale</h2>
      <div className="row">
        {aquaticData.map((fish) => (
          <div className="col-md-4 mb-4" key={fish.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={fish.image}
                className="card-img-top"
                alt={fish.name}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{fish.name}</h5>
                <p className="card-text">{fish.description}</p>
                <ul className="list-unstyled mb-3">
                  <li><strong>Breed:</strong> {fish.breed}</li>
                  <li><strong>Age:</strong> {fish.age}</li>
                  <li><strong>Location:</strong> {fish.location}</li>
                  <li><strong>Price:</strong> ₹{fish.price}</li>
                </ul>

                {/* Buttons */}
                <div className="mt-auto d-flex justify-content-between">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => handleAddToCart(fish)}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className="btn btn-success"
                    onClick={() => handleBuyNow(fish)}
                  >
                    💰 Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Aquatic;
