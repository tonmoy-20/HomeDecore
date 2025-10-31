import React from "react";
import { Link, useLoaderData } from "react-router";
import ProductCard from "../Components/ProductCard";
import useProducts from "../Hooks/useProducts";

const Home = () => {
  const { products, loading, error } = useProducts();

  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      <div className="flex justify-between py-3 items-center p-4 mx-auto">
        <h1 className="text-xl font-semibold">Featured Products </h1>
        <Link className="btn btn-outline" to="/products">
          All Products
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 mx-auto  ">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
