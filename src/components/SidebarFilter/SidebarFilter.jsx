// 'use client'
// import React, { useEffect, useRef, useState } from 'react'
// import Image from 'next/image'
// import Engine from './assets/Engine.png'
// import BrakeParts from './assets/BrakeParts.png'
// import Tires from './assets/Tires.png'
// import LightingAndElectrical from './assets/LightingAndElectrical.png'
// import Suspension from './assets/Suspension.png'
// import Engine2 from './assets/Engine2.png'
// import modelSvg from './assets/modelSvg.svg'
// import calender from './assets/calender.svg'
// import downArrow from './assets/downArrow.svg'
// import partType from './assets/partType.svg'
// import price from './assets/price.svg'
// import engineSvg from './assets/engineSvg.svg'
// import breakPadsSvg from './assets/breakPadsSvg.svg'
// import tiresSvg from './assets/tiresSvg.svg'
// import LightingAndElectricalSvg from './assets/LightingAndElectricalSvg.svg'
// import suspensionSvg from './assets/suspensionSvg.svg'
// import styles from './sideFilter.module.css'

// const SidebarFilter = () => {
//     const [partInput1, setPartInput1] = useState('');
//     const [partInput2, setPartInput2] = useState('');
//     const [data, setData] = useState([]);
//     const [filter, setFilter] = useState([]);

//     // Dropdown selection states
//     const [selectedModel, setSelectedModel] = useState('');
//     const [selectedFuel, setSelectedFuel] = useState('');
//     const [selectedTransmission, setSelectedTransmission] = useState('');
//     const [selectedFeatures, setSelectedFeatures] = useState([]);
//     const [selectedColor, setSelectedColor] = useState('');
//     const [selectedServiceHistory, setSelectedServiceHistory] = useState('');
//     const [selectedOwners, setSelectedOwners] = useState('');
//     const [selectedBadge, setSelectedBadge] = useState('');

//     // Dropdown options
//     const modelOptions = ['Toyota Camry', 'Honda Civic', 'BMW 3 Series', 'Mercedes C-Class', 'Audi A4', 'Ford Focus', 'Nissan Altima'];
//     const fuelOptions = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG'];
//     const transmissionOptions = ['Manual', 'Automatic', 'CVT', 'Semi-Automatic'];
//     const featureOptions = ['GPS Navigation', 'Bluetooth', 'Backup Camera', 'Sunroof', 'Leather Seats', 'Heated Seats', 'Climate Control'];
//     const colorOptions = ['White', 'Black', 'Silver', 'Red', 'Blue', 'Gray', 'Gold', 'Green'];
//     const serviceHistoryOptions = ['Full Service History', 'Partial Service History', 'No Service History'];
//     const ownersOptions = ['1 Owner', '2 Owners', '3+ Owners'];
//     const badgeOptions = ['Premium', 'Certified', 'Dealer Warranty', 'Extended Warranty', 'No Badge'];

//     useEffect(() => {
//         const data = [
//             {
//                 id: 1,
//                 name: "Engine",
//                 ADR: 899.00,
//                 imgSrc: Engine,
//             },
//             {
//                 id: 2,
//                 name: "BrakeParts",
//                 ADR: 899.00,
//                 imgSrc: BrakeParts,
//             },
//             {
//                 id: 3,
//                 name: "Tires",
//                 ADR: 899.00,
//                 imgSrc: Tires,
//             },
//             {
//                 id: 4,
//                 name: "LightingAndElectrical",
//                 ADR: 899.00,
//                 imgSrc: LightingAndElectrical,
//             },
//             {
//                 id: 5,
//                 name: "Suspension",
//                 ADR: 899.00,
//                 imgSrc: Suspension,
//             },
//             {
//                 id: 6,
//                 name: "Engine2",
//                 ADR: 899.00,
//                 imgSrc: Engine2,
//             }
//         ]
//         setData(data)
//     }, [])

//     useEffect(() => {
//         const query1 = partInput1.toLowerCase();
//         const query2 = partInput2.toLowerCase();

//         if (query1 === '' && query2 === '') {
//             setFilter([]);
//         } else {
//             const filterData = data.filter((e) => {
//                 return (
//                     e.name.toLowerCase().includes(query1) &&
//                     e.name.toLowerCase().includes(query2)
//                 );
//             });
//             setFilter(filterData);
//         }
//     }, [partInput1, partInput2, data]);

//     // Sidebar filter logic
//     const [isOpenModel, setIsOpenModel] = useState(false);
//     const [isOpenYear, setIsOpenYear] = useState(false);
//     const [isOpenKms, setIsOpenKms] = useState(false);
//     const [isOpenFuel, setIsOpenFuel] = useState(false);
//     const [isOpenTransmission, setIsOpenTransmission] = useState(false);
//     const [isOpenFeatures, setIsOpenFeatures] = useState(false);
//     const [isOpenColor, setIsOpenColor] = useState(false);
//     const [isOpenServiceHistory, setIsOpenServiceHistory] = useState(false);
//     const [isOpenOwners, setIsOpenOwners] = useState(false);
//     const [isOpenBadge, setIsOpenBadge] = useState(false);

//     // Year range states
//     const [minYear] = useState(2000);
//     const [maxYear] = useState(2025);
//     const [minVal, setMinVal] = useState(2000);
//     const [maxVal, setMaxVal] = useState(2025);

//     const range = useRef(null);

//     useEffect(() => {
//         const rangeWidth = maxYear - minYear;
//         const left = ((minVal - minYear) / rangeWidth) * 100;
//         const right = ((maxVal - minYear) / rangeWidth) * 100;
//         if (range.current) {
//             range.current.style.left = `${left}%`;
//             range.current.style.width = `${right - left}%`;
//         }
//     }, [minVal, maxVal, minYear, maxYear]);

//     // Kms range states
//     const [minKms] = useState(0);
//     const [maxKms] = useState(300000);
//     const [minKmsVal, setMinKmsVal] = useState(0);
//     const [maxKmsVal, setMaxKmsVal] = useState(300000);

//     const kmsRange = useRef(null);

//     useEffect(() => {
//         const rangeWidth = maxKms - minKms;
//         const left = ((minKmsVal - minKms) / rangeWidth) * 100;
//         const right = ((maxKmsVal - minKms) / rangeWidth) * 100;
//         if (kmsRange.current) {
//             kmsRange.current.style.left = `${left}%`;
//             kmsRange.current.style.width = `${right - left}%`;
//         }
//     }, [minKmsVal, maxKmsVal, minKms, maxKms]);

//     // Feature toggle handler
//     const handleFeatureToggle = (feature) => {
//         setSelectedFeatures(prev => 
//             prev.includes(feature) 
//                 ? prev.filter(f => f !== feature)
//                 : [...prev, feature]
//         );
//     };

//     return (
//         <>
//             <section className={styles.filterFunctionCards}>
//                 <h1 className={styles.filterFunctionHeading}>Filters</h1>
//                 <input 
//                     type="text" 
//                     className={styles.filterFunctionInput}
//                     placeholder="Search for cars..."
//                     value={partInput2}
//                     onChange={(e) => setPartInput2(e.target.value)} 
//                 />

//                 {/* Model Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenModel(!isOpenModel)}>
//                         <div className={styles.modelText}>
//                             <Image src={modelSvg} alt="modelSvg" width={20} height={20} />
//                             <h1>Model</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenModel ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenModel && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {modelOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedModel === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedModel(selectedModel === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Year Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenYear(!isOpenYear)}>
//                         <div className={styles.modelText}>
//                             <Image src={calender} alt="calender" width={20} height={20} />
//                             <h1>Year</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenYear ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenYear && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.rangeYears}>
//                                 <span>{minVal}</span>
//                                 <span>{maxVal}</span>
//                             </div>

//                             <div className={styles.sliderWrapper}>
//                                 <div className={styles.sliderContainer}>
//                                     <input
//                                         className={styles.yearsInput}
//                                         type="range"
//                                         min={minYear}
//                                         max={maxYear}
//                                         value={minVal}
//                                         onChange={(e) => setMinVal(Math.min(Number(e.target.value), maxVal - 1))}
//                                     />
//                                     <input
//                                         type="range"
//                                         min={minYear}
//                                         max={maxYear}
//                                         value={maxVal}
//                                         onChange={(e) => setMaxVal(Math.max(Number(e.target.value), minVal + 1))}
//                                         className={`${styles.thumb} ${styles.thumbRight}`}
//                                     />
//                                     <div className={styles.sliderTrack} />
//                                     <div className={styles.sliderRange} ref={range} />
//                                 </div>
//                             </div>

//                             <div className={styles.minimumMaximum}>
//                                 <span>Minimum</span>
//                                 <span>Maximum</span>
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Kms Driven Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenKms(!isOpenKms)}>
//                         <div className={styles.modelText}>
//                             <Image src={partType} alt="kms" width={20} height={20} />
//                             <h1>Kms Driven</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenKms ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenKms && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.rangeYears}>
//                                 <span>{minKmsVal.toLocaleString()}</span>
//                                 <span>{maxKmsVal.toLocaleString()}</span>
//                             </div>

//                             <div className={styles.sliderWrapper}>
//                                 <div className={styles.sliderContainer}>
//                                     <input
//                                         type="range"
//                                         min={minKms}
//                                         max={maxKms}
//                                         step={1000}
//                                         value={minKmsVal}
//                                         onChange={(e) => setMinKmsVal(Math.min(Number(e.target.value), maxKmsVal - 1000))}
//                                         className={`${styles.thumb} ${styles.thumbLeft}`}
//                                     />
//                                     <input
//                                         type="range"
//                                         min={minKms}
//                                         max={maxKms}
//                                         step={1000}
//                                         value={maxKmsVal}
//                                         onChange={(e) => setMaxKmsVal(Math.max(Number(e.target.value), minKmsVal + 1000))}
//                                         className={`${styles.thumb} ${styles.thumbRight}`}
//                                     />
//                                     <div className={styles.sliderTrack} />
//                                     <div className={styles.sliderRange} ref={kmsRange} />
//                                 </div>
//                             </div>

//                             <div className={styles.minimumMaximum}>
//                                 <span>Minimum</span>
//                                 <span>Maximum</span>
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Fuel Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenFuel(!isOpenFuel)}>
//                         <div className={styles.modelText}>
//                             <Image src={engineSvg} alt="fuel" width={20} height={20} />
//                             <h1>Fuel</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenFuel ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenFuel && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {fuelOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedFuel === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedFuel(selectedFuel === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Transmission Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenTransmission(!isOpenTransmission)}>
//                         <div className={styles.modelText}>
//                             <Image src={breakPadsSvg} alt="transmission" width={20} height={20} />
//                             <h1>Transmission</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenTransmission ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenTransmission && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {transmissionOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedTransmission === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedTransmission(selectedTransmission === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Features Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenFeatures(!isOpenFeatures)}>
//                         <div className={styles.modelText}>
//                             <Image src={tiresSvg} alt="features" width={20} height={20} />
//                             <h1>Features</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenFeatures ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenFeatures && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {featureOptions.map((option, index) => (
//                                     <div key={index} className={styles.checkboxContainer}>
//                                         <input
//                                             type="checkbox"
//                                             className={styles.checkboxInput}
//                                             checked={selectedFeatures.includes(option)}
//                                             onChange={() => handleFeatureToggle(option)}
//                                         />
//                                         <label className={styles.checkboxLabel}>
//                                             {option}
//                                         </label>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Color Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenColor(!isOpenColor)}>
//                         <div className={styles.modelText}>
//                             <Image src={LightingAndElectricalSvg} alt="color" width={20} height={20} />
//                             <h1>Colour</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenColor ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenColor && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {colorOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedColor === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedColor(selectedColor === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Service History Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenServiceHistory(!isOpenServiceHistory)}>
//                         <div className={styles.modelText}>
//                             <Image src={suspensionSvg} alt="service" width={20} height={20} />
//                             <h1>Service History</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenServiceHistory ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenServiceHistory && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {serviceHistoryOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedServiceHistory === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedServiceHistory(selectedServiceHistory === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Owners Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenOwners(!isOpenOwners)}>
//                         <div className={styles.modelText}>
//                             <Image src={price} alt="owners" width={20} height={20} />
//                             <h1>Owners</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenOwners ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenOwners && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {ownersOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedOwners === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedOwners(selectedOwners === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Badge Filter */}
//                 <div className={styles.modelFilterContainer}>
//                     <div className={styles.filterHeader} onClick={() => setIsOpenBadge(!isOpenBadge)}>
//                         <div className={styles.modelText}>
//                             <Image src={modelSvg} alt="badge" width={20} height={20} />
//                             <h1>Badge</h1>
//                         </div>
//                         <div className={`${styles.downArrow} ${isOpenBadge ? styles.rotateDown : styles.rotateNone}`}>
//                             <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
//                         </div>
//                     </div>
//                     {isOpenBadge && (
//                         <div className={styles.filterContent}>
//                             <div className={styles.dropdownContent}>
//                                 {badgeOptions.map((option, index) => (
//                                     <div 
//                                         key={index}
//                                         className={`${styles.dropdownItem} ${selectedBadge === option ? styles.selected : ''}`}
//                                         onClick={() => {
//                                             setSelectedBadge(selectedBadge === option ? '' : option);
//                                         }}
//                                     >
//                                         {option}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </section>
//         </>
//     )
// }

// export default SidebarFilter