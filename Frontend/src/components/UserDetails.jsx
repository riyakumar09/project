import React, { useState, useEffect } from "react";
import { Pencil } from "lucide-react";

const UserDetails = ({ selectedUser, onUserDeleted }) => {
  const apiBaseUrl = "http://localhost:8006/api";

  const [isEditingBasic, setIsEditingBasic] = useState(false);
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [editedUser, setEditedUser] = useState(selectedUser);

  useEffect(() => {
    setEditedUser(selectedUser);
  }, [selectedUser]);

  if (!selectedUser) {
    return (
      <div className="w-1/2 p-4 bg-white text-gray-500">
        Select a user to view details
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedUser({ ...editedUser, [name]: value });
  };

  const updateUserAPI = async (data) => {
    try {
      const response = await fetch(`${apiBaseUrl}/users/${selectedUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update user");
      alert("User updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Error updating user");
    }
  };

  const handleSaveBasic = async () => {
    await updateUserAPI({
      name: editedUser.name,
      email: editedUser.email,
      phone: editedUser.phone,
      address: editedUser.address,
    });
    setIsEditingBasic(false);
  };

  const handleSaveRole = async () => {
    await updateUserAPI({
      role: editedUser.role,
      feature: editedUser.feature,
    });
    setIsEditingRole(false);
  };

  const handleDeleteUser = async () => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const response = await fetch(`${apiBaseUrl}/users/${selectedUser.id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete user");
      alert("User deleted successfully!");
      if (onUserDeleted) onUserDeleted(selectedUser.id);
    } catch (error) {
      console.error(error);
      alert("Error deleting user");
    }
  };

  return (
    <div className="w-1/2 p-6 bg-gray-50 rounded-lg shadow">
      <div className="flex items-center space-x-4 mb-6">
        <img
          src={selectedUser.image || "https://via.placeholder.com/80"}
          alt="profile"
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          {isEditingBasic ? (
            <input
              type="text"
              name="name"
              value={editedUser.name}
              onChange={handleChange}
              className="text-xl font-semibold border-b border-gray-300 outline-none"
            />
          ) : (
            <h2 className="text-xl font-semibold">{selectedUser.name}</h2>
          )}
          <p className="text-gray-500">{selectedUser.userId}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-gray-700">Basic Info</h3>
          <Pencil
            className="w-4 h-4 text-orange-500 cursor-pointer"
            onClick={() => setIsEditingBasic(!isEditingBasic)}
          />
        </div>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium text-gray-600">Email:</span>{" "}
            {isEditingBasic ? (
              <input
                type="text"
                name="email"
                value={editedUser.email}
                onChange={handleChange}
                className="border rounded p-1 text-sm"
              />
            ) : (
              <span>{selectedUser.email}</span>
            )}
          </div>
          <div>
            <span className="font-medium text-gray-600">Mobile:</span>{" "}
            {isEditingBasic ? (
              <input
                type="text"
                name="phone"
                value={editedUser.phone}
                onChange={handleChange}
                className="border rounded p-1 text-sm"
              />
            ) : (
              <span>{selectedUser.phone}</span>
            )}
          </div>
          <div>
            <span className="font-medium text-gray-600">Address:</span>{" "}
            {isEditingBasic ? (
              <input
                type="text"
                name="address"
                value={editedUser.address}
                onChange={handleChange}
                className="border rounded p-1 text-sm w-full"
              />
            ) : (
              <span>{selectedUser.address}</span>
            )}
          </div>
        </div>
        {isEditingBasic && (
          <div className="flex justify-end mt-2 space-x-2">
            <button
              className="px-4 py-2 bg-gray-300 rounded"
              onClick={() => setIsEditingBasic(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-yellow-500 text-white rounded"
              onClick={handleSaveBasic}
            >
              Save
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-gray-700">Role Details</h3>
          <Pencil
            className="w-4 h-4 text-orange-500 cursor-pointer"
            onClick={() => setIsEditingRole(!isEditingRole)}
          />
        </div>
        <div className="flex items-center justify-center space-x-2 mb-2">
          <span className="font-medium text-gray-600">Role:</span>
          {isEditingRole ? (
            <input
              type="text"
              name="role"
              value={editedUser.role}
              onChange={handleChange}
              className="border rounded p-1 text-sm"
            />
          ) : (
            <span className="text-blue-600">{selectedUser.role}</span>
          )}
        </div>
        <div className="flex items-center justify-center space-x-2">
          <span className="font-medium text-gray-600">Feature:</span>
          {isEditingRole ? (
            <input
              type="text"
              name="feature"
              value={editedUser.feature}
              onChange={handleChange}
              className="border rounded p-1 text-sm w-full"
            />
          ) : (
            <span>{selectedUser.feature}</span>
          )}
        </div>
        {isEditingRole && (
          <div className="flex justify-end mt-2 space-x-2">
            <button
              className="px-4 py-2 bg-gray-300 rounded"
              onClick={() => setIsEditingRole(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-yellow-500 text-white rounded"
              onClick={handleSaveRole}
            >
              Save
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-4 flex justify-center items-center">
        <h3 className="font-semibold text-gray-700 mr-2">Designation:</h3>
        <span className="text-gray-700">{selectedUser.designation}</span>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6 flex justify-center items-center">
        <h3 className="font-semibold text-gray-700 mr-2">Status:</h3>
        <span
          className={`font-semibold ${
            selectedUser.status === "Active" ? "text-green-600" : "text-red-600"
          }`}
        >
          {selectedUser.status}
        </span>
      </div>

      <button
        className="w-full border border-red-400 text-red-600 px-4 py-2 rounded"
        onClick={handleDeleteUser}
      >
        Delete this User Profile
      </button>
    </div>
  );
};

export default UserDetails;
