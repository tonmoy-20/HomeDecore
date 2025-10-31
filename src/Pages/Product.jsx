import React, { useState } from "react";
import useProducts from "../Hooks/useProducts";
import ProductCard from "../Components/ProductCard";

const Product = () => {
  const { products } = useProducts("products");

  const [search, setSearch] = useState("");

  const term = search.trim().toLocaleLowerCase();
  const searchedProducts = term
    ? products.filter((product) =>
        product.name.toLocaleLowerCase().includes(term)
      )
    : products;
  console.log(searchedProducts);

  return (
    <div>
      <div className="flex justify-between py-3 items-center p-4 mx-auto">
        <h1 className="text-xl font-semibold">
          All Products{" "}
          <span className="text-sm text-gray-500">
            ({searchedProducts.length}) Product Found.
          </span>
        </h1>
        <label className="input">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Your Product here"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 mx-auto  ">
        {searchedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Product;
