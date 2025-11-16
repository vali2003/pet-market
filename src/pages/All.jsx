import { useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function All() {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (pet) => {
    addToCart(pet);
    alert(`${pet.name} added to cart 🛒`);
  };

  const handleBuyNow = (pet) => {
    alert(`You selected to buy ${pet.name} for ₹${pet.price} 💰`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🐾 All Pets Available</h2>
      <div className="row">
        {pets.map((pet) => (
          <div className="col-md-4 mb-4" key={pet.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={pet.image}
                className="card-img-top"
                alt={pet.name}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{pet.name}</h5>
                <p className="card-text">{pet.description}</p>
                <ul className="list-unstyled mb-3">
                  <li><strong>Category:</strong> {pet.category}</li>
                  <li><strong>Breed:</strong> {pet.breed}</li>
                  <li><strong>Age:</strong> {pet.age}</li>
                  <li><strong>Location:</strong> {pet.location}</li>
                  <li><strong>Price:</strong> ₹{pet.price}</li>
                </ul>

                <div className="mt-auto d-flex justify-content-between">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => handleAddToCart(pet)}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className="btn btn-success"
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
    </div>
  );
}

export default All;
