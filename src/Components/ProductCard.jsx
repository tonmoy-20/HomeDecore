import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  const { name, image, price, category, id } = product;

  return (
    <div className="card bg-base-100 border-2 border-gray-400 hover:scale-105 transition ease-in-out shadow-sm py-6 ">
      <figure className=" h-48 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="furniture" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>Catagory : {category}</p>
        <p>Price : ${price}</p>

        <div className="card-actions justify-end">
          <Link
            to={`/product/${id}`}
            className="btn btn-primary cursor-pointer hover:text-lg"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
