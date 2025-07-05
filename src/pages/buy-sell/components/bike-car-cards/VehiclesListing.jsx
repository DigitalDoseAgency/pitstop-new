import React from 'react'
import './vehiclesListing.css'
import Porsche from './assets/porscheImage.svg'
import rollsRoyce from './assets/rollsRoyce.svg'
// import whiteBackroungVactor from './assets/whiteBackroungVactor.svg'
import Km from './assets/Km.svg'
import petrolIcon from './assets/petrolIcon.svg'
import automatic from './assets/automatic.svg'
import owner from './assets/owner.svg'
import whiteArrow from './assets/whiteArrow.svg'
import ninjaPng from './assets/ninjaPng.svg'
import HayabusaPng from './assets/HayabusaPng.svg'
import { FaRegHeart } from 'react-icons/fa'


const VehiclesListing = ({activeTab}) => {
    const DefaultCards = [
        {
            id: 1,
            heading: "Porsche 911- 2017",
            petrol: "Petrol",
            automatic: "Automatic",
            carImage: Porsche
        },
        {

            id: 2,
            heading: "Porsche 911- 2017",
            petrol: "Petrol",
            automatic: "Automatic",
            carImage: Porsche
        },
        {
            id: 3,
            heading: "Porsche 911- 2017",
            petrol: "Petrol",
            automatic: "Automatic",
            carImage: Porsche
        }
    ]
    const DefaultBikeCards = [
        {
            id: 1,
            heading: "Suzuki Hayabusa",
            petrol: "Petrol",
            automatic: "Automatic",
            carImage: HayabusaPng,
            ownership: "1st Owner"

        },
        {

            id: 2,
            heading: "Suzuki Hayabusa",
            petrol: "Petrol",
            automatic: "Automatic",
            carImage: HayabusaPng,
            ownership: "1st Owner"

        },
        {
            id: 3,
            heading: "Suzuki Hayabusa",
            petrol: "Petrol",
            automatic: "Automatic",
            carImage: HayabusaPng,
            ownership: "1st Owner"
        }
    ]

    const ScrollableCards = [
        {
            id: 4,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 5,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 6,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 7,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 8,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 9,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 10,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 11,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 12,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        },
        {
            id: 13,
            heading: "Rolls Royce Ghost- 2016",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: rollsRoyce

        }
    ]

    const ScrollableBikeCards = [

        {
            id: 4,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 5,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 6,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 7,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 8,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 9,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 10,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 11,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 12,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 13,
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        }

    ]
    return (
        <>
            <main id='cards-main-section'>
                  <div className='VehiclesListing'>


                  {activeTab === "Cars" && (
                    <><div className={`default-cards-section `}>
                            {DefaultCards.map((e) => (
                                <div key={e.id} className="default-card" style={{ backgroundImage: `url(${e.carImage})` }}>
                                    <h1>{e.heading}</h1>
                                    <div className="card-info">
                                        <span className="dot-text">Petrol</span>
                                        <span className="dot-text">Automatic</span>
                                    </div>
                                    <button><p>View Details</p></button>
                                </div>
                            ))}
                        </div>
                        
                        <div className={`container-for-scrollable-card `}>
                                {ScrollableCards.map((car) => (
                                    <div className="scrolling-card" key={car.id}>
                                        <section className='img-section'>
                                            <FaRegHeart id='dil' />
                                            <img src={car.image} alt="car" />
                                        </section>
                                        <div className="card-car-content">

                                            <h1>{car.heading}</h1>
                                            <div className='logo-and-text'>
                                                <span>
                                                    <img src={Km} alt="Km" />
                                                    <h3>{car.distance}</h3>
                                                </span>
                                                <span>
                                                    <img src={petrolIcon} alt="Km" />
                                                    <h3>{car.petrol}</h3>
                                                </span>
                                                <span>
                                                    <img src={automatic} alt="Km" />
                                                    <h3>{car.variant}</h3>
                                                </span>
                                            </div>
                                            <span id='owner'>
                                                <img src={owner} alt="Km" />
                                                <h3>{car.ownership}</h3>
                                            </span>

                                            <div className='price-and-btn'>
                                                <h5>{car.price}</h5>
                                                <button>
                                                    <span>View Details</span>
                                                    <img src={whiteArrow} alt="whiteArrow" />
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                ))}
                            </div></>)}



           
                    

                



                    {/* Bike Cards------------- */}


                    {activeTab === "Bikes" && (
                    <>

                    <div className={`default-cards-section default-bike-cards`}>
                        {DefaultBikeCards.map((e) => (
                            <div key={e.id} className="default-card" style={{ backgroundImage: `url(${e.carImage}) , backgroundSize: 'cover',   height: '177px', width: '5  00px` }}>
                                <h1>{e.heading}</h1>
                                <div className="card-info">
                                    <span className="dot-text">Petrol</span>
                                    <span className="dot-text">1st owner</span>
                                </div>
                                <button><p>View Details</p></button>
                                <img src= {e.carImage} alt="bike"  id='default-bike-img'/>
                            </div>
                        ))}
                    </div>





                    <div className={`container-for-scrollable-card`}>
                        {ScrollableBikeCards.map((car) => (
                            <div className="scrolling-card" key={car.id}>
                                <section className='img-section'>
                                    <FaRegHeart id='dil2' />
                                    <img src={car.image} alt="car" id='card-bike-img' />
                                </section>
                                <div className="card-car-content">

                                    <h1>{car.heading}</h1>
                                    <div className='logo-and-text'>
                                        <span>
                                            <img src={Km} alt="Km" />
                                            <h3>{car.distance}</h3>
                                        </span>
                                        <span>
                                            <img src={petrolIcon} alt="Km" />
                                            <h3>{car.petrol}</h3>
                                        </span>
                                        <span >
                                            <img src={owner} alt="Km" />
                                            <h3>{car.ownership}</h3>
                                        </span>

                                    </div>


                                    <div className='price-and-btn'>
                                        <h5>{car.price}</h5>
                                        <button>
                                            <span>View Details</span>
                                            <img src={whiteArrow} alt="whiteArrow" />
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

</>
                    )}
                </div>
            </main>
        </>
    )
}

export default VehiclesListing
