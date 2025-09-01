import React, { useState, useEffect } from "react";
import style from "./step2.module.css";
import { FaSearch } from "react-icons/fa";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

const Step2 = () => {
  const { selectedYear, setSelectedYear, goNext } = useEvaluateVehicleStore();

  const [searchTerm, setSearchTerm] = useState("");

  // Generate years dynamically (2025 → 1990 for ex.)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i);

  const filteredYears = years.filter((y) =>
    y.toString().includes(searchTerm)
  );

  const handleSelect = (year) => {
    console.log("[Step2] Year clicked:", year);
    setSelectedYear(year);
    console.log("[Step2] Store selectedYear set to:", year);
    goNext(); // jump to next step (Model)
  };

  // 🔍 Log on mount
  useEffect(() => {
    console.log("[Step2] Mounted. Current store selectedYear:", selectedYear);
  }, []);

  // 🔍 Log whenever selectedYear changes
  useEffect(() => {
    console.log("[Step2] Store selectedYear updated:", selectedYear);
  }, [selectedYear]);

  return (
    <div className={style.wrapper}>
      <h2 className={style.heading}>Select car manufacturing year</h2>

      {/* Search Bar */}
      <div className={style.searchWrapper}>
        <FaSearch className={style.searchIcon} />
        <input
          type="text"
          placeholder="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={style.searchInput}
        />
      </div>

      {/* Year List */}
      <div className={style.yearList}>
        {filteredYears.map((year) => (
          <div
            key={year}
            className={`${style.yearItem} ${
              selectedYear === year ? style.active : ""
            }`}
            onClick={() => handleSelect(year)}
          >
            {year}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Step2;
