"use client";
import React, { useRef } from "react";
import Image from "next/image";
import "./MyGarage.css";
import { useGarageDashboardStore } from "@/store/useGarageDashboardStore";

const MyGarage = () => {
  const fileInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const {
    garageData,
    isEditing,
    newService,
    toggleEdit,
    setNewService,
    addService,
    removeService,
  } = useGarageDashboardStore();

  return (
    <div className="garage-container">
      <div className="garage-header">
        <h2>{garageData.name}</h2>
        <button onClick={toggleEdit}>
          {isEditing ? "Save Changes" : "Edit"}
        </button>
      </div>

      <p>
        <strong>Owner:</strong> {garageData.owner}
      </p>
      <p>
        <strong>Location:</strong> {garageData.location}
      </p>
      <p>
        <strong>Contact:</strong> {garageData.contact}
      </p>
      <p>
        <strong>Description:</strong> {garageData.description}
      </p>

      <div className="services-section">
        <h3>Services Offered</h3>
        <ul>
          {garageData.services.map((service, index) => (
            <li key={index}>
              {service}
              {isEditing && (
                <button onClick={() => removeService(index)}>x</button>
              )}
            </li>
          ))}
        </ul>

        {isEditing && (
          <div className="add-service-row">
            <input
              type="text"
              placeholder="Add a new service (e.g. Brake Repair)"
              value={newService}
              onChange={(e) => setNewService(e.target.value)}
            />
            <button onClick={addService}>Add</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyGarage;
