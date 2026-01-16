import { createBrowserRouter, RouterProvider } from 'react-router';
import { Home } from './components/Home.jsx';
import { Shop } from './components/Shop.jsx';
import { Cart } from './components/Cart.jsx';

import {App} from "./App.jsx"
import { Data } from './server/Data.jsx';
import { Product } from './components/product/Product.jsx';
export const  Router = createBrowserRouter([
    {
        path:"/",
        element: <App></App>,
        children:[
            {
                path:"/",
                element:<Home></Home>
            },
            {
                path:"/shop",
                element:<Data></Data>
            },
            {
                path:"/cart",
                element:<Cart></Cart>
            },
            {
                path:"/product/:id",
                element:<Product></Product>
            }
        ]
    }
])
