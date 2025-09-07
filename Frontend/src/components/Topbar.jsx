import React from "react";
import { Search } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex items-center justify-between bg-white shadow rounded-[15px] px-6 py-3 w-full">
      <div className="flex items-center bg-gray-100 rounded-[15px] px-4 py-2 flex-grow max-w-xl">
        <Search className="text-gray-500 mr-3" size={20} />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none text-sm w-full"
        />
      </div>

      <div className="flex items-center space-x-4 ml-6">
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
      </div>
    </div>
  );
}
