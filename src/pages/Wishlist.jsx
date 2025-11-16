import { useContext } from "react";
import { CartContext } from "./CartContext";

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useContext(CartContext);

  if (wishlist.length === 0) return <div className="container py-4"><h3>💛 Wishlist is empty</h3></div>;

  return (
    <div className="container py-4">
      <h2>💛 Wishlist</h2>
      <div className="row">
        {wishlist.map((pet) => (
          <div key={pet.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card h-100 shadow-sm text-center">
              <img
                src={pet.image}
                className="card-img-top"
                alt={pet.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{pet.name}</h5>
                <p className="card-text">₹{pet.price}</p>
                <button
                  className="btn btn-primary btn-sm me-1"
                  onClick={() => addToCart(pet)}
                >
                  🛒 Add to Cart
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromWishlist(pet.id)}
                >
                  ✖ Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
