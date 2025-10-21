import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { salesData } from '../../data/sales';

export default function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={salesData}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="2022" fill="#8884d8" />
        <Bar dataKey="2023" fill="#82ca9d" />
        <Bar dataKey="2024" fill="#ffc658" />
      </BarChart>
    </ResponsiveContainer>
  );
}
