import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Horses() {
  const { addToCart } = useContext(CartContext);

  const horseData = pets.filter((pet) => pet.category === "Horse");

  const handleAddToCart = (horse) => {
    addToCart(horse);
    alert(`${horse.name} added to cart 🛒`);
  };

  const handleBuyNow = (horse) => {
    alert(`You selected to buy ${horse.name} for ₹${horse.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        🐴 Horses for Sale
      </h2>

      {horseData.length === 0 ? (
        <p className="text-center text-muted fs-5">No horses available right now 🐎</p>
      ) : (
        <div className="row">
          {horseData.map((horse) => (
            <div className="col-md-4 mb-4" key={horse.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={horse.image}
                  className="card-img-top"
                  alt={horse.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-dark">{horse.name}</h5>
                  <p className="card-text text-secondary">{horse.description}</p>
                  <ul className="list-unstyled mb-3 small">
                    <li><strong>Breed:</strong> {horse.breed}</li>
                    <li><strong>Age:</strong> {horse.age}</li>
                    <li><strong>Location:</strong> {horse.location}</li>
                    <li><strong>Price:</strong> ₹{horse.price}</li>
                  </ul>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-primary px-3"
                      onClick={() => handleAddToCart(horse)}
                    >
                      🛒 Add to Cart
                    </button>
                    <button
                      className="btn btn-success px-3"
                      onClick={() => handleBuyNow(horse)}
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

export default Horses;
