import React from "react";

const rooms = [
  ["2 BHK Double Bed", 34, "60%"],
  ["4 BHK Single Bed", 52, "60%"],
  ["3 BHK Double Bed", 42, "60%"],
  ["2 BHK Double Bed", 53, "60%"],
];

export default function RoomOccupancy() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="flex justify-between mb-2">
        <h3 className="font-semibold">Room Occupancy</h3>
        <select className="border rounded px-2 py-1 text-sm">
          <option>Monthly</option>
        </select>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-500">
            <th className="text-left pb-2">Room Category</th>
            <th className="text-left pb-2">Total Count</th>
            <th className="text-left pb-2">Occupancy Rate</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((row, idx) => (
            <tr
              key={idx}
              className={`${idx === 0 ? "border border-orange-400" : ""}`}
            >
              <td className="py-1">{row[0]}</td>
              <td>{row[1]}</td>
              <td>{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
