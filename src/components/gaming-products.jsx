import { useState, useEffect } from "react"
import React from 'react';
import axios from "axios";
import { Link } from "react-router-dom";

function GamingProducts(){

    const [data, setData] = useState([])

    useEffect(() =>{
        axios
        .get("http://localhost:5000/api/gamingcategory")
        .then((res) =>{
            setData(res.data)
            console.log(res.data)
        })
        .catch((error) =>{
            console.log(error)
        })
    }, [])
    return (
        <div className="container">
            <div className="top-gaming-elements d-flex justify-content-between">
                <h1>New Arrivals</h1>
                <button className="more">More <i class="fa-solid fa-arrow-down"></i> </button>
            </div>
            <div className="row" >
               {data.map((item, idx) =>(
            
                <div className="col-lg-3 col-6 gaming" key={idx}>
                    
                    <div className="gaming-specs">
                      
                        <div className="gaming-card-top">
                            <img src={item.image_url} alt="" className="img-fluid"/>
                        </div>

                  
                      <div className="gaming-card-bottom">
                          <p>{item.title}</p>
                        <p className="description">{item.description}</p>
                        <button className="shop-now">Shop now</button>
                      
                      </div>
                    </div>
                    
                </div>
               ))}
                
            </div>
        </div>
    )
}

export default GamingProducts;