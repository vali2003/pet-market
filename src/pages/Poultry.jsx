import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Poultry() {
  const { addToCart } = useContext(CartContext);

  const poultryData = pets.filter((pet) => pet.category === "Poultry");

  const handleAddToCart = (bird) => {
    addToCart(bird);
    alert(`${bird.name} added to cart 🛒`);
  };

  const handleBuyNow = (bird) => {
    alert(`You selected to buy ${bird.name} for ₹${bird.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🐔 Poultry for Sale
      </h2>

      {poultryData.length === 0 ? (
        <p className="text-center text-muted fs-5">No poultry available right now 🐓</p>
      ) : (
        <div className="row">
          {poultryData.map((bird) => (
            <div className="col-md-4 mb-4" key={bird.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={bird.image}
                  className="card-img-top"
                  alt={bird.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{bird.name}</h5>
                  <p className="card-text text-secondary">{bird.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {bird.breed}</li>
                    <li><strong>Age:</strong> {bird.age}</li>
                    <li><strong>Location:</strong> {bird.location}</li>
                    <li><strong>Price:</strong> ₹{bird.price}</li>
                  </ul>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(bird)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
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
      )}
    </div>
  );
}

export default Poultry;
