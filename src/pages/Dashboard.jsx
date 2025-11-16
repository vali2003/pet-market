// import { useState, useContext } from "react";
// import pets from "../data/pet";
// import { CartContext } from "./CartContext";

// function Dashboard() {
//   const { cart, addToCart, wishlist, addToWishlist, removeFromWishlist } = useContext(CartContext);
//   const [category, setCategory] = useState("All");
//   const [sortType, setSortType] = useState("All");

//   // Filter pets by category
//   let filteredPets = pets.filter(
//     (pet) => category === "All" || pet.category === category
//   );

//   // Sort pets
//   filteredPets = [...filteredPets];
//   switch (sortType) {
//     case "Price: Low to High":
//       filteredPets.sort((a, b) => a.price - b.price);
//       break;
//     case "Price: High to Low":
//       filteredPets.sort((a, b) => b.price - a.price);
//       break;
//     case "Oldest":
//       filteredPets.sort((a, b) => a.id - b.id);
//       break;
//     case "Newest":
//     case "All":
//     default:
//       filteredPets.sort((a, b) => b.id - a.id);
//       break;
//   }

//   const featuredPets = pets.slice(0, 5);

//   const categories = [
//     { name: "All", image: "/images/all.png" },
//     { name: "Cat", image: "/images/cat.png" },
//     { name: "Dog", image: "/images/dog.png" },
//     { name: "Bird", image: "/images/bird.png" },
//     { name: "Rabbit", image: "/images/rabbit.png" },
//     { name: "Horse", image: "/images/horse.png" },
//     { name: "Livestock", image: "/images/livestock.png" },
//     { name: "Poultry", image: "/images/poultry.png" },
//     { name: "Special", image: "/images/special.png" },
//     { name: "Aquatic", image: "/images/aquatic.png" },
//   ];

//   const isInWishlist = (petId) => wishlist.some((item) => item.id === petId);

//   return (
//     <div className="container py-4">
//       <h2 className="text-center mb-4">🐾 Pet Marketplace Dashboard</h2>

//       {/* Featured Pets */}
//       <h5 className="mb-3">⭐ Quick Add Featured Pets</h5>
//       <div className="row mb-4">
//         {featuredPets.map((pet) => (
//           <div key={pet.id} className="col-lg-2 col-md-3 col-6 mb-3">
//             <div className="card h-100 text-center shadow-sm">
//               <img
//                 src={pet.image}
//                 alt={pet.name}
//                 className="card-img-top"
//                 style={{ height: "120px", objectFit: "cover" }}
//               />
//               <div className="card-body p-2">
//                 <h6 className="card-title mb-1">{pet.name}</h6>
//                 <p className="small mb-1">₹{pet.price}</p>
//                 <button
//                   className="btn btn-sm btn-primary me-1"
//                   onClick={() => addToCart(pet)}
//                 >
//                   🛒 Add
//                 </button>
//                 <button
//                   className={`btn btn-sm ${isInWishlist(pet.id) ? "btn-danger" : "btn-outline-danger"}`}
//                   onClick={() =>
//                     isInWishlist(pet.id) ? removeFromWishlist(pet.id) : addToWishlist(pet)
//                   }
//                 >
//                   💖
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Category Cards */}
//       <div className="row mb-3">
//         {categories.map((cat) => (
//           <div key={cat.name} className="col-auto mb-2">
//             <div
//               className={`card text-center p-2 cursor-pointer ${
//                 category === cat.name ? "border-primary border-2" : "border"
//               }`}
//               style={{ width: "100px" }}
//               onClick={() => setCategory(cat.name)}
//             >
//               <img
//                 src={cat.image}
//                 alt={cat.name}
//                 className="card-img-top"
//                 style={{ height: "70px", objectFit: "cover", borderRadius: "8px" }}
//               />
//               <div className="card-body p-1">
//                 <small>{cat.name}</small>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Sort Dropdown */}
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h5>All Pets</h5>
//         <div>
//           <select
//             className="form-select"
//             value={sortType}
//             onChange={(e) => setSortType(e.target.value)}
//           >
//             <option>All</option>
//             <option>Newest</option>
//             <option>Oldest</option>
//             <option>Price: Low to High</option>
//             <option>Price: High to Low</option>
//           </select>
//         </div>
//       </div>

//       {/* Pet Cards */}
//       <div className="row">
//         {filteredPets.map((pet) => (
//           <div key={pet.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
//             <div className="card h-100 shadow-sm">
//               <img
//                 src={pet.image}
//                 className="card-img-top"
//                 alt={pet.name}
//                 style={{ height: "200px", objectFit: "cover" }}
//               />
//               <div className="card-body d-flex flex-column">
//                 <h5 className="card-title">{pet.name}</h5>
//                 <p className="card-text">{pet.description}</p>
//                 <ul className="list-unstyled mb-3">
//                   <li><strong>Category:</strong> {pet.category}</li>
//                   <li><strong>Breed:</strong> {pet.breed}</li>
//                   <li><strong>Age:</strong> {pet.age}</li>
//                   <li><strong>Location:</strong> {pet.location}</li>
//                   <li><strong>Price:</strong> ₹{pet.price}</li>
//                 </ul>
//                 <div className="d-flex mt-auto">
//                   <button
//                     className="btn btn-primary me-2"
//                     onClick={() => addToCart(pet)}
//                   >
//                     🛒 Add to Cart
//                   </button>
//                   <button
//                     className={`btn ${isInWishlist(pet.id) ? "btn-danger" : "btn-outline-danger"}`}
//                     onClick={() =>
//                       isInWishlist(pet.id) ? removeFromWishlist(pet.id) : addToWishlist(pet)
//                     }
//                   >
//                     💖
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;
import { useState, useContext } from "react";
import pets from "../data/pet";
import { CartContext } from "./CartContext";

function Dashboard() {
  const { cart, addToCart, wishlist, addToWishlist, removeFromWishlist } =
    useContext(CartContext);
  const [category, setCategory] = useState("All");
  const [sortType, setSortType] = useState("All");

  // Filter pets by category
  let filteredPets = pets.filter(
    (pet) => category === "All" || pet.category === category
  );

  // Sort pets
  filteredPets = [...filteredPets];
  switch (sortType) {
    case "Price: Low to High":
      filteredPets.sort((a, b) => a.price - b.price);
      break;
    case "Price: High to Low":
      filteredPets.sort((a, b) => b.price - a.price);
      break;
    case "Oldest":
      filteredPets.sort((a, b) => a.id - b.id);
      break;
    case "Newest":
    case "All":
    default:
      filteredPets.sort((a, b) => b.id - a.id);
      break;
  }

  const featuredPets = pets.slice(0, 5);

  const categories = [
    { name: "All", image: "/images/all.png" },
    { name: "Cat", image: "/images/cat.png" },
    { name: "Dog", image: "/images/dog.png" },
    { name: "Bird", image: "/images/bird.png" },
    { name: "Rabbit", image: "/images/rabbit.png" },
    { name: "Horse", image: "/images/horse.png" },
    { name: "Livestock", image: "/images/livestock.png" },
    { name: "Poultry", image: "/images/poultry.png" },
    { name: "Special", image: "/images/special.png" },
    { name: "Aquatic", image: "/images/aquatic.png" },
  ];

  const carouselImages = [
    {
      src: "data:image/jpeg;base64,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",
      caption: "Find Your Perfect Pet Companion 🐶🐱",
    },
    {
      src: "data:image/jpeg;base64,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",
      caption: "Adopt, Don’t Shop — Give Them a Home 💕",
    },
    {
      src: "data:image/jpeg;base64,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",
      caption: "Top Deals on Pets & Accessories 🐾",
    },
  ];

  const isInWishlist = (petId) => wishlist.some((item) => item.id === petId);

  return (
    <div className="container py-4">
      {/* 🌟 Carousel Section */}
      <div id="petCarousel" className="carousel slide mb-4 shadow-sm" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#petCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-label={`Slide ${index + 1}`}
            ></button>
          ))}
        </div>
        <div className="carousel-inner rounded-3">
          {carouselImages.map((img, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <img
                src={img.src}
                className="d-block w-100"
                style={{ height: "350px", objectFit: "cover" }}
                alt={`Slide ${index + 1}`}
              />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-2 p-2">
                <h5 className="text-light">{img.caption}</h5>
              </div>
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#petCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#petCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* 🐾 Dashboard Heading */}
      <h2 className="text-center mb-4">🐾 Pet Marketplace Dashboard</h2>

      {/* Featured Pets */}
      <h5 className="mb-3">⭐ Quick Add Featured Pets</h5>
      <div className="row mb-4">
        {featuredPets.map((pet) => (
          <div key={pet.id} className="col-lg-2 col-md-3 col-6 mb-3">
            <div className="card h-100 text-center shadow-sm">
              <img
                src={pet.image}
                alt={pet.name}
                className="card-img-top"
                style={{ height: "120px", objectFit: "cover" }}
              />
              <div className="card-body p-2">
                <h6 className="card-title mb-1">{pet.name}</h6>
                <p className="small mb-1">₹{pet.price}</p>
                <button
                  className="btn btn-sm btn-primary me-1"
                  onClick={() => addToCart(pet)}
                >
                  🛒 Add
                </button>
                <button
                  className={`btn btn-sm ${
                    isInWishlist(pet.id)
                      ? "btn-danger"
                      : "btn-outline-danger"
                  }`}
                  onClick={() =>
                    isInWishlist(pet.id)
                      ? removeFromWishlist(pet.id)
                      : addToWishlist(pet)
                  }
                >
                  💖
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Cards */}
      <div className="row mb-3">
        {categories.map((cat) => (
          <div key={cat.name} className="col-auto mb-2">
            <div
              className={`card text-center p-2 cursor-pointer ${
                category === cat.name ? "border-primary border-2" : "border"
              }`}
              style={{ width: "100px" }}
              onClick={() => setCategory(cat.name)}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="card-img-top"
                style={{
                  height: "70px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <div className="card-body p-1">
                <small>{cat.name}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>All Pets</h5>
        <div>
          <select
            className="form-select"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option>All</option>
            <option>Newest</option>
            <option>Oldest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Pet Cards */}
      <div className="row">
        {filteredPets.map((pet) => (
          <div key={pet.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={pet.image}
                className="card-img-top"
                alt={pet.name}
                style={{ height: "200px", objectFit: "cover" }}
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
                <div className="d-flex mt-auto">
                  <button
                    className="btn btn-primary me-2"
                    onClick={() => addToCart(pet)}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className={`btn ${
                      isInWishlist(pet.id)
                        ? "btn-danger"
                        : "btn-outline-danger"
                    }`}
                    onClick={() =>
                      isInWishlist(pet.id)
                        ? removeFromWishlist(pet.id)
                        : addToWishlist(pet)
                    }
                  >
                    💖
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

export default Dashboard;
