import React from 'react';
import { Link } from 'react-router-dom';

function BrowseCategory(){
    return(
        <div className='container' id='browse-container'>
            <h1 className='browse-h1'>Browse Latest Gadgets</h1>
           <div className="row" id='browse-row'>
            <div className="col-lg-2 col-4" id='browse-col'>
                <div className="browse-card">
                     <Link to="/speakers">
                     <img src="./src/assets/speaker.svg" alt="" className='img-fluid'/>
                     <p>Speakers</p></Link>
                </div>
            </div>

            <div className="col-lg-2 col-4" id='browse-col'>
                <div className="browse-card">
                    <Link to="/headsets">
                     <img src="./src/assets/wireless-headphones.svg" alt="" className='img-fluid'/>
                     <p>Headsets</p></Link>
                </div>
            </div>

            <div className="col-lg-2 col-4" id='browse-col'>
                <div className="browse-card">
                     <Link to="/earpods">
                     <img src="./src/assets/earbuds.svg" alt="" className='img-fluid'/>
                     <p>Ear Pods</p></Link>
                </div>
            </div>

            <div className="col-lg-2 col-4" id='browse-col'>
                <div className="browse-card">
                     <Link to="/controller">
                     <img src="./src/assets/game-controller.svg" alt="" className='img-fluid'/>
                     <p>Controller</p></Link>
                </div>
            </div>

            <div className="col-lg-2 col-4" id='browse-col'>
                <div className="browse-card">
                     <Link to="/smartwatch">
                     <img src="./src/assets/smart-watch.svg" alt="" className='img-fluid'/>
                     <p>Smart Watch</p></Link>
                </div>
            </div>

            <div className="col-lg-2 col-4" id='browse-col'>
                <div className="browse-card">
                     <Link to="/adapter">
                     <img src="./src/assets/adaptor.svg" alt="" className='img-fluid'/>
                     <p>Adapter</p></Link>
                </div>
            </div>
            
           </div>
        </div>
    )
}

export default BrowseCategory;