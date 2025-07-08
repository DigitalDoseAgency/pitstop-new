import React, { useState } from 'react' // Import useState
import './vehiclesListing.css'
import Porsche from './assets/porscheImage.svg'
import rollsRoyce from './assets/rollsRoyce.svg'
import Km from './assets/Km.svg'
import petrolIcon from './assets/petrolIcon.svg'
import automatic from './assets/automatic.svg'
import owner from './assets/owner.svg'
import whiteArrow from './assets/whiteArrow.svg'
import ninjaPng from './assets/ninjaPng.svg'
import HayabusaPng from './assets/HayabusaPng.svg'
import { FaRegHeart, FaHeart } from 'react-icons/fa' // Import FaHeart for filled icon


const VehiclesListing = ({activeTab}) => {
    // State to manage the favorited status of each car/bike
    const [favoritedItems, setFavoritedItems] = useState({});

    // Function to toggle favorite status
    const toggleFavorite = (id) => {
        setFavoritedItems(prevFavorites => ({
            ...prevFavorites,
            [id]: !prevFavorites[id] // Toggle the boolean value for the specific item id
        }));
    };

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
            id: 14, // Changed ID to avoid conflict with car cards
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 15, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 16, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 17, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 18, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 19, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 20, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 21, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 22, // Changed ID
            heading: "KAWASAKI NiNJA - 2018",
            distance: "7,000 Km",
            petrol: "Petrol",
            variant: "Automatic",
            ownership: "1st Owner",
            price: "AED 2,399,000",
            image: ninjaPng

        },
        {
            id: 23, // Changed ID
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
                                            {/* Heart icon for car scrollable cards */}
                                            <div className="favorite-icon" onClick={() => toggleFavorite(car.id)}>
                                                {favoritedItems[car.id] ? <FaHeart /> : <FaRegHeart />}
                                            </div>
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
                            <div key={e.id} className="default-card">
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
                        {ScrollableBikeCards.map((bike) => (
                            <div className="scrolling-card" key={bike.id}>
                                <section className='img-section'>
                                    {/* Heart icon for bike scrollable cards */}
                                    <div className="favorite-icon" onClick={() => toggleFavorite(bike.id)}>
                                        {favoritedItems[bike.id] ? <FaHeart /> : <FaRegHeart />}
                                    </div>
                                    <img src={bike.image} alt="bike" id='card-bike-img' />
                                </section>
                                <div className="card-car-content bike-scrollable-card-content">

                                    <h1>{bike.heading}</h1>
                                    <div className='logo-and-text'>
                                        <span>
                                            <img src={Km} alt="Km" />
                                            <h3>{bike.distance}</h3>
                                        </span>
                                        <span>
                                            <img src={petrolIcon} alt="Km" />
                                            <h3>{bike.petrol}</h3>
                                        </span>
                                        <span >
                                            <img src={owner} alt="Km" />
                                            <h3>{bike.ownership}</h3>
                                        </span>

                                    </div>


                                    <div className='price-and-btn bike-price-and-btn'>
                                        <h5>{bike.price}</h5>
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
