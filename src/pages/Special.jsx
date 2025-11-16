import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Special() {
  const { addToCart } = useContext(CartContext);

  const specialData = pets.filter((pet) => pet.category === "Special");

  const handleAddToCart = (pet) => {
    addToCart(pet);
    alert(`${pet.name} added to cart 🛒`);
  };

  const handleBuyNow = (pet) => {
    alert(`You selected to buy ${pet.name} for ₹${pet.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🦚 Special / Exotic Pets
      </h2>

      {specialData.length === 0 ? (
        <p className="text-center text-muted fs-5">
          No special/exotic pets available right now 🐾
        </p>
      ) : (
        <div className="row">
          {specialData.map((pet) => (
            <div className="col-md-4 mb-4" key={pet.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={pet.image}
                  className="card-img-top"
                  alt={pet.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{pet.name}</h5>
                  <p className="card-text text-secondary">{pet.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {pet.breed}</li>
                    <li><strong>Age:</strong> {pet.age}</li>
                    <li><strong>Location:</strong> {pet.location}</li>
                    <li><strong>Price:</strong> ₹{pet.price}</li>
                  </ul>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(pet)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
                      onClick={() => handleBuyNow(pet)}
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

export default Special;
