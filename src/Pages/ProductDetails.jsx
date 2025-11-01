import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  console.log(products);
  const product = products.find((p) => String(p.id) === id);
  console.log(product);
  if (loading) return <p>Loading...</p>;

  const { name, image, category, price, description } = product || {};

  const handleAdToWishlist = () => {
    const existingList = JSON.parse(localStorage.getItem("wishlist"));
    console.log(existingList);
    let updatedList = [];
    if (existingList) {
      updatedList = [...existingList, product];
    } else {
      updatedList.push(product);
    }
    localStorage.setItem("wishlist", JSON.stringify(updatedList));
  };

  return (
    <div className="card bg-base-100 border-2 border-gray-400 hover:scale-105 transition ease-in-out shadow-sm py-6 ">
      <figure className=" h-85 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="furniture" />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-bold">{name}</h2>
        <p className="font-semibold text-lg"> {description}</p>
        <p>Category : {category}</p>
        <p>Price : ${price}</p>

        <div className="card-actions justify-end">
          <button
            onClick={handleAdToWishlist}
            className="btn btn-outline cursor-pointer hover:text-lg"
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
