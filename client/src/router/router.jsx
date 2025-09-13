import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dogs from "../pages/dogs";
import Cats from "../pages/cats";
import Layout from "../layout";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/dogs",
                element: <Dogs />
            },

            {
                path: "/cats",
                element: <Cats />
            }
        ]
    }
])

export default router

