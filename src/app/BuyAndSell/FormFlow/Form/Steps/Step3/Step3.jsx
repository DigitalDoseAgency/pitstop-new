"use client";

import React, { useState, useEffect } from "react";
import style from "./step3.module.css";
import { FaSearch } from "react-icons/fa";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

const Step3 = () => {
  const {
    selectedType,       // "cars" or "bikes"
    selectedBrand,
    models = [],
    popularModels = [],
    fetchModels,
    fetchVariants,      // ✅ also bring in variants loader
    selectedModel,
    setSelectedModel,
    goNext,
  } = useEvaluateVehicleStore();

  const [searchTerm, setSearchTerm] = useState("");

  // ✅ normalize brand key (brand can be object or string)
  const brandKey = selectedBrand?.name ?? selectedBrand;

  // ✅ Load models when brand/type changes
  useEffect(() => {
    if (brandKey) {
      fetchModels(brandKey);
    }
  }, [brandKey, selectedType, fetchModels]);

  const filteredModels = models.filter((m) =>
    m.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (model) => {
    if (!model) return;
    setSelectedModel(model);

    // ✅ fetch variants before moving forward
    fetchVariants(model);

    goNext(); // jump to Variant step
  };

  return (
    <div className={style.wrapper}>
      <h2 className={style.heading}>
        Select {selectedType === "cars" ? "car" : "bike"} model
      </h2>

      {/* Search */}
      <div className={style.searchWrapper}>
        <FaSearch className={style.searchIcon} />
        <input
          type="text"
          placeholder={`Search ${selectedType === "cars" ? "Car" : "Bike"} Models`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={style.searchInput}
        />
      </div>

      {/* Popular Models */}
      {popularModels?.length > 0 && (
        <div className={style.popularSection}>
          <h3 className={style.subHeading}>Popular Models</h3>
          <div className={style.popularGrid}>
            {popularModels.map((pm) => (
              <div
                key={pm}
                className={`${style.popularItem} ${
                  selectedModel === pm ? style.active : ""
                }`}
                onClick={() => handleSelect(pm)}
              >
                {pm}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Models */}
      <div className={style.allSection}>
        <h3 className={style.subHeading}>All Models</h3>
        <div className={style.allList}>
          {filteredModels.length > 0 ? (
            filteredModels.map((model) => (
              <div
                key={model}
                className={`${style.modelItem} ${
                  selectedModel === model ? style.active : ""
                }`}
                onClick={() => handleSelect(model)}
              >
                {model}
              </div>
            ))
          ) : (
            <div className={style.modelItem} style={{ cursor: "default" }}>
              No models found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step3;
