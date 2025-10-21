import React from 'react';


export default function ChartWrapper({ children }: { children: React.ReactNode }) {
return <div className="bg-white p-4 rounded-2xl shadow min-h-[300px]">{children}</div>;
}