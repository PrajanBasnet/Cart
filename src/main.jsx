import { createRoot } from 'react-dom/client'
import {  RouterProvider } from 'react-router';
import './index.css'
import { Router } from './routes.jsx';


createRoot(document.getElementById('root')).render(
    <RouterProvider router={Router} ></RouterProvider>
)
