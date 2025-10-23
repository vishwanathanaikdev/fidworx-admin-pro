// src/components/dashboard/Profile.js
import React, { useState, useEffect } from "react";
import { User, Phone, Image, Save, Edit2, X, Check, Eye, EyeOff, Camera, Mail, Shield } from "lucide-react";

const Profile = () => {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    profileImage: "",
    isActive: false,
  });
  const [role, setRole] = useState(''); // State for designation/role
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    fullName: "",
    mobile: "",
    profileImage: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageError, setImageError] = useState(false);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const showMessage = (type, content) => {
    setMessageType(type);
    setMessage(content);
    setTimeout(() => setMessage(""), 4000);
  };

  // Get userId from cookies
  const getUserIdFromCookies = () => {
    if (typeof document !== "undefined") {
      const cookies = document.cookie.split(";");
      for (let cookie of cookies) {
        const [name, value] = cookie.trim().split("=");
        if (name === "userId") {
          return value;
        }
      }
    }
    return null;
  };

  // Fetch user profile data
  const fetchUserProfile = async () => {
    const userId = getUserIdFromCookies();

    if (!userId) {
      showMessage("error", "User ID not found in cookies. Please login again.");
      setFetchLoading(false);
      return;
    }

    setFetchLoading(true);
    try {
      // 1. Fetch User Data
      const userResponse = await fetch(
        `${baseUrl}/api/getUsersDataWithId?Id=${userId}`,
        { headers: { "Content-Type": "application/json", "x-api-key": apiKey } }
      );
      if (!userResponse.ok) throw new Error("Failed to fetch user data");
      const userResult = await userResponse.json();
      if (!userResult.success || !userResult.data) throw new Error("User data not found");

      setUserData(userResult.data);
      setEditData({
        fullName: userResult.data.fullName || "",
        mobile: userResult.data.mobile || "",
        profileImage: userResult.data.profileImage || "",
      });

      // 2. Fetch User Profile to get roleId
      const profileResponse = await fetch(
        `${baseUrl}/api/getUsersProfileDataWithUserId?userId=${userId}`,
        { headers: { "Content-Type": "application/json", "x-api-key": apiKey } }
      );
      if (!profileResponse.ok) throw new Error("Failed to fetch user profile");
      const profileResult = await profileResponse.json();
      if (!profileResult.success || !profileResult.data) throw new Error("User profile not found");
      
      const roleId = profileResult.data.roleId;

      // 3. Fetch Role data to get roleName (designation)
      if(roleId) {
        const roleResponse = await fetch(
          `${baseUrl}/api/getRoleDataWithId?RoleID=${roleId}`,
          { headers: { "Content-Type": "application/json", "x-api-key": apiKey } }
        );
        if (!roleResponse.ok) throw new Error("Failed to fetch role data");
        const roleResult = await roleResponse.json();
        if (roleResult.success && roleResult.data) {
          setRole(roleResult.data.roleName);
        }
      }

    } catch (error) {
      console.error("Error fetching profile:", error);
      showMessage("error", `Error loading profile: ${error.message}`);
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Reset image error when user changes the URL
    if (name === 'profileImage') {
      setImageError(false);
    }
  };

  const validateForm = () => {
    if (!editData.fullName.trim()) {
      showMessage("error", "Full name is required");
      return false;
    }

    if (!editData.mobile.trim()) {
      showMessage("error", "Mobile number is required");
      return false;
    }

    if (!/^\d{10}$/.test(editData.mobile.trim())) {
      showMessage("error", "Please enter a valid 10-digit mobile number");
      return false;
    }

    return true;
  };

  const handleSaveProfile = async () => {
    if (!validateForm()) return;

    const userId = getUserIdFromCookies();
    if (!userId) {
      showMessage("error", "User ID not found. Please login again.");
      return;
    }

    setLoading(true);
    try {
      const updateData = {
        fullName: editData.fullName.trim(),
        mobile: editData.mobile.trim(),
        profileImage: editData.profileImage.trim() || undefined,
      };

      const response = await fetch(`${baseUrl}/api/putUsersDataWithId`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify({
          userId: userId,
          updateData: updateData,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setUserData((prev) => ({
          ...prev,
          fullName: editData.fullName,
          mobile: editData.mobile,
          profileImage: editData.profileImage,
        }));
        setEditMode(false);
        showMessage("success", "Profile updated successfully!");
      } else {
        showMessage("error", result.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      showMessage("error", "Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditData({
      fullName: userData.fullName || "",
      mobile: userData.mobile || "",
      profileImage: userData.profileImage || "",
    });
    setEditMode(false);
    setMessage("");
    setImageError(false);
  };

  const handleEditMode = () => {
    setEditMode(true);
    setMessage("");
  };

  const handleImageError = () => {
    setImageError(true);
  };

  if (fetchLoading) {
    return (
      <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <div className="text-gray-600 text-lg">Loading your profile...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your personal information and account settings</p>
        </div>

        {/* Message Toast */}
        {message && (
          <div className={`mb-6 p-4 rounded-xl border-l-4 shadow-lg transition-all duration-300 ${
            messageType === "success"
              ? "bg-green-50 border-green-500 text-green-800"
              : messageType === "error"
              ? "bg-red-50 border-red-500 text-red-800"
              : "bg-blue-50 border-blue-500 text-blue-800"
          }`}>
            <div className="flex items-center">
              <div className={`w-2 h-2 rounded-full mr-3 ${
                messageType === "success" ? "bg-green-500" : 
                messageType === "error" ? "bg-red-500" : "bg-blue-500"
              }`}></div>
              {message}
            </div>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Profile Header */}
          <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 px-8 py-10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
            </div>
            
            <div className="relative flex items-center justify-between">
              <div className="flex items-center space-x-6">
                {/* Profile Image */}
                <div className="relative group">
                  <div className="h-24 w-24 rounded-full ring-4 ring-white/30 overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-105">
                    {userData.profileImage && !imageError ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={userData.profileImage}
                        alt="Profile"
                        className="h-full w-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => setShowImageModal(true)}
                        onError={handleImageError}
                      />
                    ) : (
                      <div className="h-full w-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                        <User className="h-10 w-10 text-white" />
                      </div>
                    )}
                  </div>
                  {userData.profileImage && !imageError && (
                    <button
                      onClick={() => setShowImageModal(true)}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Eye className="h-6 w-6 text-white" />
                    </button>
                  )}
                </div>

                {/* User Info */}
                <div className="text-white">
                  <h2 className="text-2xl font-bold mb-1">
                    {userData.fullName || "User Name"}
                  </h2>
                  {role && (
                    <p className="text-blue-200 text-sm font-medium capitalize mb-2 flex items-center">
                        <Shield className="h-4 w-4 mr-2" />
                        {role}
                    </p>
                  )}
                  <p className="text-blue-100 mb-3 flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    {userData.email || "user@example.com"}
                  </p>
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full ${
                      userData.isActive
                        ? "bg-green-500/20 text-green-100 ring-1 ring-green-400/30"
                        : "bg-red-500/20 text-red-100 ring-1 ring-red-400/30"
                    }`}>
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        userData.isActive ? "bg-green-400" : "bg-red-400"
                      }`}></div>
                      {userData.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              <div>
                {!editMode ? (
                  <button
                    onClick={handleEditMode}
                    className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Edit2 size={18} />
                    <span className="font-medium">Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex space-x-3">
                    <button
                      onClick={handleSaveProfile}
                      disabled={loading}
                      className={`bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-4 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg ${
                        loading ? "opacity-50 cursor-not-allowed" : "hover:shadow-xl transform hover:scale-105"
                      }`}
                    >
                      {loading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      ) : (
                        <Check size={18} />
                      )}
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      disabled={loading}
                      className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-4 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <User className="inline h-4 w-4 mr-2 text-blue-600" />
                  Full Name
                </label>
                {editMode ? (
                  <input
                    type="text"
                    name="fullName"
                    value={editData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <div className="text-gray-900 bg-gray-50 px-4 py-3 rounded-xl border-2 border-transparent hover:border-gray-200 transition-colors">
                    {userData.fullName || "Not provided"}
                  </div>
                )}
              </div>

              {/* Mobile */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <Phone className="inline h-4 w-4 mr-2 text-blue-600" />
                  Mobile Number
                </label>
                {editMode ? (
                  <input
                    type="tel"
                    name="mobile"
                    value={editData.mobile}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter 10-digit mobile number"
                    pattern="[0-9]{10}"
                  />
                ) : (
                  <div className="text-gray-900 bg-gray-50 px-4 py-3 rounded-xl border-2 border-transparent hover:border-gray-200 transition-colors">
                    {userData.mobile || "Not provided"}
                  </div>
                )}
              </div>

              {/* Email (Read-only) */}
              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <Mail className="inline h-4 w-4 mr-2 text-blue-600" />
                  Email Address
                  <span className="text-xs text-gray-500 ml-2">(Read-only)</span>
                </label>
                <div className="text-gray-600 bg-gray-100 px-4 py-3 rounded-xl border-2 border-gray-200">
                  {userData.email || "Not provided"}
                </div>
              </div>

              {/* Profile Image URL */}
              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <Camera className="inline h-4 w-4 mr-2 text-blue-600" />
                  Profile Image URL
                </label>
                {editMode ? (
                  <div className="space-y-3">
                    <input
                      type="url"
                      name="profileImage"
                      value={editData.profileImage}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      placeholder="Enter profile image URL (optional)"
                    />
                    {editData.profileImage && (
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <button
                          type="button"
                          onClick={() => setShowImageModal(true)}
                          className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Preview Image
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-gray-900 bg-gray-50 px-4 py-3 rounded-xl border-2 border-transparent hover:border-gray-200 transition-colors">
                    {userData.profileImage ? (
                      <button
                        onClick={() => setShowImageModal(true)}
                        className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View Image</span>
                      </button>
                    ) : (
                      "No image provided"
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            {editMode && (
              <div className="mt-8 flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  onClick={handleCancelEdit}
                  disabled={loading}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 disabled:opacity-50 transition-all duration-200 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  disabled={loading}
                  className={`px-6 py-3 text-white rounded-xl flex items-center space-x-2 font-medium transition-all duration-200 ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105"
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>


      </div>

      {/* Image Modal */}
      {showImageModal && (userData.profileImage || editData.profileImage) && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 bg-gray-50 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Profile Image</h3>
              <button
                onClick={() => setShowImageModal(false)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={editMode ? editData.profileImage : userData.profileImage}
                alt="Profile"
                className="max-w-full max-h-[70vh] object-contain mx-auto rounded-xl shadow-lg"
                onError={() => setShowImageModal(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;