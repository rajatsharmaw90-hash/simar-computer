import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

function TopProducts(){
    const [data, setData] = useState([])

    useEffect(() =>{
       axios
       .get("http://localhost:5000/api/topproducts")
       .then((res) =>{
        setData(res.data)
       })
       .catch((err) =>{
        console.log(err)
       })
    })

    return(
        <div className="container">
            <h1 className="brand-h1">Top Products</h1>
            <div className="row">
                {data.map((item, idx)=>(
                    <div className="col-lg-2 col-md-4 col-6 product-card">
                           <div className="product-content">
                                <div className="product-card-top">
                                    <img src={item.image_url} alt="" className="img-fluid" />
                                </div>

                               <div className="product-card-bottom">
                                 <p className="desciption">{item.title}</p>
                                <p className="desciption">{item.desciption}</p>
                                <p>₹{item.price}</p>
                                
                               </div>
<button className="shop-now">Shop now</button>
                           </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TopProducts;