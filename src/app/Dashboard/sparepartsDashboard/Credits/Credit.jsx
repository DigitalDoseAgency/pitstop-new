"use client";
import React from "react";
import Image from "next/image";
import "./Credit.css";
import { useSpareDashboardStore } from "@/store/useSpareDashboardStore";

const Credit = () => {
  const { creditData, activePlan, setActivePlan } = useSpareDashboardStore();

  const usedPercentage =
    (creditData.creditsUsed / creditData.totalCredits) * 100;

  return (
    <div className="credits-container">
      <h2 className="credits-title">Credits & Management</h2>
      <p className="credits-subtitle">
        Manage your credits, purchase additional credits, and track your usage.
      </p>

      <div className="credits-grid">
        {/* Card 1 */}
        <div className="credits-card-Available active-card">
          <div className="credits-header">
            <div className="credit-text">
              <p>Credits</p>
              <h3>Available Credits</h3>
            </div>
            <button className="active">Active</button>
          </div>
          <div className="credit-info-section">
            <div className="credit-section">
              <div className="credits-info">
                <div className="icon">
                  <Image src="/SpareAssets/credit.png" alt="credit" width={18} height={18} />
                </div>
                <div className="info">
                  <p>Total Credits</p>
                  <h2>{creditData.totalCredits}</h2>
                </div>
              </div>

              <div className="credits-info">
                <div className="icon">
                  <Image src="/SpareAssets/dollar.png" alt="dollar" width={18} height={18} />
                </div>
                <div className="info">
                  <p>Cost</p>
                  <h2>{creditData.cost}</h2>
                </div>
              </div>
            </div>
            <hr />
            <p className="billing-cycle">Billing Cycle: {creditData.billingCycle}</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="balance-card">
          <h3>Credit Balance</h3>

          <div className="balance-info">
            <p className="green-text">
              <Image src="/SpareAssets/remaining.png" alt="remaining" width={20} height={20} />
              &nbsp;Credits Remaining
            </p>
            <h2 style={{ color: "#00C100" }}>{creditData.creditsRemaining}</h2>
          </div>

          <div className="balance-info">
            <p className="orange-text">
              <Image src="/SpareAssets/UsedArrow.png" alt="used" width={20} height={20} />
              &nbsp;Credits Used This Cycle
            </p>
            <h2 style={{ color: "#F4B520" }}>{creditData.creditsUsed}</h2>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${usedPercentage}%` }}
            ></div>
          </div>
          <p className="progress-text">
            {usedPercentage.toFixed(1)}% used &nbsp;|&nbsp;{" "}
            {creditData.totalCredits} Total
          </p>
        </div>

        {/* Card 3 */}
        <div className="purchase-section card-style">
          <h3>
            <Image src="/SpareAssets/add.png" alt="add" width={20} height={20} />
            &nbsp;Purchase Extra Credits
          </h3>
          <p>Need More Credits? Add them to your current plan instantly.</p>
          <div className="purchase-options">
            <div className="credit-box">100 Credits</div>
            <div className="credit-box popular">300 Credits</div>
            <div className="credit-box">500 Credits</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="plan-section card-style">
          <h3>
            <Image src="/SpareAssets/SelectArrow.png" alt="select" width={20} height={20} />
            &nbsp;Select your plan for more benefits
          </h3>
          <p>Choose a plan that fits your usage and budget best.</p>

          <div className="plan-options">
            {creditData.plans.map((plan, index) => (
              <div
                key={index}
                className={`plan-box ${
                  activePlan === plan.name ? "active-plan" : ""
                }`}
                onClick={() => setActivePlan(plan.name)}
              >
                <span>{plan.name}</span>
                <span className="plan-credits">{plan.credits} Credits</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Credit;
