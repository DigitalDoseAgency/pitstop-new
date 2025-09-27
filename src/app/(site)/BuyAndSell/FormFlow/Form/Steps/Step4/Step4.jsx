import React, { useEffect, useMemo } from "react";
import { FiEdit2 } from "react-icons/fi";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import style from "./step4.module.css";

const cx = (...c) => c.filter(Boolean).join(" ");

const Step4 = () => {
  const {
    variants,
    selectedFuel,
    selectedTransmission,
    selectedVariant,
    selectedType,
    setSelectedFuel,
    setSelectedTransmission,
    setSelectedVariant,
    goNext,
    fuelTypes,
    transmissions,
  } = useEvaluateVehicleStore();

  const dynamicFuelOptions = fuelTypes[selectedType] || [];
  const dynamicTransmissionOptions = transmissions[selectedType] || [];

  const grouped = useMemo(() => {
    return variants.map((v, idx) => ({
      id: idx,
      name: v.variant || v.name,
      fuel:
        v.fuel ||
        (dynamicFuelOptions.length > 0 ? dynamicFuelOptions[0] : null),
      transmission:
        v.transmission ||
        (dynamicTransmissionOptions.length > 0
          ? dynamicTransmissionOptions[0]
          : null),
    }));
  }, [variants, dynamicFuelOptions, dynamicTransmissionOptions]);

  const filtered = useMemo(() => {
    return grouped.filter(
      (v) =>
        (!selectedFuel || v.fuel === selectedFuel) &&
        (!selectedTransmission || v.transmission === selectedTransmission)
    );
  }, [grouped, selectedFuel, selectedTransmission]);

  useEffect(() => {
    if (!selectedFuel && dynamicFuelOptions.length > 0) {
      setSelectedFuel(dynamicFuelOptions[0]);
    }
    if (!selectedTransmission && dynamicTransmissionOptions.length > 0) {
      setSelectedTransmission(dynamicTransmissionOptions[0]);
    }
  }, [
    selectedFuel,
    selectedTransmission,
    setSelectedFuel,
    setSelectedTransmission,
    dynamicFuelOptions,
    dynamicTransmissionOptions,
  ]);

  const pickVariant = (v) => {
    setSelectedVariant(v.name);
    goNext();
  };

  return (
    <div className={style.wrapper}>
      {/* Fuel options */}
      <div className={style.chipsRow}>
        {dynamicFuelOptions.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSelectedFuel(f)}
            className={cx(style.chip, selectedFuel === f && style.active)}
          >
            <span>{f}</span>
            <span className={style.icon}>
              <FiEdit2 />
            </span>
          </button>
        ))}
      </div>

      {/* Transmission options */}
      <div className={style.chipsRow}>
        {dynamicTransmissionOptions.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedTransmission(t)}
            className={cx(style.chip, selectedTransmission === t && style.active)}
          >
            <span>{t}</span>
            <span className={style.icon}>
              <FiEdit2 />
            </span>
          </button>
        ))}
      </div>

      {/* Variants */}
      <div className={style.section}>
        <div className={style.subHeading}>Select Variant</div>
        <div className={style.variantList}>
          {filtered.length === 0 ? (
            <div className={style.empty}>No variants for this combination.</div>
          ) : (
            filtered.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => pickVariant(v)}
                className={cx(
                  style.variantItem,
                  selectedVariant === v.name && style.active
                )}
              >
                {v.name}
              </button>
            ))
          )}
        </div>
      </div>

      {/* ✅ Skip button only for bikes */}
      {selectedType === "bikes" && (
        <div className={style.skipWrapper}>
          <button
            type="button"
            className={style.skipBtn}
            onClick={goNext}
          >
            Skip
          </button>
        </div>
      )}
    </div>
  );
};

export default Step4;
