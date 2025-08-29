import React, { useEffect, useState, useMemo } from "react";
import style from "./step1.module.css";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

const Step1 = () => {
  const {
    vehicleCondition,
    setVehicleCondition,
    allBrands,
    setSelectedBrand,
    fetchBrands,
    goToStep,
  } = useEvaluateVehicleStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBrands, setFilteredBrands] = useState([]);
  const [debouncedTerm, setDebouncedTerm] = useState("");

  const DEFAULT_LIMIT = 12;

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Load brands on mount (if empty)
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
    { id: 5, name: "Harley", logo: "/brands/harley.png" },
    { id: 6, name: "Ferrari", logo: "/brands/ferrari.png" },
    { id: 7, name: "Kawasaki", logo: "/brands/kawasaki.png" },
    { id: 8, name: "Mitsubishi", logo: "/brands/mitsubishi.png" },
    { id: 9, name: "Lamborghini", logo: "/brands/lambo.png" },
    { id: 10, name: "Ford", logo: "/brands/ford.png" },
    { id: 11, name: "Porsche", logo: "/brands/porsche.png" },
  ];

  // ✅ Memoize merged brands
  const brands = useMemo(() => {
    const merged = [
      ...(allBrands.cars || []),
      ...(allBrands.bikes || []),
    ];

    return merged.length
      ? merged.map((b, i) => ({
          id: b.id ?? i,
          name: b.name,
          logo: b.img || fallbackBrands[i % fallbackBrands.length].logo,
        }))
      : fallbackBrands;
  }, [allBrands]);

  // Apply search filter (limit only in default mode)
  useEffect(() => {
    if (!debouncedTerm) {
      setFilteredBrands(brands.slice(0, DEFAULT_LIMIT));
    } else {
      setFilteredBrands(
        brands.filter((b) =>
          b.name.toLowerCase().includes(debouncedTerm.toLowerCase())
        )
      );
    }
  }, [debouncedTerm, brands]);

  // Handle Search Button click
  const handleSearchSelect = () => {
    if (filteredBrands.length > 0) {
      const firstMatch = filteredBrands[0];
      setSelectedBrand(firstMatch.name);
      goToStep("year");
    } else {
      alert("No matching brand found");
    }
  };

  return (
    <div className={style.wrapper}>
      {/* Toggle */}
      <div className={style.toggleContainer}>
        <button
          className={`${style.toggleBtn} ${vehicleCondition === "normal" ? style.active : ""}`}
          onClick={() => setVehicleCondition("normal")}
        >
          Normal
        </button>
        <button
          className={`${style.toggleBtn} ${vehicleCondition === "accidental" ? style.active : ""}`}
          onClick={() => setVehicleCondition("accidental")}
        >
          Accidental
        </button>
      </div>

      {/* Search */}
      <div className={style.searchWrapper}>
        <input
          type="text"
          placeholder="Select Car / Bike Brand"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={style.searchInput}
        />
        <button className={style.searchBtn} >
          🔍
        </button>
      </div>

      {/* Search Button */}
      <button className={style.bigSearchBtn} onClick={handleSearchSelect}>
        Search
      </button>

      {/* Divider */}
      <div className={style.divider}>
        <span>OR</span>
      </div>

      {/* Brands Grid */}
      <div className={style.brandGrid}>
        {filteredBrands.map((b) => (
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

      {/* View All goes to SubStep1 */}
      {!debouncedTerm && (
        <button
          className={style.viewAllBtn}
          onClick={() => goToStep("brand", 1)}
        >
          View All
        </button>
      )}
    </div>
  );
};

export default Step1;
