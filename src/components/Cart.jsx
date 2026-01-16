import { useContext } from "react"
import { MyCartContext } from "./CartContext"
import { Link } from "react-router";


export function Cart() {
  const context = useContext(MyCartContext);

  const { cartItems, totalPrice, deleteItem } = context;

  return (
    <div>
      {cartItems.map((item, index) => (
        <div key={index} className="flex flex-col shadow-xl p-4 m-3">
          <div>
            <img src={item.image} width={40} height={40} alt="" />
            <p>{item.title}</p>
          
            <p>Quantity: {item.quantity}</p>
            <button onClick={() => deleteItem(item.id)} className="border bg-red-500 text-white p-1 w-30 hover:bg-red-300 cursor-pointer">Delete</button>
          </div>
        </div>
      ))}
      <div>
        <p><b>Total:</b>{totalPrice()}</p>
      </div>

    </div>
  )
}