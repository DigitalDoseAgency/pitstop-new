'use client'
import React, { useState } from 'react'
import styles from './vehiclesListing.module.css'
import BuyAndSellCard from '../../../../../components/ResuableCards/BuyAndSellCard/BuyAndSellCard'
import rollsRoyce from '../../../../../../public/BuyAndSellAssets/vehiclesListing/rollsRoyce.svg'
import ninjaPng from '../../../../../../public/BuyAndSellAssets/vehiclesListing/ninjaPng.svg'
import HayabusaPng from '../../../../../../public/BuyAndSellAssets/vehiclesListing/HayabusaPng.svg'

const VehiclesListing = ({activeTab}) => {
    const [favoriteItems, setFavoriteItems] = useState([]);

    const toggleFavorite = (id) => {
        setFavoriteItems(prev => 
            prev.includes(id) 
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    };

    const handleViewDetails = (id) => {
        console.log(`View details for vehicle ${id}`);
        // Add your navigation logic here
    };

    const CarData = [
        {
            id: 4,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 5,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 6,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 7,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 8,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 9,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 10,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 11,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        },
        {
            id: 12,
            vehicleImg: rollsRoyce,
            vehicleName: "Rolls Royce Ghost",
            manufactureYear: "2016",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Automatic",
            owner: "1st",
            price: "AED 2,399,000"
        }
    ];

    const BikeData = [
        {
            id: 4,
            vehicleImg: ninjaPng,
            vehicleName: "KAWASAKI NINJA",
            manufactureYear: "2018",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 45,000"
        },
        {
            id: 5,
            vehicleImg: ninjaPng,
            vehicleName: "KAWASAKI NINJA",
            manufactureYear: "2018",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 45,000"
        },
        {
            id: 6,
            vehicleImg: ninjaPng,
            vehicleName: "KAWASAKI NINJA",
            manufactureYear: "2018",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 45,000"
        },
        {
            id: 7,
            vehicleImg: ninjaPng,
            vehicleName: "KAWASAKI NINJA",
            manufactureYear: "2018",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 45,000"
        },
        {
            id: 8,
            vehicleImg: ninjaPng,
            vehicleName: "KAWASAKI NINJA",
            manufactureYear: "2018",
            kilometers: "7,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 45,000"
        },
        {
            id: 9,
            vehicleImg: HayabusaPng,
            vehicleName: "Suzuki Hayabusa",
            manufactureYear: "2020",
            kilometers: "5,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 65,000"
        },
        {
            id: 10,
            vehicleImg: HayabusaPng,
            vehicleName: "Suzuki Hayabusa",
            manufactureYear: "2020",
            kilometers: "8,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 62,000"
        },
        {
            id: 11,
            vehicleImg: HayabusaPng,
            vehicleName: "Suzuki Hayabusa",
            manufactureYear: "2020",
            kilometers: "3,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 68,000"
        },
        {
            id: 12,
            vehicleImg: HayabusaPng,
            vehicleName: "Suzuki Hayabusa",
            manufactureYear: "2020",
            kilometers: "4,000",
            fuelType: "Petrol",
            transmission: "Manual",
            owner: "1st",
            price: "AED 66,000"
        }
    ];

    return (
        <>
            <main id={styles['cards-main-section']}>
                <div className={styles['VehiclesListing']}>
                    {activeTab === "Cars" && (
                        <div className={styles['cards-grid']}>
                            {CarData.map((car) => (
                                <BuyAndSellCard
                                    key={car.id}
                                    // vehicleImg={car.vehicleImg}
                                    vehicleName={car.vehicleName}
                                    manufactureYear={car.manufactureYear}
                                    kilometers={car.kilometers}
                                    fuelType={car.fuelType}
                                    transmission={car.transmission}
                                    owner={car.owner}
                                    price={car.price}
                                    isFav={favoriteItems.includes(car.id)}
                                    onToggleFav={() => toggleFavorite(car.id)}
                                    onViewDetails={() => handleViewDetails(car.id)}
                                />
                            ))}
                        </div>
                    )}

                    {activeTab === "Bikes" && (
                        <div className={styles['cards-grid']}>
                            {BikeData.map((bike) => (
                                <BuyAndSellCard
                                    key={bike.id}
                                    vehicleImg={bike.vehicleImg}
                                    vehicleName={bike.vehicleName}
                                    manufactureYear={bike.manufactureYear}
                                    kilometers={bike.kilometers}
                                    fuelType={bike.fuelType}
                                    transmission={bike.transmission}
                                    owner={bike.owner}
                                    price={bike.price}
                                    isFav={favoriteItems.includes(bike.id)}
                                    onToggleFav={() => toggleFavorite(bike.id)}
                                    onViewDetails={() => handleViewDetails(bike.id)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    )
}

export default VehiclesListing