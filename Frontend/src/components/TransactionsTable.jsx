import React from "react";
import { DollarSign, ChevronDown, ChevronRight } from "lucide-react";

const revenueCards = [
  { label: "Total Revenue", value: "$375,874" },
  { label: "Room Revenue", value: "5,874" },
  { label: "Other Revenue", value: "35,874" },
];

const transactions = [
  [
    "Abantika Sadhukhan",
    "Student",
    "23 May, 2025",
    "#17836576",
    "Room Category 1",
    "$520",
  ],
  [
    "Abantika Sadhukhan",
    "Student",
    "23 May, 2025",
    "#78539",
    "Room Category 1",
    "$2250",
  ],
  [
    "Abantika Sadhukhan",
    "Student",
    "23 May, 2025",
    "#368356",
    "Room Category 1",
    "$4540",
  ],
  [
    "Abantika Sadhukhan",
    "Student",
    "23 May, 2025",
    "#2575683",
    "Room Category 1",
    "$4450",
  ],
];

export default function TransactionsTable() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold text-lg mb-6">Orders & Transactions</h3>

      <div className="flex items-center justify-between mb-6">
        <div className="grid grid-cols-3 gap-6 flex-1">
          {revenueCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-4 rounded-xl text-center shadow-sm"
            >
              <DollarSign className="w-6 h-6 mx-auto text-blue-500" />
              <p className="text-gray-500 text-sm">{card.label}</p>
              <p className="text-xl font-bold text-blue-500">{card.value}</p>
            </div>
          ))}
        </div>

        <button className="ml-6 flex items-center bg-gray-100 px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-200">
          Last 7 days
          <ChevronDown className="ml-2 w-4 h-4" />
        </button>
      </div>

      <button className="w-full flex items-center justify-between bg-gray-100 text-gray-500 font-medium px-4 py-3 rounded-lg mb-6">
        View Report
        <ChevronRight className="w-5 h-5" />
      </button>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-500 text-left">
            <th className="pb-2">Name</th>
            <th className="pb-2">Purchase Date</th>
            <th className="pb-2">Purchase ID</th>
            <th className="pb-2">Room Category</th>
            <th className="pb-2">Paid Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((row, idx) => (
            <tr key={idx} className="border-t">
              <td className="py-3 flex items-center space-x-2">
                <img
                  src="/profile.jpg"
                  alt="avatar"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p className="font-medium">{row[0]}</p>
                  <p className="text-xs text-gray-500">{row[1]}</p>
                </div>
              </td>
              <td>{row[2]}</td>
              <td>{row[3]}</td>
              <td>{row[4]}</td>
              <td>
                <span className="px-3 py-1 bg-blue-100 text-blue-500 rounded-full font-semibold">
                  {row[5]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
