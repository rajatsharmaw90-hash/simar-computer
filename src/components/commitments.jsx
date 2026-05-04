import React from "react";
import { Link } from "react-router-dom";

function Commitment(){
    return(
        <div className="container" id="Commitment-container">
            <h1>OUR COMMITMENT</h1>
            <p>From quick delivery to product protection, we are dedicated to giving you a smooth and worry-free shopping experience.</p>

            <div className="row" id="commitment-row">
                <div className="col-4" id="commitment-card">
                    <img src="./src/assets/express-delivery.svg" alt=""  className="img-fluid"/>
                    <h4>Fast Delivery</h4>
                    <p className="text-muted">We offer same-day delivery on selected orders to ensure you receive your products without unnecessary delays. Our focus is on speed, reliability, and a seamless delivery experience.</p>
                </div>
                 <div className="col-4" id="commitment-card">
                    <img src="./src/assets/shield.svg" alt=""  className="img-fluid"/>
                    <h4>Product Insurance Available</h4>
                    <p className="text-muted">Protect your devices from unexpected damage and manufacturing defects for complete peace of mind.Enjoy worry-free usage with protection against damage, defects.</p>
                </div>
                 <div className="col-4" id="commitment-card">
                    <img src="./src/assets/money-bag.svg" alt=""  className="img-fluid"/>
                    <h4>Competitive Pricing</h4>
                    <p className="text-muted">Buy authentic products at unbeatable prices with complete confidence. Genuine products. Best prices. Guaranteed. Shop original products with pricing that reflects true value.</p>
                </div>
            </div>

            <Link to="/"><button className="commitment-btn">Learn more</button></Link>
    
        </div>
    )
}

export default Commitment;