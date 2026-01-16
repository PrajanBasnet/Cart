import { useEffect, useState } from "react"
import { Shop } from "../components/Shop.jsx";

export function Data() {
    const [data, setData] = useState([]);
    const [err, setErr] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`There was an Error ${response.status}`);
                }
                return response.json();
            })
            .then((response) => {
                setData(response);
            })
            .catch((err) => setErr(err))
            .finally(() => setLoading(false));
    }, [])

    if(loading) {
        return(
            <div className=" fixed top-0 left-0 w-full flex h-screen  items-center justify-center">
                Loading.....
            </div>
        )
    }
    return (
        <div>
                <Shop data={data}></Shop>
        </div>
    )   
}