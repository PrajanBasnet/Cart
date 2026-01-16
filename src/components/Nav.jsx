import { Link } from "react-router";
import cartImg from "../assets/cart.svg"
import { useContext } from "react";
import { MyCartContext } from "./CartContext"

export function Nav() {
    const context = useContext(MyCartContext);
    const {  getTotalQuantity } = context;
    return (
        <>
            <div className="navBar flex justify-between items-center bg-orange-300 p-6 shadow-lg">
                <Link to='/cart'>
                <img src={cartImg} alt="" height={34} width={30}  />
                <p className="fixed top-3 right-4 text-white">{getTotalQuantity()}</p>
                </Link>
                <div className="flex gap-6 ">
                    <Link to="/" className="hover:text-white">Home</Link>
                    <Link to="/shop" className="hover:text-white">Shop</Link>
                    <Link to="/cart" className="hover:text-white">Cart</Link>
                </div>
            </div>
        </>
    )
}