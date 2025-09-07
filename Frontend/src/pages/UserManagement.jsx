import React, { useState, useEffect } from "react";
import axios from "axios";
import UserTable from "../components/UserTable";
import UserDetails from "../components/UserDetails";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8006/api/userdetails/all");
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleSelectUser = async (user) => {
    try {
      const res = await axios.get(
        `http://localhost:8006/api/userdetails/${user._id || user.id}`
      );
      setSelectedUser(res.data);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  const handleAddUser = async (newUser) => {
    try {
      await axios.post("http://localhost:8006/api/userdetails/pst", newUser);
      fetchUsers();
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  const handleUpdateUser = async (updatedUser) => {
    try {
      await axios.put(
        `http://localhost:8006/api/userdetails/edit/${updatedUser.id}`,
        updatedUser
      );
      fetchUsers();
      setSelectedUser(updatedUser);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:8006/api/userdetails/del/${id}`);
      fetchUsers();
      setSelectedUser(null);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-1/2 p-4 bg-white">
        <div className="flex items-center mb-4 space-x-2">
          <div className="text-2xl mr-2">👤</div>
          <h2 className="text-xl font-semibold text-gray-700">
            User Management
          </h2>
        </div>
        <UserTable
          users={users}
          onSelectUser={handleSelectUser}
          onDeleteUser={handleDeleteUser}
        />
      </div>

      <UserDetails
        selectedUser={selectedUser}
        onAddUser={handleAddUser}
        onUpdateUser={handleUpdateUser}
        onDeleteUser={handleDeleteUser}
      />
    </div>
  );
};

export default UserManagement;
