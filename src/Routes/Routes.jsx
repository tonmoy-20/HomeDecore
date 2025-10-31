import { createBrowserRouter, RouterProvider } from "react-router";
import App from "../App";
import Home from "./../Pages/Home";
import Product from "./../Pages/Product";
import MainLayouts from "../Layouts/MainLayouts";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "./../Pages/Wishlist";
import ProductDetails from "../Pages/ProductDetails";

// named export
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading....</p>,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("./furniture.json"),
      },
      {
        path: "/products",
        element: <Product />,
      },
      {
        path: "/wishlist",
        element: <Wishlist />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
    ],
  },
  // {
  //   path: "*",
  //   element: <ErrorPage />,
  // },
]);

console.log(router);
