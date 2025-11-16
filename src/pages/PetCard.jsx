import React from "react";

export default function PetCard({ pet }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={pet.image}
          className="card-img-top"
          alt={pet.name}
          style={{ height: "220px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">{pet.name}</h5>
          <p className="card-text">
            <strong>Breed:</strong> {pet.breed} <br />
            <strong>Age:</strong> {pet.age} <br />
            <strong>Price:</strong> ₹{pet.price.toLocaleString()} <br />
            <strong>Location:</strong> {pet.location}
          </p>
        </div>
      </div>
    </div>
  );
}
