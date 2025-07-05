import React, { useEffect, useRef, useState } from 'react'
import './sparePart.css'
import WorkerImage from './assets/WorkerImage.png'
import Engine from './assets/Engine.png'
import BrakeParts from './assets/BrakeParts.png'
import Tires from './assets/Tires.png'
import LightingAndElectrical from './assets/LightingAndElectrical.png'
import Suspension from './assets/Suspension.png'
import Engine2 from './assets/Engine2.png'
import searchIcon from './assets/searchIcon.svg'
import symbolChat from './assets/symbolChat.svg'
import modelSvg from './assets/modelSvg.svg'
import calender from './assets/calender.svg'
import downArrow from './assets/downArrow.svg'
import partType from './assets/partType.svg'
import price from './assets/price.svg'
import engineSvg from './assets/engineSvg.svg'
import Arrowright from './assets/Arrowright1.png'
import Car from './assets/Car.png'
import breakPadsSvg from './assets/breakPadsSvg.svg'
import tiresSvg from './assets/tiresSvg.svg'
import LightingAndElectricalSvg from './assets/LightingAndElectricalSvg.svg'
import suspensionSvg from './assets/suspensionSvg.svg'

const SparePart = () => {

    //Parts section logic 


    const [partInput1, setPartInput1] = useState('');
    const [partInput2, setPartInput2] = useState('');
    const [data, setData] = useState([]);
    const [filter, setFilter] = useState([]);


    useEffect(() => {
        const data = [
            {
                id: 1,
                name: "Engine",
                ADR: 899.00,
                imgSrc: Engine,
            },
            {
                id: 2,
                name: "BrakeParts",
                ADR: 899.00,
                imgSrc: BrakeParts,
            },
            {
                id: 3,
                name: "Tires",
                ADR: 899.00,
                imgSrc: Tires,
            },
            {
                id: 4,
                name: "LightingAndElectrical",
                ADR: 899.00,
                imgSrc: LightingAndElectrical,
            },
            {
                id: 5,
                name: "Suspension",
                ADR: 899.00,
                imgSrc: Suspension,
            },
            {
                id: 6,
                name: "Engine2",
                ADR: 899.00,
                imgSrc: Engine2,
            }
        ]
        setData(data)
    }, [])

    useEffect(() => {
        const query1 = partInput1.toLowerCase();
        const query2 = partInput2.toLowerCase();
      
        if (query1 === '' && query2 === '') {
          setFilter([]);
        } else {
          const filterData = data.filter((e) => {
            return (
              e.name.toLowerCase().includes(query1) &&
              e.name.toLowerCase().includes(query2)
            );
          });
          setFilter(filterData);
        }
      }, [partInput1, partInput2, data]);
      
      const productsToDisplay =
      partInput1 === '' && partInput2 === '' ? data : filter;
    



    //sidebar filter logic----------

    const [isOpenModel, setIsOpenModel] = useState(false);
    const [isOpenYear, setIsOpenYear] = useState(false);
    const [isOpenPart, setIsOpenPart] = useState(false);
    const [isOpenPrice, setIsOpenPrice] = useState(false);
    const [isOpenEngine, setIsOpenEngine] = useState(false);
    const [isOpenBreakPad, setIsOpenBreakPad] = useState(false);
    const [isOpenTires, setIsOpenTires] = useState(false);
    const [isOpenLighting, setIsOpenLighting] = useState(false);
    const [isOpenSuspension, setIsOpenSuspension] = useState(false);

    const [minYear] = useState(2000);
    const [maxYear] = useState(2025);
    const [minVal, setMinVal] = useState(2000);
    const [maxVal, setMaxVal] = useState(2025);


    const range = useRef(null);

    useEffect(() => {
        const rangeWidth = maxYear - minYear;
        const left = ((minVal - minYear) / rangeWidth) * 100;
        const right = ((maxVal - minYear) / rangeWidth) * 100;
        if (range.current) {
            range.current.style.left = `${left}%`;
            range.current.style.width = `${right - left}%`;
        }
    }, [minVal, maxVal, minYear, maxYear]);



    const [minPrice] = useState(1000);
    const [maxPrice] = useState(50000);
    const [minPriceVal, setMinPriceVal] = useState(1000);
    const [maxPriceVal, setMaxPriceVal] = useState(50000);

    const priceRange = useRef(null);

    useEffect(() => {
        const rangeWidth = maxPrice - minPrice;
        const left = ((minPriceVal - minPrice) / rangeWidth) * 100;
        const right = ((maxPriceVal - minPrice) / rangeWidth) * 100;
        if (priceRange.current) {
            priceRange.current.style.left = `${left}%`;
            priceRange.current.style.width = `${right - left}%`;
        }
    }, [minPriceVal, maxPriceVal, minPrice, maxPrice]);


    return (
        <>
            <div className="banner">
                <img id='WorkerImage' src={WorkerImage} alt="WorkerImage" />
                <div className="banner-text">
                    <h2 id='primary-heading'>Find Spare Parts for Your </h2>
                    <h1 id='yellow-text'>Car or Bike</h1>
                    <p id='secondary-heading'>From Engines to Lights, We’ve Got Everything You Need!</p>
                </div>
            </div>

            <main className='spare-parts-section'>
                <div className='filter-section'>
                    <section id='blank-box'></section>

                    <section id="filter-function">
                        <h1 id='filter-function-heading' >Filter</h1>
                        <input type="text" id='filter-function-input'
                            value={partInput2}
                            onChange={(e) => setPartInput2(e.target.value)} />





                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={modelSvg} alt="modelSvg" />
                                    <h1>Model</h1>
                                </div>

                                <div onClick={() => setIsOpenModel(!isOpenModel)} className={isOpenModel ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>

                            {isOpenModel && <div className="filter-content">
                                <span>range</span>
                            </div>}

                        </div>


                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={calender} alt="calender" />
                                    <h1>Year</h1>
                                </div>

                                <div onClick={() => setIsOpenYear(!isOpenYear)} className={isOpenYear ? "rotate-down" : "rotate-none"} id='down-arrow' ><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenYear && <div className="filter-content">


                                <div className="range-years">
                                    <span>{minVal}</span>
                                    <span>{maxVal}</span>
                                </div>

                                <div className="slider-wrapper">
                                    <div className="slider-container">
                                        <input
                                            className="years-input"
                                            type="range"
                                            min={minYear}
                                            max={maxYear}
                                            value={minVal}
                                            onChange={(e) => setMinVal(Math.min(Number(e.target.value), maxVal - 1))}
                                        />
                                        <input
                                            type="range"
                                            min={minYear}
                                            max={maxYear}
                                            value={maxVal}
                                            onChange={(e) => setMaxVal(Math.max(Number(e.target.value), minVal + 1))}
                                            className="thumb thumb-right"
                                        />
                                        <div className="slider-track" />
                                        <div className="slider-range" ref={range} />
                                    </div>
                                </div>





                                <div className="minimum-maximum">
                                    <span>Minimum</span>
                                    <span>Maximum</span>
                                </div>
                            </div>}
                        </div>

                        <div className="yellow-line"></div>



                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={partType} alt="price" />
                                    <h1>PartType</h1>
                                </div>

                                <div onClick={() => setIsOpenPart(!isOpenPart)} className={isOpenPart ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenPart && <div className="filter-content">
                                <span>range</span>
                            </div>}
                        </div>


                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={price} alt="price" />
                                    <h1>Price</h1>
                                </div>

                                <div onClick={() => setIsOpenPrice(!isOpenPrice)} className={isOpenPrice ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenPrice && <div className="filter-content">
                                <div className="range-years">
                                    <span>{minPriceVal}</span>
                                    <span>{maxPriceVal}</span>
                                </div>

                                <div className="slider-wrapper">
                                    <div className="slider-container">
                                        <input
                                            type="range"
                                            min={minPrice}
                                            max={maxPrice}
                                            value={minPriceVal}
                                            onChange={(e) =>
                                                setMinPriceVal(Math.min(Number(e.target.value), maxPriceVal - 1))
                                            }
                                            className="thumb thumb-left"
                                        />
                                        <input
                                            type="range"
                                            min={minPrice}
                                            max={maxPrice}
                                            value={maxPriceVal}
                                            onChange={(e) =>
                                                setMaxPriceVal(Math.max(Number(e.target.value), minPriceVal + 1))
                                            }
                                            className="thumb thumb-right"
                                        />
                                        <div className="slider-track" />
                                        <div className="slider-range" ref={priceRange} />
                                    </div>
                                </div>

                                <div className="minimum-maximum">
                                    <span>Minimum</span>
                                    <span>Maximum</span>
                                </div>

                            </div>}
                        </div>

                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={engineSvg} alt="engineSvg" />
                                    <h1>Engines</h1>
                                </div>

                                <div onClick={() => setIsOpenEngine(!isOpenEngine)} className={isOpenEngine ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenEngine && <div className="filter-content">
                                <span>range</span>
                            </div>}
                        </div>

                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={breakPadsSvg} alt="breakPadsSvg" />
                                    <h1>BreakPads</h1>
                                </div>

                                <div onClick={() => setIsOpenBreakPad(!isOpenBreakPad)} className={isOpenBreakPad ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenBreakPad && <div className="filter-content">
                                <span>range</span>
                            </div>}
                        </div>

                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={tiresSvg} alt="tiresSvg" />
                                    <h1>Tires</h1>
                                </div>

                                <div onClick={() => setIsOpenTires(!isOpenTires)} className={isOpenTires ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenTires && <div className="filter-content">
                                <span>range</span>
                            </div>}
                        </div>


                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={LightingAndElectricalSvg} alt="tiresSvg" />
                                    <h1>LightingAndElectrical</h1>
                                </div>

                                <div onClick={() => setIsOpenLighting(!isOpenLighting)} className={isOpenLighting ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenLighting && <div className="filter-content">
                                <span>range</span>
                            </div>}
                        </div>

                        <div className="yellow-line"></div>

                        <div className="model-filter-container">
                            <div className="filter-header">
                                <div id='model-text'>
                                    <img src={suspensionSvg} alt="tiresSvg" />
                                    <h1>Suspension&Steering</h1>
                                </div>

                                <div onClick={() => setIsOpenSuspension(!isOpenSuspension)} className={isOpenSuspension ? "rotate-down" : "rotate-none"} id='down-arrow'><img src={downArrow} alt="DowArrowIcon" /></div>
                            </div>
                            {isOpenSuspension && <div className="filter-content">
                                <span>range</span>
                            </div>}
                        </div>
                    </section>
                </div>








                {/* //Parts Section--------------------------------------- */}


                <div className='parts-section'>
                    <h1 id='find-car-text'>Find Your Car And Bike Spare Parts In Few Clicks</h1>
                    <section className='input-field'>
                        <div className='input-container'>
                            <img id='search-icon' src={searchIcon} alt="searchIcon" />
                            <input
                                id='input'
                                type="text"
                                placeholder='Enter Car Make/Model or Part Type'
                                value={partInput1}
                                onChange={(e) => setPartInput1(e.target.value)}
                            />
                        </div>
                        <button className="custom-btn">
                            <span>VIEW ALL PARTS</span>
                            <img src={Arrowright} alt="Arrow Icon" className="arrow-icon" />
                        </button>


                    </section>
                    <div className="product-grid">
                        {productsToDisplay.map((product) => (
                            <div className="product-card" key={product.id}>
                                <img src={product.imgSrc} alt={product.name} className="product-image" />

                                <h3 className="product-name">{product.name}</h3>

                                <div className="product-rating">
                                    <span>⭐⭐⭐⭐⭐</span>
                                    <span className="review-count">97</span>
                                </div>

                                <div className="product-pricing">
                                    <span className="old-price">AED 999.00</span>
                                    <span className="discount">-10%</span>
                                </div>

                                <h2 className="product-price">AED {product.ADR.toFixed(2)}</h2>

                                <div className="chat-icon-button">
                                    <button className="chat-btn"><img src={symbolChat} alt="symbolChat" /></button>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </main>

            <div className="car-banner">
                <div id="car-banner-text">
                    <p>
                        Whether you need to replace a broken part or upgrade your car,
                        <span className="model-text"> Pitstop</span> helps you find the right
                    </p>
                    <p>
                        spare parts at the best prices. Use our easy-to-navigate search tool to
                        filter parts based on make,
                    </p>
                    <p>
                        <span className="model-text">model</span>, <span className='model-text'>condition</span>, and{" "} <span className="model-text">price range</span>.
                    </p>
                </div>
                <img id="car-img" src={Car} alt="car" />
            </div>

        </>
    )
}

export default SparePart
