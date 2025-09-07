import React from "react";
import StatsGrid from "../components/StatsGrid.jsx";
import Chartbox from "../components/Chartbox.jsx";
import RoomOccupancy from "../components/RoomOccupancy.jsx";
import TransactionsTable from "../components/TransactionsTable.jsx";

export default function Dashboard() {
  return (
    <div className=" bg-gray-50">
      <StatsGrid />
      <div className="grid grid-cols-3 gap-6 mt-6">
        <Chartbox />
        <RoomOccupancy />
      </div>
      <div className="mt-6">
        <TransactionsTable />
      </div>
    </div>
  );
}
