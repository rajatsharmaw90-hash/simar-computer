import React, { useEffect, useState } from "react";
import axios from "axios";

function Hero() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/hero")
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="container">
      <div className="row">
       {data[0] && (
        <img src={data[0].image_url}/>
       )}
      </div>

      <div className="row" id="hero-2">
        <div className="col-md-6 box">
         {data[1] && (
        <img src={data[1].image_url} className="img-fluid"/>
       )}
        </div>
        <div className="col-md-6 box">
          {data[2] && (
        <img src={data[2].image_url} className="img-fluid"/>
       )}
        </div>
      </div>
    </div>
  );
}

export default Hero;
