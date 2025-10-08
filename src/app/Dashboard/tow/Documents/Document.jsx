"use client";
import React, { useState } from "react";
import "./Document.css";

// --- Editable Input Field ---
const EditableDocumentField = ({ label, value, onChange }) => {
  return (
    <div className="document-field">
      <label className="document-field-label">{label}</label>
      <input
        type="text"
        className="document-field-input-editable"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Enter ${label}`}
      />
    </div>
  );
};

// --- Group Wrapper ---
const DocumentGroup = ({ title, children }) => (
  <div className="document-group">
    <h3 className="document-group-title">{title}</h3>
    <div className="document-group-grid">{children}</div>
  </div>
);

// --- Main Component ---
const Document = () => {
  // Personal Documents
  const [drivingLicense, setDrivingLicense] = useState("");
  const [idProof, setIdProof] = useState("");

  // Vehicle Documents
  const [vehicleRC, setVehicleRC] = useState("");
  const [insurance, setInsurance] = useState("");
  const [pollution, setPollution] = useState("");
  const [fitness, setFitness] = useState("");

  // Business Documents
  const [tradeLicense, setTradeLicense] = useState("");
  const [gst, setGst] = useState("");

  // Compliance Documents
  const [inspection, setInspection] = useState("");
  const [permit, setPermit] = useState("");

  const handleSave = () => {
    const data = {
      drivingLicense,
      idProof,
      vehicleRC,
      insurance,
      pollution,
      fitness,
      tradeLicense,
      gst,
      inspection,
      permit,
    };
    console.log("Saved Documents:", data);
    alert("Documents saved successfully!");
  };

  return (
    <section className="document-container">
      {/* Header */}
      <div className="document-header">
        <h1 className="document-main-title">Documents</h1>
        <div className="document-header-actions">
          <div className="document-status-wrapper">
            <span className="document-status-label">Status</span>
            <span className="status-verified">Verified</span>
          </div>
          <button className="upload-button" onClick={handleSave}>
            Save Documents
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="document-content">
        {/* Personal */}
        <DocumentGroup title="Personal Documents (Driver)">
          <EditableDocumentField
            label="Driving License"
            value={drivingLicense}
            onChange={setDrivingLicense}
          />
          <EditableDocumentField
            label="ID Proof (Aadhar / Passport / Voter ID)"
            value={idProof}
            onChange={setIdProof}
          />
        </DocumentGroup>

        {/* Vehicle */}
        <DocumentGroup title="Vehicle Documents (Tow Truck)">
          <EditableDocumentField
            label="Vehicle Registration Certificate (RC)"
            value={vehicleRC}
            onChange={setVehicleRC}
          />
          <EditableDocumentField
            label="Insurance Certificate"
            value={insurance}
            onChange={setInsurance}
          />
          <EditableDocumentField
            label="Pollution Certificate (PUC)"
            value={pollution}
            onChange={setPollution}
          />
          <EditableDocumentField
            label="Vehicle Fitness Certificate"
            value={fitness}
            onChange={setFitness}
          />
        </DocumentGroup>

        {/* Business */}
        <DocumentGroup title="Business Documents (if company registered)">
          <EditableDocumentField
            label="Trade License / Business Registration Certificate"
            value={tradeLicense}
            onChange={setTradeLicense}
          />
          <EditableDocumentField
            label="GST / VAT Certificate"
            value={gst}
            onChange={setGst}
          />
        </DocumentGroup>

        {/* Compliance */}
        <DocumentGroup title="Compliance Documents">
          <EditableDocumentField
            label="Tow Truck Inspection Report / Safety Certificate"
            value={inspection}
            onChange={setInspection}
          />
          <EditableDocumentField
            label="Vehicle Permit (if required by local authority)"
            value={permit}
            onChange={setPermit}
          />
        </DocumentGroup>
      </div>
    </section>
  );
};

export default Document;
