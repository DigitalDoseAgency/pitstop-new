import React, { useState, useMemo, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import style from "./subStep5.module.css";

const SubStep5 = () => {
  const {
    emirateSeries,
    selectedSeries,
    setSelectedSeries,
    goNext, // ✅ goNext should be in your store
  } = useEvaluateVehicleStore();

  // ⚡ Log store values on render
  console.log("SubStep5 render:", { selectedSeries, emirateSeries });

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // ✅ Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
      // ⚡ Log debounced query
      console.log("SubStep5 debouncedQuery:", query);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  // ✅ Filtered series
  const filteredSeries = useMemo(() => {
    const result = emirateSeries.filter((s) =>
      s.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    // ⚡ Log filtered series
    console.log("SubStep5 filteredSeries:", result);
    return result;
  }, [emirateSeries, debouncedQuery]);

  // ✅ Handle selection and go next
  const handleSelect = (series) => {
    setSelectedSeries(series);
    console.log("SubStep5 setSelectedSeries:", series);
    goNext();
  };

  return (
    <div className={style.wrapper}>
      <h3 className={style.heading}>Enter RTO code</h3>

      {/* Search box */}
      <div className={style.searchBox}>
        <FaSearch className={style.searchIcon} />
        <input
          type="text"
          className={style.searchInput}
          placeholder="Search RTO Code"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <h4 className={style.subHeading}>All Codes</h4>

      <div
        className={`${style.seriesGrid} ${
          filteredSeries.length === 1 ? style.singleItemGrid : ""
        }`}
      >
        {filteredSeries.length > 0 ? (
          filteredSeries.map((series, idx) => (
            <div
              key={idx}
              className={`${style.seriesItem} ${
                selectedSeries === series ? style.active : ""
              }`}
              onClick={() => handleSelect(series)}
            >
              {series}
            </div>
          ))
        ) : (
          <div className={style.empty}>No matches found</div>
        )}
      </div>
    </div>
  );
};

export default SubStep5;
