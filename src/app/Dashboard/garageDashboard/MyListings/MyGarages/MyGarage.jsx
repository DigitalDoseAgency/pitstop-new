"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import "./MyGarage.css";

const MyGarage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [newService, setNewService] = useState("");
  const fileInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const [garageData, setGarageData] = useState({
    name: "Crest Auto Service",
    phone: "+91 98765 43210",
    email: "info@crestautoservice.com",
    address: "123 Palm Street, 4th Avenue Road, Mumbai",
    description:
      "We specialize in all kinds of vehicle repair and maintenance services with over 10 years of experience.",
    operatingHours: {
      Monday: "8:00 AM - 6:00 PM",
      Tuesday: "8:00 AM - 6:00 PM",
      Wednesday: "8:00 AM - 6:00 PM",
      Thursday: "8:00 AM - 6:00 PM",
      Friday: "8:00 AM - 6:00 PM",
      Saturday: "8:00 AM - 4:00 PM",
      Sunday: "Closed",
    },
    services: [
      "Oil Change",
      "Tyre Services",
      "AC Repair",
      "Braking & Steering",
      "Electrical Work",
      "Car Wash / Detailing",
    ],
    gallery: [
      "/GarageAssests/garage1.png",
      "/GarageAssests/garage2.png",
      "/GarageAssests/garage3.png",
      "/GarageAssests/garage4.jpg",
      "/GarageAssests/garage5.png",
      "/GarageAssests/garage6.png",
    ],
    image: "/GarageAssests/cars.png",
  });

  const [backupData, setBackupData] = useState(garageData);

  // handle general text input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setGarageData((prev) => ({ ...prev, [name]: value }));
  };

  // handle operating hours change
  const handleOperatingHoursChange = (day, value) => {
    setGarageData((prev) => ({
      ...prev,
      operatingHours: { ...prev.operatingHours, [day]: value },
    }));
  };

  // handle edit/save/cancel
  const handleEdit = () => {
    setBackupData(garageData);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setGarageData(backupData);
    setIsEditing(false);
  };

  const handleSave = () => {
    console.log("Saved Data:", garageData);
    setIsEditing(false);
  };

  // handle main garage image change
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setGarageData((prev) => ({ ...prev, image: imageUrl }));
    }
  };

  // handle gallery image upload
  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setGarageData((prev) => ({
      ...prev,
      gallery: [...prev.gallery, ...newImages],
    }));
  };

  // handle adding a new service
  const handleAddService = () => {
    if (!newService.trim()) return;
    setGarageData((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));
    setNewService("");
  };

  return (
    <div className="garage-container">
      {/* Header */}
      <div className="garage-header">
        <h2>My Garages</h2>
        <div className="header-buttons">
          {!isEditing ? (
            <button className="edit-btn" onClick={handleEdit}>
              Edit
            </button>
          ) : (
            <>
              <button className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleSave}>
                Save
              </button>
            </>
          )}
        </div>
      </div>

      {/* Garage Info */}
      <div className="garage-info">
        <div className="garage-image">
          <div className="image-wrapper">
            <Image
              src={garageData.image}
              alt="Garage"
              width={400}
              height={200}
              className="garage-img"
            />
            {isEditing && (
              <div
                className="overlay"
                onClick={() => fileInputRef.current?.click()}
              >
                <p>Click here to Change</p>
              </div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageChange}
          />
        </div>

        <div className="garage-details">
          <div>
            <label>Garage Name</label>
            <input
              type="text"
              name="name"
              value={garageData.name}
              onChange={handleChange}
              readOnly={!isEditing}
            />
          </div>
          <div>
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={garageData.phone}
              onChange={handleChange}
              readOnly={!isEditing}
            />
          </div>
          <div>
            <label>Email</label>
            <input
              type="text"
              name="email"
              value={garageData.email}
              onChange={handleChange}
              readOnly={!isEditing}
            />
          </div>
          <div>
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={garageData.address}
              onChange={handleChange}
              readOnly={!isEditing}
            />
          </div>
          <div>
            <label>Description</label>
            <textarea
              name="description"
              value={garageData.description}
              onChange={handleChange}
              readOnly={!isEditing}
            />
          </div>
        </div>
      </div>

      {/* Operating Hours */}
      <div className="operating-hours">
        <h3>Operating Hours</h3>
        <div className="hours-grid">
          {Object.entries(garageData.operatingHours).map(([day, time]) => (
            <div key={day} className="hour-item">
              <label>{day}</label>
              <input
                type="text"
                value={time}
                onChange={(e) =>
                  handleOperatingHoursChange(day, e.target.value)
                }
                readOnly={!isEditing}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Services Offered */}
      <div className="services-section">
        <h3>Services Offered</h3>
        <div className="add-service-row">
          <input
            type="text"
            placeholder="Add a new service (e.g. Brake Repair, Transmission Service)"
            value={newService}
            onChange={(e) => setNewService(e.target.value)}
            disabled={!isEditing}
          />
          <button
            className="add-service-btn"
            onClick={handleAddService}
            disabled={!isEditing || !newService.trim()}
          >
            + Add Service
          </button>
        </div>
        <div className="services-list">
          {garageData.services.map((service, index) => (
            <div key={index} className="service-item">
              {service}
            </div>
          ))}
        </div>
      </div>

      {/* Media Gallery */}
      <div className="media-gallery">
        <div className="media-header">
          <h3>Media Gallery ({garageData.gallery.length})</h3>
          <button
            className="add-btn"
            disabled={!isEditing}
            onClick={() => {
              if (isEditing) galleryInputRef.current?.click();
            }}
          >
            + Add Images
          </button>
        </div>

        <input
          type="file"
          accept="image/*"
          multiple
          ref={galleryInputRef}
          style={{ display: "none" }}
          onChange={handleGalleryChange}
        />
        <div className="gallery-grid">
          {garageData.gallery.map((img, index) => (
            <div key={index} className="gallery-image">
              <Image
                src={img}
                alt={`Garage ${index + 1}`}
                width={300}
                height={200}
                className="gallery-img"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyGarage;
