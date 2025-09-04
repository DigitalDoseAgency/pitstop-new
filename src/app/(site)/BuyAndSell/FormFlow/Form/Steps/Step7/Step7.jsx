import React, { useState, useEffect, useMemo } from "react";
import { FaSearch } from "react-icons/fa";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import style from "./step7.module.css";

const Step7 = () => {
  const { location, setLocation, goNext } = useEvaluateVehicleStore();

  // ⚡ Log store value on render
  console.log("Step7 render: location =", location);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
      // ⚡ Log debounced query
      console.log("Step7 debouncedQuery:", query);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  const locationOptions = [
    "Dubai",
    "Sharjah",
    "Abu Dhabi",
    "Ajman",
    "Ras Al Khaimah",
    "Fujairah",
    "Umm Al Quwain",
  ];

  const filteredLocations = useMemo(() => {
    const result = locationOptions.filter((loc) =>
      loc.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    // ⚡ Log filtered locations
    console.log("Step7 filteredLocations:", result);
    return result;
  }, [locationOptions, debouncedQuery]);

  const handleSelect = (loc) => {
    setLocation(loc);
    console.log("Step7 setLocation:", loc);
    goNext(); 
  };

  return (
    <div className={style.wrapper}>
      <h3 className={style.heading}>Select location to list your Vehicle.</h3>

      <div className={style.searchBox}>
        <FaSearch className={style.searchIcon} />
        <input
          type="text"
          className={style.searchInput}
          placeholder="Select Your State"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className={style.optionsList}>
        {filteredLocations.length > 0 ? (
          filteredLocations.map((loc, idx) => (
            <div
              key={idx}
              className={`${style.optionItem} ${
                location === loc ? style.active : ""
              }`}
              onClick={() => handleSelect(loc)}
            >
              {loc}
            </div>
          ))
        ) : (
          <div className={style.empty}>No matches found</div>
        )}
      </div>
    </div>
  );
};

export default Step7;
