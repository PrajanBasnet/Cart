import { useEffect, useState } from "react";
import { Link } from "react-router";
export function Shop({ data }) {
    const [cat,setCategory] = useState(null);
    
    const filterData = cat ? data.filter(item => item.category == cat): data;
    
    return (
        <div>
            <div className="grid grid-cols-[200px_1fr] gap-4 ">
              <div className="shadow-2xl h-auto p-4 col-span-1">
                        <div className="p-3">
                            <h2 className="font-bold text-3xl ">Category</h2>
                            <br />
                            <hr />
                            <ul>
                                <li onClick={()=> setCategory(null)} className="cursor-pointer hover:bg-amber-200">All</li>

                                <li onClick={()=> setCategory("men's clothing")} className="cursor-pointer hover:bg-amber-200">Cloths</li>
                                <li onClick={()=> setCategory("jewelery")} className="cursor-pointer hover:bg-amber-200">Jewelery</li>
                                <li onClick={()=> setCategory("electronics")} className="cursor-pointer hover:bg-amber-200">Electronics</li>
                                <li onClick={()=> setCategory("women's clothing")} className="cursor-pointer hover:bg-amber-200">Women Clothings</li>

                            </ul>
                        </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 ">

                    {filterData.map((item) => (
                        
                        <div key={item.id} className="gap-3 flex flex-col items-center justify-center rounded p-3 shadow-lg  hover:opacity-60  cursor-pointer">
                             <Link to={`/product/${item.id}`}>
                            <img src={item.image} alt="Img" className="w-30 h-30" />
                            <div className="flex flex-col gap-1 ">
                                <p>{item.title}</p>
                                <p>{item.rating.rate}</p>
                                <p className="text-orange-600"><b>$</b>{item.price}</p>
                            </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}