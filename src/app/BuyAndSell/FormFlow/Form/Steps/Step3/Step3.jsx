import React, { useState, useEffect } from "react";
import style from "./step3.module.css";
import { FaSearch } from "react-icons/fa";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

const Step3 = () => {
  const {
    selectedBrand,
    models,
    popularModels,   // ✅ get popular models from store
    fetchModels,
    selectedModel,
    setSelectedModel,
    goNext,
  } = useEvaluateVehicleStore();

  const [searchTerm, setSearchTerm] = useState("");

  // Load models when brand changes
  useEffect(() => {
    if (selectedBrand) {
      fetchModels(selectedBrand.name || selectedBrand);
    }
  }, [selectedBrand, fetchModels]);

  const filteredModels = models.filter((m) =>
    m.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (model) => {
    setSelectedModel(model);
    goNext(); // jump to Variant step
  };

  return (
    <div className={style.wrapper}>
      <h2 className={style.heading}>Select car model</h2>

      {/* Search */}
      <div className={style.searchWrapper}>
        <FaSearch className={style.searchIcon} />
        <input
          type="text"
          placeholder="Search Car Models"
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
          {filteredModels.map((model) => (
            <div
              key={model}
              className={`${style.modelItem} ${
                selectedModel === model ? style.active : ""
              }`}
              onClick={() => handleSelect(model)}
            >
              {model}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Step3;
