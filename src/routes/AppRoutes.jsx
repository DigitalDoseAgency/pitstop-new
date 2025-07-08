// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AuthenticatedLayout from "../routes/AuthenticatedLayout";

import HomePage from "../pages/Home/home";
import FeaturePage from "../pages/buy-sell/FeaturePage";
import Service from "../pages/our-service/Service";
import RentalDetails from "../pages/rental-details/RentalDetails";
import SparePart from "../pages/spare-parts/SparePart";
import CombinedService from "../pages/Services/CombinedService";
import TowInSeconds from "../pages/tow/TowInSeconds";
// import NotFoundPage from "../pages/NotFound/NotFoundPage"; 

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AuthenticatedLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/feature" element={<FeaturePage />} />
        <Route path="/service" element={<Service />} />
        <Route path="/rental" element={<RentalDetails />} />
        <Route path="/spare-part" element={<SparePart />} />
        <Route path="/towinseconds" element={<TowInSeconds />} />
        {/* <Route path="/product" element={<ViewDetails/>} /> */}
        <Route path="/Services" element={<CombinedService />} />
      </Route>

      {/* <Route path="*" element={<NotFoundPage />} />  */}
    </Routes>
  );
};

export default AppRoutes;
