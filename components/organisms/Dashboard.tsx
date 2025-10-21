import React from 'react';
import SalesChart from '../charts/SalesChart';

export default function Dashboard() {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Sales Overview</h2>
      <SalesChart />
    </div>
  );
}
