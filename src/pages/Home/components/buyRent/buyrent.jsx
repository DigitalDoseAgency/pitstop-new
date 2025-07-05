import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './buyrent.css'; 
import buy from './assets/Buy Car.webp'; 
import rent from './assets/rent-car.webp';

const YourComponent = () => {
  return (
    <div className="card-container container-fluid  ">
      <div className="row flex-nowrap overflow-auto mobile-scroll">
        <div className="col-12 col-md-6">
          <div className="card">
            <div className="image-container">
              <img src={buy} className="card-img-top" alt="Dream Car 1" />
              <button className="btn btn-primary btn-overlay">BUY NOW</button>
            </div>
           
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div className="card">
            <div className="image-container">
              <img src={rent} className="card-img-top" alt="Dream Car 2" />
              <button className="btn btn-primary btn-overlay">BOOK NOW</button>
            </div>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default YourComponent;