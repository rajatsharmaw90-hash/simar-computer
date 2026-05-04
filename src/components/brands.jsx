import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

function Brands(){
    const [data, setData] = useState([])

    useEffect(()=>{
        axios
        .get("http://localhost:5000/api/brands")
        .then((res) =>{
            setData(res.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    })
    return(
        <div className="container">
            <h1 className="brand-h1">ASSOCIATED BRANDS</h1>
              <div className="row">
                {data.map((item, idx)=>(
                    <div className="col-lg-3 brands" key={idx} >
                        <img src={item.image_url} alt="" className='img-fluid'/>

                    </div>
                ))}
              </div>
        </div>
    )
}

export default Brands;