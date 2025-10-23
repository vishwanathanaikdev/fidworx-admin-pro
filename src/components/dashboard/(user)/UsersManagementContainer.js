// src/components/dashboard/(user)/UsersManagementContainer.js
"use client";
import React, { useState, useEffect } from "react";
import ManageUser from "./ManageUser";
import UsersDetails from "./UsersDetails";
import { getFlattenedMasterUsersData } from "@/lib/api";

const UsersManagementContainer = () => {
  const [view, setView] = useState("list"); // 'list' or 'details'
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getFlattenedMasterUsersData({
        page: 1,
        size: 500,
      });
      if (response.success) {
        setUsers(response.data || []);
      } else {
        throw new Error(response.message || "Failed to fetch users.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Function to handle viewing user details
  const handleViewUser = (user) => {
    setSelectedUser(user);
    setIsEditMode(false); // Ensure we are in view mode
    setView("details");
  };

  // ✅ Function to handle editing a user
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsEditMode(true); // Set to edit mode
    setView("details");
  };

  // ✅ Function to go back to the user list
  const handleBackToList = () => {
    setView("list");
    setSelectedUser(null);
    fetchUsers(); // Refresh the list in case of updates
  };

  // if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

return (
  <div className="user-management-container">
    {/* {loading && <div>Loading...</div>} */}
    {error && <div className="error">Error: {error}</div>}
    
    {view === 'list' && (
      <ManageUser 
        onViewUser={handleViewUser}
        onEditUser={handleEditUser}
      />
    )}
    
    {view === 'details' && selectedUser && (
      <UsersDetails 
        userId={selectedUser._id}
        mode={isEditMode ? 'edit' : 'view'}
        onBack={handleBackToList}
      />
    )}
  </div>
);

};

export default UsersManagementContainer;
