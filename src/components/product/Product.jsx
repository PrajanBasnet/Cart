import { useParams } from "react-router"
import {  useContext, useEffect, useState } from "react";
import { MyCartContext } from "../CartContext";

export function Product() {


    const { id } = useParams();
    const [item, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);

    const [total, setTotal] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const { addToCart } = useContext(MyCartContext);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((resp) => {
                if (!resp.ok) {
                    throw new Error(`Error ${resp.status}`)
                }
                return resp.json();
            })
            .then((data) => setProduct(data))
            .catch((err) => console.log('error'))
            .finally(() => setLoading(false))

    }, [id]);

    useEffect(() => {
        if (item.price) {
            setTotal(item.price * quantity);
        }
    }, [quantity, item]);

    function cartAdd(){
        addToCart(item,quantity);
        alert("Add To Cart")
    }

  
    if (loading) return <p>Loading.....</p>

    return (

        <div>
            <div className="grid grid-cols-2 h-90">
                <div key={item.id} className=" flex flex-col p-4 items-center justify-center rounded shadow-lg">
                    <img src={item.image} alt="Img" className="w-30 h-30" />
                    <div className="flex flex-col  ">
                        <p>{item.title}</p>
                        <p>{item.rating.rate}</p>
                        <p className="text-orange-600"><b>$</b>{item.price}</p>
                        <div className=" gap-2 mt-2">

                            <input
                                type="number"
                                min="0"
                                placeholder="0"
                                className="border px-2 py-2 w-20 text-center rounded"
                                value={quantity}
                                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                            />
                            <button onClick={() => cartAdd()} className="bg-orange-600 px-6 py-2 m-1 text-white rounded hover:bg-orange-700 transition">
                                Add to Cart
                            </button>
                        </div>

                    </div>
                </div>
                <section className="flex  justify-center ">

                    <div className="text-center flex flex-col items-center  p-9 rounded-lg shadow-md">
                        <h2 className="font-extralight text-3xl mb-4">Total Amount</h2>

                        <div>
                            <hr className="border-dotted border-t-2" />

                            <div className="grid grid-cols-2 gap-x-4 text-left">
                                <p><b>Item:</b></p>
                                <p>{quantity}</p>
                                <p><b>Price:</b></p>
                                <p>{item.price}</p>

                            </div>
                            <hr className="border-dotted border-t-2" />
                            <div className="grid grid-cols-2 gap-x-4 text-left">
                                <p><b>Total:</b></p>
                                <p>{total}</p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>


    )
}