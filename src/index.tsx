import { createRoot } from "react-dom/client";
import { App } from "./components/App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ShopLazy as Shop } from "@/pages/shop";
import { AboutLazy as About } from "@/pages/about";

const root = document.getElementById( 'root' );

if ( !root ) {
    throw new Error( 'root is undefined' );
}

const container = createRoot( root );

const router = createBrowserRouter( [
    {
        path: "/",
        Component: () => <App/>,
        children: [
            {
                path: "about",
                Component: () => <About/>
            },
            {
                path: "shop",
                Component: () => <Shop/>
            },
        ]
    },
] );

container.render(
    <RouterProvider router={ router }/>
)
