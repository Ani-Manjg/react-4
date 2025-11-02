import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import Products from "../pages/Products";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { path: "/", element: <Home />},
            { path: "/products", element: <Products />},
            { path: "/cart", element: <Cart />}
        ],
    },
]);