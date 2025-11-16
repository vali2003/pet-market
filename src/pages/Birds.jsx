import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Birds() {
  const { addToCart } = useContext(CartContext);

  const birdData = pets.filter((pet) => pet.category === "Bird");

  const handleAddToCart = (bird) => {
    addToCart(bird);
    alert(`${bird.name} added to cart 🛒`);
  };

  const handleBuyNow = (bird) => {
    alert(`You selected to buy ${bird.name} for ₹${bird.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🐦 Birds for Adoption / Sale</h2>
      <div className="row">
        {birdData.map((bird) => (
          <div className="col-md-4 mb-4" key={bird.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={bird.image}
                className="card-img-top"
                alt={bird.name}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{bird.name}</h5>
                <p className="card-text">{bird.description}</p>
                <ul className="list-unstyled mb-3">
                  <li><strong>Breed:</strong> {bird.breed}</li>
                  <li><strong>Age:</strong> {bird.age}</li>
                  <li><strong>Location:</strong> {bird.location}</li>
                  <li><strong>Price:</strong> ₹{bird.price}</li>
                </ul>

                <div className="mt-auto d-flex justify-content-between">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => handleAddToCart(bird)}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className="btn btn-success"
                    onClick={() => handleBuyNow(bird)}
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

export default Birds;
