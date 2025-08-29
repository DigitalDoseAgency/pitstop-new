import React, { useEffect, useState } from "react";
import style from "./subStep1.module.css";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

const SubStep1 = () => {
  const { allBrands, setSelectedBrand, goToStep, goToSubStep, fetchBrands } =
    useEvaluateVehicleStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");

  const CAR_LIMIT = 6;
  const BIKE_LIMIT = 6;

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Load brands from store (if empty)
  useEffect(() => {
    if (!(allBrands.cars?.length) && !(allBrands.bikes?.length)) {
      fetchBrands();
    }
  }, [allBrands, fetchBrands]);

  // Fallback logos for demo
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

  // Merge store brands and tag with type
  const mergedBrands = [
    ...(allBrands.cars || []).map((b) => ({ ...b, type: "car" })),
    ...(allBrands.bikes || []).map((b) => ({ ...b, type: "bike" })),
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
        type: i % 2 === 0 ? "car" : "bike",
      }));

  // Apply search filter
  const filtered = debouncedTerm
    ? baseBrands.filter((b) =>
        b.name.toLowerCase().includes(debouncedTerm.toLowerCase())
      )
    : baseBrands;

  // Split into cars and bikes
  const filteredCars = debouncedTerm
    ? filtered.filter((b) => b.type === "car")
    : filtered.filter((b) => b.type === "car").slice(0, CAR_LIMIT);

  const filteredBikes = debouncedTerm
    ? filtered.filter((b) => b.type === "bike")
    : filtered.filter((b) => b.type === "bike").slice(0, BIKE_LIMIT);

  return (
    <div className={style.wrapper}>
      {/* Title */}
      <h2 className={style.title}>Select Car / Bike Brand</h2>

      {/* Search */}
      <div className={style.searchWrapper}>
        <input
          type="text"
          placeholder="Search Car / Bike Brand"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={style.searchInput}
        />
      </div>

      {/* Car Brands */}
      {filteredCars.length > 0 && (
        <>
          <h3 className={style.sectionTitle}>Car Brands</h3>
          <div className={style.grid}>
            {filteredCars.map((b) => (
              <div
                key={b.id}
                className={style.brandCard}
                onClick={() => {
                  setSelectedBrand(b.name);
                  goToStep("year");
                }}
                title={b.name}
              >
                <img src={b.logo} alt={b.name} />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Bike Brands */}
      {filteredBikes.length > 0 && (
        <>
          <h3 className={style.sectionTitle}>Bike Brands</h3>
          <div className={style.grid}>
            {filteredBikes.map((b) => (
              <div
                key={b.id}
                className={style.brandCard}
                onClick={() => {
                  setSelectedBrand(b.name);
                  goToStep("year");
                }}
                title={b.name}
              >
                <img src={b.logo} alt={b.name} />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Empty state */}
      {filteredCars.length === 0 && filteredBikes.length === 0 && (
        <p className={style.noResults}>No brands found</p>
      )}

      {/* Back button */}
      <button
        className={style.backBtn}
        onClick={() => goToSubStep("brand", 0)}
      >
        ⬅ Back
      </button>
    </div>
  );
};

export default SubStep1;
