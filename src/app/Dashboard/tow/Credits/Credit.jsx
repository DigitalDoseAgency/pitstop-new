"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineCreditCardOff } from "react-icons/md";
import { TbTransactionPound, TbCreditCard } from "react-icons/tb";
import { MdDelete, MdEdit } from "react-icons/md";
import "./credit.css";

// Data from the image representation
const lineData = [
  { date: "20 Jun", credits: 80, paid: 90 },
  { date: "21 Jun", credits: 90, paid: 95 },
  { date: "22 Jun", credits: 95, paid: 105 },
  { date: "23 Jun", credits: 110, paid: 120 },
  { date: "24 Jun", credits: 125, paid: 100 },
  { date: "25 Jun", credits: 120, paid: 125 },
  { date: "26 Jun", credits: 110, paid: 90 },
  { date: "27 Jun", credits: 140, paid: 110 },
  { date: "28 Jun", credits: 115, paid: 120 },
  { date: "29 Jun", credits: 100, paid: 85 },
  { date: "30 Jun", credits: 90, paid: 105 },
];

const barDataDay = [
  { label: "Mon", credits: 50 },
  { label: "Tue", credits: 80 },
  { label: "Wed", credits: 70 },
  { label: "Thu", credits: 100 },
  { label: "Fri", credits: 60 },
  { label: "Sat", credits: 90 },
  { label: "Sun", credits: 40 },
];

const barDataWeek = [
  { label: "W1", credits: 250 },
  { label: "W2", credits: 380 },
  { label: "W3", credits: 300 },
  { label: "W4", credits: 450 },
];

const transactions = [
  {
    type: "Listing",
    id: "123.456",
    credits: 200,
    status: "Complete",
    amount: "AED 200",
    payment: "Wallet",
  },
  {
    type: "Promotion",
    id: "123.456",
    credits: 200,
    status: "Complete",
    amount: "AED 200",
    payment: "Wallet",
  },
  {
    type: "Car Listing",
    id: "123.456",
    credits: 200,
    status: "Complete",
    amount: "AED 200",
    payment: "Wallet",
  },
  {
    type: "Bike Listing",
    id: "123.456",
    credits: 200,
    status: "Complete",
    amount: "AED 200",
    payment: "Wallet",
  },
];

function CreditPage() {
  return (
    <div className="credit-container">
      {/* --- Top Section: Stats, Line Chart, Credits Use, and Payment Methods --- */}
      <div className="top-section">
        <div className="left-column">
          {/* Top Stats */}
          <div className="stats-row">
            <div className="stat-card yellow">
              <h3>
                <span className="icon">
                  <MdOutlineCreditCardOff />
                </span>
                Credits Used
              </h3>
              <p>147</p>
            </div>

            <div className="stat-card purple">
              <h3>
                <span className="icon">
                  <TbTransactionPound />
                </span>
                Transactions
              </h3>
              <p>
                10 <span className="stat-percent">+32%</span>
              </p>
            </div>

            <div className="stat-card green">
              <h3>
                <span className="icon">
                  <TbCreditCard />
                </span>
                Balance Credits
              </h3>
              <p>
                1548 <span className="stat-percent">+32%</span>
              </p>
            </div>
          </div>

          {/* Line Chart */}
          <div className="chart-card line-chart-card">
            <div className="header">
              <div className="credit">
                <h3>
                  <span className="square-purple"></span> Buy Credits
                </h3>
                <h3>
                  <span className="square-yellow"></span> Amount Paid
                </h3>
              </div>
              <div className="time-line">
                <p>
                  From{" "}
                  <span>
                    20 June <IoIosArrowDown className="icon" />
                  </span>
                  To{" "}
                  <span>
                    20 July <IoIosArrowDown className="icon" />
                  </span>
                </p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart
                data={lineData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e5e7eb"
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: "10px" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: "10px" }}
                  domain={[60, 140]}
                />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="credits"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 0 }}
                  activeDot={{
                    r: 8,
                    fill: "#6366f1",
                    stroke: "white",
                    strokeWidth: 2,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="paid"
                  stroke="#fbbf24"
                  strokeWidth={3}
                  dot={{ r: 0 }}
                  activeDot={{
                    r: 8,
                    fill: "#fbbf24",
                    stroke: "white",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column */}
        <div className="right-column">
          {/* Credit Use */}
          <div className="info-card credit-use-card">
            <h3 className="info-title">
              <img
                src="/TowAssests/credits.png"
                alt="Credit Use Icon"
                className="info-icon"
                width="20"
                height="20"
              />
              Credits Use
            </h3>

            <div className="credit-list">
              <div className="credit-list-item">
                <div className="credit-info">
                  <h2>Listing Car</h2>
                  <p>June 19 2023 at 16:42</p>
                </div>
                <span className="credit-value">100 Credits</span>
              </div>
              <div className="credit-list-item">
                <div className="credit-info">
                  <h2>Additional Listings</h2>
                  <p>June 12 2023 at 10:18</p>
                </div>
                <span className="credit-value">100 Credits</span>
              </div>
              <div className="credit-list-item">
                <div className="credit-info">
                  <h2>Premium Listings</h2>
                  <p>June 08 2023 at 23:05</p>
                </div>
                <span className="credit-value">50 Credits</span>
              </div>
              <div className="credit-list-item">
                <div className="credit-info">
                  <h2>Spotlight Listings</h2>
                  <p>June 02 2023 at 09:15</p>
                </div>
                <span className="credit-value">100 Credits</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="payment-container info-card">
            <div className="payment-header">
              <h3 className="info-title">
                <img
                  src="/TowAssests/Wallet.png"
                  alt="Credit Use Icon"
                  className="info-icon"
                  width="20"
                  height="20"
                />
                Payment Methods
              </h3>
            </div>

            <div className="card-list">
              <div className="card-box visa-primary">
                <img
                  src="/TowAssests/visa.png"
                  alt="Visa Logo"
                  className="card-logo"
                  width="36"
                  height="24"
                />
                <div className="card-info">3419 Debit Card</div>
              </div>

              <div className="card-box pink-card">
                <img
                  src="/TowAssests/Vector.png"
                  alt="MasterCard Logo"
                  className="card-logo"
                  width="36"
                  height="24"
                />
                <div className="card-info">3419 Debit Card</div>
              </div>

              <div className="card-box visa-secondary">
                <img
                  src="/TowAssests/visa.png"
                  alt="Visa Logo"
                  className="card-logo"
                  width="36"
                  height="24"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Bottom Section --- */}
      <div className="bottom-section">
        <div className="chart-card activity-charts">
          <h3>Activity Charts</h3>
          <div className="activity-chart-wrapper">
            <div className="bar-chart-section">
              <h4>Per Day Credits</h4>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart
                  data={barDataDay}
                  margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                >
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    style={{ fontSize: "10px" }}
                  />
                  <Bar
                    dataKey="credits"
                    fill="#fbbf24"
                    radius={[4, 4, 0, 0]}
                    barSize={8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bar-chart-section">
              <h4>Per Week Credits</h4>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart
                  data={barDataWeek}
                  margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                >
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    style={{ fontSize: "10px" }}
                  />
                  <Bar
                    dataKey="credits"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                    barSize={8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="credit-system-details">
              <p>Credit System Details</p>
              <button className="view-details-btn">View details</button>
            </div>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="table-card transaction-details">
          <div className="table-header">
            <h3 className="info-title">
              <img
                src="/TowAssests/credits.png"
                alt="Credit Use Icon"
                className="info-icon"
                width="20"
                height="20"
              />
              Transaction Details
            </h3>
            <a href="#" className="view-all">
              View All
            </a>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>ID</th>
                  <th>Credits Used</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, i) => (
                  <tr key={i}>
                    <td>{t.type}</td>
                    <td>{t.id}</td>
                    <td>{t.credits}</td>
                    <td>
                      <span className="status-badge complete">{t.status}</span>
                    </td>
                    <td>{t.amount}</td>
                    <td>{t.payment}</td>
                    <td className="action-icons">
                      <MdEdit className="edit" />
                      <MdDelete className="delete" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreditPage;
