import React from "react";

const UserTable = ({
  users,
  onSelectUser,
  onEditUser,
  onDeleteUser,
  onAddUserClick,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center mb-4 space-x-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search..."
            className="w-full p-2 border border-gray-300 rounded-lg pl-10"
          />
          <span className="absolute left-3 top-2 text-gray-400">🔍</span>
        </div>
        <button
          className="bg-yellow-200 text-yellow-800 px-3 py-2 rounded text-sm font-medium flex items-center"
          onClick={onAddUserClick}
        >
          <span className="text-xl">+</span>
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-yellow-100">
            <th className="p-2 border-b border-gray-300 text-left text-gray-600">
              Name
            </th>
            <th className="p-2 border-b border-gray-300 text-center text-gray-600">
              Designation
            </th>
            <th className="p-2 border-b border-gray-300 text-left text-gray-600">
              Role
            </th>
            <th className="p-2 border-b border-gray-300 text-center text-gray-600">
              Status
            </th>
            <th className="p-2 border-b border-gray-300 text-left text-gray-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user._id || user.id}
              className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
              onClick={() => onSelectUser(user)}
            >
              <td className="p-2 border-r border-gray-200">{user.name}</td>
              <td className="p-2 border-r border-gray-200 text-center">
                {user.designation}
              </td>
              <td className="p-2 border-r border-gray-200 text-blue-600">
                {user.role}
              </td>
              <td
                className={`p-2 border-r border-gray-200 text-center ${
                  user.status === "Active" ? "text-green-600" : "text-red-600"
                }`}
              >
                {user.status}
              </td>
              <td className="p-2 flex space-x-2 justify-center">
                <span
                  className="cursor-pointer text-blue-500"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditUser(user);
                  }}
                >
                  ✎
                </span>
                <span
                  className="cursor-pointer text-red-500"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteUser(user._id || user.id);
                  }}
                >
                  ✖
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
