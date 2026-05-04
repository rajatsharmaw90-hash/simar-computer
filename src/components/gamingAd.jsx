import { useState, useEffect} from "react";
import React from "react";
import axios from "axios";

function GamingAd(){

    const [data, setData] = useState([]);

    useEffect(() =>{
      axios
      .get("http://localhost:5000/api/gamingad")
      .then((res) =>{
        setData(res.data)
        
      })
      .catch((err) =>{
        console.log(err)
      })
    })
    return(
        <div className="container mt-5">
           <div className="row">
            <div className="col-lg-6">
               <div >
          {data[2] && (
            <>
            <img src={data[2].image_url} alt="" className="img-fluid" />
            <h4 className="gaming-ad-h4">Unleash your true Gamer</h4>
            </>
          )}
        </div>
            </div>
            <div className="col-lg-6">
                 {/* TOP */}
      <div className="mb-3">
        <div >
          {data[0] && (
            <>
            <img src={data[0].image_url} alt="" className="img-fluid" />
            </>
          )}
        </div>
      </div>

      {/* MIDDLE */}
      <div className="mb-3 flex-grow-2">
        <div >
           {data[1] && (
            <>
            <img src={data[1].image_url} alt="" className="img-fluid" />
            </>
          )}
        </div>
      </div>

     
      
            </div>
           </div>
        </div>
    )
}
export default GamingAd;