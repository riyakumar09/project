import React from "react";
import { Users } from "lucide-react";

const stats = [
  { title: "Total Bookings", value: 6589, icon: <Users /> },
  { title: "Total Rooms", value: 6589, icon: <Users /> },
  { title: "Overall Occupancy Rate", value: 6589, icon: <Users /> },
  { title: "Total Transaction", value: 6589, icon: <Users /> },
];

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-4 gap-6 p-6">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="bg-white shadow rounded-xl p-4 flex items-center space-x-4"
        >
          <div className="p-3 bg-orange-100 rounded-full text-orange-500">
            {stat.icon}
          </div>
          <div>
            <p className="text-sm text-gray-500">{stat.title}</p>
            <p className="text-xl font-bold text-yellow-500">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
