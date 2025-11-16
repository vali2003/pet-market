import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Livestock() {
  const { addToCart } = useContext(CartContext);

  const livestockData = pets.filter((pet) => pet.category === "Livestock");

  const handleAddToCart = (animal) => {
    addToCart(animal);
    alert(`${animal.name} added to cart 🛒`);
  };

  const handleBuyNow = (animal) => {
    alert(`You selected to buy ${animal.name} for ₹${animal.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🐄 Livestock Animals for Sale
      </h2>

      {livestockData.length === 0 ? (
        <p className="text-center text-muted fs-5">No livestock available right now 🐮</p>
      ) : (
        <div className="row">
          {livestockData.map((animal) => (
            <div className="col-md-4 mb-4" key={animal.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={animal.image}
                  className="card-img-top"
                  alt={animal.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{animal.name}</h5>
                  <p className="card-text text-secondary">{animal.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {animal.breed}</li>
                    <li><strong>Age:</strong> {animal.age}</li>
                    <li><strong>Location:</strong> {animal.location}</li>
                    <li><strong>Price:</strong> ₹{animal.price}</li>
                  </ul>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(animal)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
                      onClick={() => handleBuyNow(animal)}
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

export default Livestock;
