"use client"; // <--- ADD THIS LINE at the top

import React, { useState } from "react";
import "./Document.css"; // Import the CSS file

const Document = () => {
  // State for each input field
  const [tradeLicense, setTradeLicense] = useState("XYZ");
  const [rtaApprovals, setRtaApprovals] = useState("XYZ");
  const [taxCertificate, setTaxCertificate] = useState("XYZ");
  const [insuranceCommercial, setInsuranceCommercial] = useState("XYZ");
  const [importExport, setImportExport] = useState("XYZ");
  const [invoiceProof, setInvoiceProof] = useState("XYZ");

  return (
    <div className="document-container">
      {/* Header and Status */}
      <div className="document-header">
        <h1>Documents</h1>
        <div className="status-buttons">
          <h1>Status</h1>
          <span className="status-badge verified">Verified</span>
          <button className="upload-button">Upload Document</button>
        </div>
      </div>

      <div className="document-sections-grid">
        {/* --- Business Documents Section --- */}
        <div className="document-section">
          <h2>Business Documents</h2>

          <div className="input-field">
            <label htmlFor="trade-license">Trade License</label>
            <input
              id="trade-license"
              type="text"
              value={tradeLicense}
              onChange={(e) => setTradeLicense(e.target.value)}
              className="document-input"
            />
          </div>

          <div className="input-field">
            <label htmlFor="rta-approvals">RTA Approvals</label>
            <input
              id="rta-approvals"
              type="text"
              value={rtaApprovals}
              onChange={(e) => setRtaApprovals(e.target.value)}
              className="document-input"
            />
          </div>
        </div>

        {/* --- Certificates and Insurance Section --- */}
        <div className="document-section">
          <h2 className="hidden-heading">Certificates</h2>

          <div className="input-field">
            <label htmlFor="tax-certificate">Tax Certificate</label>
            <input
              id="tax-certificate"
              type="text"
              value={taxCertificate}
              onChange={(e) => setTaxCertificate(e.target.value)}
              className="document-input"
            />
          </div>

          <div className="input-field">
            <label htmlFor="insurance-commercial">
              Insurance for Commercial Operations
            </label>
            <input
              id="insurance-commercial"
              type="text"
              value={insuranceCommercial}
              onChange={(e) => setInsuranceCommercial(e.target.value)}
              className="document-input"
            />
          </div>
        </div>

        {/* --- Spare Parts Section --- */}
        <div className="document-section spare-parts-left">
          <h2>Spare Parts</h2>

          <div className="input-field">
            <label htmlFor="import-export">Import/Export Certificate</label>
            <input
              id="import-export"
              type="text"
              value={importExport}
              onChange={(e) => setImportExport(e.target.value)}
              className="document-input"
            />
          </div>
        </div>

        {/* --- Invoice / Authenticity Proof Section --- */}
        <div className="document-section spare-parts-right">
          <h2 className="hidden-heading">Proof</h2>

          <div className="input-field">
            <label htmlFor="invoice-proof">Invoice / Authenticity Proof</label>
            <input
              id="invoice-proof"
              type="text"
              value={invoiceProof}
              onChange={(e) => setInvoiceProof(e.target.value)}
              className="document-input"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Document;
