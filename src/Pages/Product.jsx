import React from "react";
import useProducts from "../Hooks/useProducts";
import ProductCard from "../Components/ProductCard";

const Product = () => {
  const { products } = useProducts("products");
  return (
    <div>
      <div className="flex justify-between py-5 items-center">
        <h1 className="text-xl font-semibold">All Products </h1>
        <button className="btn btn-outline">Search</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 mx-auto  ">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Product;
