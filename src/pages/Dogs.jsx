import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Dogs() {
  const { addToCart } = useContext(CartContext);

  const dogData = pets.filter((pet) => pet.category === "Dog");

  const handleAddToCart = (dog) => {
    addToCart(dog);
    alert(`${dog.name} added to cart 🛒`);
  };

  const handleBuyNow = (dog) => {
    alert(`You selected to buy ${dog.name} for ₹${dog.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🐶 Dogs for Adoption / Sale
      </h2>

      {dogData.length === 0 ? (
        <p className="text-center text-muted fs-5">No dogs available right now 🐾</p>
      ) : (
        <div className="row">
          {dogData.map((dog) => (
            <div className="col-md-4 mb-4" key={dog.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={dog.image}
                  className="card-img-top"
                  alt={dog.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{dog.name}</h5>
                  <p className="card-text text-secondary">{dog.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {dog.breed}</li>
                    <li><strong>Age:</strong> {dog.age}</li>
                    <li><strong>Location:</strong> {dog.location}</li>
                    <li><strong>Price:</strong> ₹{dog.price}</li>
                  </ul>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(dog)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
                      onClick={() => handleBuyNow(dog)}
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

export default Dogs;
