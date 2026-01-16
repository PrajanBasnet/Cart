import './App.css'
import { CartProvider } from './components/CartContext'
import { Nav } from './components/Nav'
import { Outlet } from 'react-router'

export function App() {


  return (
    <>  
    <CartProvider>
        <Nav></Nav>
        <Outlet></Outlet>
    </CartProvider>
    </>
  )
}

export default App
