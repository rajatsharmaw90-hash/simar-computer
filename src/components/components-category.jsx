import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Category() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/category")
      .then((res) => {
        
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className="container-fluid" id="component-whole-container">
      <div className="container "id="component-container">
      <h1 className=" component-h1 fw-bolder">COMPUTER COMPONENTS</h1>
      <h5 className="component-h5">Explore high-quality components built for performance, reliability, and future upgrades.</h5>
      <div className="row">
        <div className="col-lg-3 col-6">
          <div className="card-1">
            {data[0] && (
              <>
                <div className="card-left d-flex">
                  
                    <h4 className="card-title fw-bold">{data[0].title}</h4>
                  <h5 className="bg-transparent">{data[0].features}</h5>
                  <p className="bg-transparent">{data[0].price}</p>
                  <Link to="/gpu"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex">
                  <img
                    src={data[0].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
        <div className="col-lg-3 col-6">
           <div className="card-2">
            {data[1] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[1].title}</h4>
                <h5 className="bg-transparent">{data[1].features}</h5>
                  <p className="bg-transparent">{data[1].price}</p>
                   <Link to="/cpu"><button className="card-btn">{data[0].button}</button> </Link>
                  
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[1].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
        <div className="col-lg-3 col-6">
          <div className="card-3">
            {data[2] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[2].title}</h4>
                  <h5 className="bg-transparent">{data[2].features}</h5>
                  <p className="bg-transparent">{data[2].price}</p>
                  <Link to="/case"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[2].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
         <div className="col-lg-3 col-6">
          <div className="card-4">
            {data[3] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[3].title}</h4>
                  <h5 className="bg-transparent">{data[3].features}</h5>
                  <p className="bg-transparent">{data[3].price}</p>
                  <Link to="/hdd"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[3].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
         <div className="col-lg-3 col-6">
          <div className="card-5">
            {data[4] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[4].title}</h4>
                  <h5 className="bg-transparent">{data[4].features}</h5>
                  <p className="bg-transparent">{data[4].price}</p>
                  <Link to="/ssd"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[4].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
         <div className="col-lg-3 col-6">
          <div className="card-6">
            {data[5] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[5].title}</h4>
                  <h5 className="bg-transparent">{data[5].features}</h5>
                  <p className="bg-transparent">{data[5].price}</p>
                  <Link to="/motherboard"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[5].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
         <div className="col-lg-3 col-6">
          <div className="card-7">
            {data[6] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[6].title}</h4>
                  <h5 className="bg-transparent">{data[6].features}</h5>
                  <p className="bg-transparent">{data[6].price}</p>
                  <Link to="/psu"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[6].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
         <div className="col-lg-3 col-6">
          <div className="card-8">
            {data[7] && (
              <>
                <div className="card-left d-flex ">
                  <h4 className="card-title fw-bold">{data[7].title}</h4>
                  <h5 className="bg-transparent">{data[7].features}</h5>
                  <p className="bg-transparent">{data[7].price}</p>
                  <Link to="/ram"><button className="card-btn">{data[0].button}</button> </Link>
                </div>
                <div className="card-img d-flex ">
                  <img
                    src={data[7].image_url}
                    alt=""
                    className="img-fluid card-img"
                  />
                </div>
              </>
            )}
          </div>
        </div>
         
      </div>
    </div>
    </div>
  );
}
export default Category;
