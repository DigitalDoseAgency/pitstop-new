import React, { useRef } from "react";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import style from "./navbar.module.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Navbar = () => {
  const { steps, currentStepId, goToStep } = useEvaluateVehicleStore();

  // 👉 Show ALL steps in navbar (including Brand)
  const navSteps = steps;

  // Current step index (in all steps)
  const currentIndex = navSteps.findIndex((s) => s.id === currentStepId);

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 150; // adjust step size
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={style.navbarContainer}>
      {/* Left Arrow */}
      <button className={style.arrowBtn} onClick={() => scroll("left")}>
        <FaChevronLeft />
      </button>

      {/* Scrollable Nav */}
      <div className={style.navbarWrapper} ref={scrollRef}>
        {navSteps.map((step, index) => {
          let statusClass = style.pending;
          if (index < currentIndex) statusClass = style.completed;
          if (index === currentIndex) statusClass = style.active;

          return (
            <div
              key={step.id}
              className={`${style.navItem} ${statusClass}`}
              onClick={() => goToStep(step.id)}
            >
              {step.label}
            </div>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button className={style.arrowBtn} onClick={() => scroll("right")}>
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Navbar;
