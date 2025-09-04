import React, { useEffect, useState } from "react";
import style from "./subStep1.module.css";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

const SubStep1 = () => {
  const {
    allBrands,
    setSelectedBrand,
    setSelectedType,
    goToStep,
    goToSubStep,
    fetchBrands,
  } = useEvaluateVehicleStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");

  const CAR_LIMIT = 6;
  const BIKE_LIMIT = 6;

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Fetch brands if empty
  useEffect(() => {
    if (!(allBrands.cars?.length) && !(allBrands.bikes?.length)) {
      fetchBrands();
    }
  }, [allBrands, fetchBrands]);

  const fallbackBrands = [
    { id: 1, name: "Bugatti", logo: "/brands/bugatti.png" },
    { id: 2, name: "BMW", logo: "/brands/bmw.png" },
    { id: 3, name: "Mercedes", logo: "/brands/mercedes.png" },
    { id: 4, name: "Rolls Royce", logo: "/brands/rolls.png" },
    { id: 5, name: "Lamborghini", logo: "/brands/lambo.png" },
    { id: 6, name: "Ford", logo: "/brands/ford.png" },
    { id: 7, name: "Harley", logo: "/brands/harley.png" },
    { id: 8, name: "Kawasaki", logo: "/brands/kawasaki.png" },
    { id: 9, name: "Mitsubishi", logo: "/brands/mitsubishi.png" },
    { id: 10, name: "Porsche", logo: "/brands/porsche.png" },
  ];

  // Merge cars and bikes
  const mergedBrands = [
    ...(allBrands.cars || []).map((b) => ({ ...b, type: "cars" })),
    ...(allBrands.bikes || []).map((b) => ({ ...b, type: "bikes" })),
  ];

  const baseBrands = mergedBrands.length
    ? mergedBrands.map((b, i) => ({
        id: b.id ?? i,
        name: b.name,
        logo: b.img || fallbackBrands[i % fallbackBrands.length].logo,
        type: b.type,
      }))
    : fallbackBrands.map((b, i) => ({
        ...b,
        type: i % 2 === 0 ? "cars" : "bikes",
      }));

  const filtered = debouncedTerm
    ? baseBrands.filter((b) =>
        b.name.toLowerCase().includes(debouncedTerm.toLowerCase())
      )
    : baseBrands;

  const filteredCars = debouncedTerm
    ? filtered.filter((b) => b.type === "cars")
    : filtered.filter((b) => b.type === "cars").slice(0, CAR_LIMIT);

  const filteredBikes = debouncedTerm
    ? filtered.filter((b) => b.type === "bikes")
    : filtered.filter((b) => b.type === "bikes").slice(0, BIKE_LIMIT);

  const handleSelect = (b) => {
    setSelectedBrand(b.name);
    setSelectedType(b.type);

    console.log("✅ Brand selected in SubStep1:", b.name);
    console.log("✅ Type selected in SubStep1:", b.type);

    goToStep("year");
  };

  return (
    <div className={style.wrapper}>
      <h2 className={style.title}>Select Car / Bike Brand</h2>

      <div className={style.searchWrapper}>
        <input
          type="text"
          placeholder="Search Car / Bike Brand"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={style.searchInput}
        />
      </div>

      {filteredCars.length > 0 && (
        <>
          <h3 className={style.sectionTitle}>Car Brands</h3>
          <div className={style.grid}>
            {filteredCars.map((b) => (
              <div
                key={b.id}
                className={style.brandCard}
                onClick={() => handleSelect(b)}
                title={b.name}
              >
                <img src={b.logo} alt={b.name} />
              </div>
            ))}
          </div>
        </>
      )}

      {filteredBikes.length > 0 && (
        <>
          <h3 className={style.sectionTitle}>Bike Brands</h3>
          <div className={style.grid}>
            {filteredBikes.map((b) => (
              <div
                key={b.id}
                className={style.brandCard}
                onClick={() => handleSelect(b)}
                title={b.name}
              >
                <img src={b.logo} alt={b.name} />
              </div>
            ))}
          </div>
        </>
      )}

      {filteredCars.length === 0 && filteredBikes.length === 0 && (
        <p className={style.noResults}>No brands found</p>
      )}

      <button className={style.backBtn} onClick={() => goToSubStep("brand", 0)}>
        ⬅ Back
      </button>
    </div>
  );
};

export default SubStep1;
