import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Rabbits() {
  const { addToCart } = useContext(CartContext);

  const rabbitData = pets.filter((pet) => pet.category === "Rabbit");

  const handleAddToCart = (rabbit) => {
    addToCart(rabbit);
    alert(`${rabbit.name} added to cart 🛒`);
  };

  const handleBuyNow = (rabbit) => {
    alert(`You selected to buy ${rabbit.name} for ₹${rabbit.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🐇 Rabbits for Adoption / Sale
      </h2>

      {rabbitData.length === 0 ? (
        <p className="text-center text-muted fs-5">No rabbits available right now 🐰</p>
      ) : (
        <div className="row">
          {rabbitData.map((rabbit) => (
            <div className="col-md-4 mb-4" key={rabbit.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={rabbit.image}
                  className="card-img-top"
                  alt={rabbit.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{rabbit.name}</h5>
                  <p className="card-text text-secondary">{rabbit.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {rabbit.breed}</li>
                    <li><strong>Age:</strong> {rabbit.age}</li>
                    <li><strong>Location:</strong> {rabbit.location}</li>
                    <li><strong>Price:</strong> ₹{rabbit.price}</li>
                  </ul>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(rabbit)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
                      onClick={() => handleBuyNow(rabbit)}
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

export default Rabbits;
