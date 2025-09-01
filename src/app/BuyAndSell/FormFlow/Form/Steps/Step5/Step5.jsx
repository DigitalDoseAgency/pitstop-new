import React, { useState, useEffect } from "react";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import styles from "./step5.module.css";
import { FaSearch } from "react-icons/fa";

const Step5 = () => {
  const {
    uaeEmirates,
    selectedEmirate,
    setSelectedEmirate,
    goNext,
  } = useEvaluateVehicleStore();

  // ⚡ Log store values on render
  console.log("Step5 render:", { selectedEmirate, uaeEmirates });

  // Local search state
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredEmirates, setFilteredEmirates] = useState(uaeEmirates);

  // Debounce filter
  useEffect(() => {
    const handler = setTimeout(() => {
      if (!searchTerm.trim()) {
        setFilteredEmirates(uaeEmirates);
      } else {
        const lower = searchTerm.toLowerCase();
        setFilteredEmirates(
          uaeEmirates.filter((e) => e.name.toLowerCase().includes(lower))
        );
      }
      // ⚡ Log filtered list after search
      console.log("Step5 filteredEmirates:", filteredEmirates);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm, uaeEmirates]);

  // Select emirate
  const handleSelect = (emirateId) => {
    setSelectedEmirate(emirateId);
    console.log("Step5 setSelectedEmirate:", emirateId);
    goNext();
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Select Reg. State</h2>

      {/* Search bar */}
      <div className={styles.searchBox}>
        <FaSearch className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search emirate..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Emirates list */}
      <div className={styles.stateList}>
        {filteredEmirates.length > 0 ? (
          filteredEmirates.map((emirate) => (
            <div
              key={emirate.id}
              className={`${styles.stateItem} ${
                selectedEmirate?.id === emirate.id ? styles.active : ""
              }`}
              onClick={() => handleSelect(emirate.id)}
            >
              <span className={styles.code}>{emirate.code}</span>
              <span className={styles.name}>{emirate.name}</span>
            </div>
          ))
        ) : (
          <div className={styles.empty}>No emirates found</div>
        )}
      </div>
    </div>
  );
};

export default Step5;
