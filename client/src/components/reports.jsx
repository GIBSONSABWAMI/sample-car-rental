import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, ResponsiveContainer
} from "recharts";
import StatsCard from "./statsCard";

export default function Reports({ vehicles = [], bookings = [] }) {

  const pendingBookings = bookings.filter(b => b.status === "Pending").length;

  const bookingsOverTime = bookings.reduce((acc, booking) => {
    const date = booking.rentalPeriod.split(" ")[0];
    const existing = acc.find(b => b.date === date);
    if (existing) existing.count += 1;
    else acc.push({ date, count: 1 });
    return acc;
  }, []);

  const vehiclesBookedCount = vehicles.map(v => ({
    name: v.name,
    count: bookings.filter(b => b.vehicle === v.name).length
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"];

  return (
    <div className="reports-page">
      <h1>Analytics & Reports</h1>

      <div className="stats-cards">
        <StatsCard title="Total Vehicles" value={vehicles.length} />
        <StatsCard title="Total Bookings" value={bookings.length} />
        <StatsCard title="Pending Bookings" value={pendingBookings} />
      </div>

      <div className="charts-container">

        <div className="chart-box">
          <h3>Bookings Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bookingsOverTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#8884d8" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Most Booked Vehicles</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vehiclesBookedCount}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}