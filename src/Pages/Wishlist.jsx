import React, { useEffect, useState } from "react";

const Wishlist = () => {
  const [wishlist, setWishList] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("wishlist"));
    if (savedList) setWishList(savedList);
  }, []);

  const sortedItems = (() => {
    if (sortOrder === "price-asc") {
      return [...wishlist].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-des") {
      return [...wishlist].sort((a, b) => b.price - a.price);
    } else {
      return wishlist;
    }
  })();

  const handleRemove = (id) => {
    const updatedList = wishlist.filter((item) => item.id !== id);
    setWishList(updatedList);
    localStorage.setItem("wishlist", JSON.stringify(updatedList));
  };

  return (
    <div>
      <div className="flex justify-between py-3 items-center p-4 mx-auto">
        <h1 className="text-xl font-semibold">
          Wishlist Products{" "}
          <span className="text-sm text-gray-500">
            ({sortedItems.length}) Product Added.
          </span>
        </h1>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by price</option>
            <option value="price-asc">Low-&gt;High</option>
            <option value="price-des">High-&gt;Low</option>
          </select>
        </label>
      </div>
      <div className="space-y-4">
        {sortedItems.map((p) => (
          <div
            key={p.id}
            className="card card-side bg-base-100 border-1 border-black-300 shadow-lg"
          >
            <figure className=" h-48 overflow-hidden">
              <img
                className="w-40 object-cover"
                src={p.image}
                alt="furniture"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{p.name}</h2>
              <p>Category : {p.category}</p>
              <div className="flex items-center pr-4">
                <p className=" font-semibold">Price : ${p.price}</p>
                <button
                  onClick={() => handleRemove(p.id)}
                  className="btn btn-outline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
