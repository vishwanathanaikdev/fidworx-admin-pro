// src/components/dashboard/AddVisitors.js
"use client";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  UserPlus,
  FilePlus,
  CheckCircle,
  Search,
  Loader2,
  X,
} from "lucide-react";

const AddVisitors = () => {
  const [step, setStep] = useState(1);
  const [visitorData, setVisitorData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });
  const [newVisitorId, setNewVisitorId] = useState(null);

  const [leadData, setLeadData] = useState({
    propertyId: "",
    message: "",
    assignedAgentId: "",
    propertyType: "" // ✅ ADDED: propertyType to the state
  });
  const [properties, setProperties] = useState([]);
  const [assignableUsers, setAssignableUsers] = useState([]);

  const [propertySearch, setPropertySearch] = useState("");
  const [userSearch, setUserSearch] = useState("");

  // New states for enhanced property search
  const [isPropertyDropdownOpen, setIsPropertyDropdownOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [propertySearchResults, setPropertySearchResults] = useState([]);
  const [isSearchingProperties, setIsSearchingProperties] = useState(false);

  // New states for enhanced user search
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userSearchResults, setUserSearchResults] = useState([]);
  const [isSearchingUsers, setIsSearchingUsers] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Use backend API URL from environment variable, remove trailing slash
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  // Enhanced property search with debouncing and result limiting
  const searchProperties = useCallback(
    async (searchTerm) => {
      if (!searchTerm || searchTerm.length < 2) {
        setPropertySearchResults([]);
        setIsSearchingProperties(false);
        return;
      }

      try {
        setIsSearchingProperties(true);
        const endpoints = [
          `${baseUrl}/api/searchCoWorkingSpaceData?search=${encodeURIComponent(
            searchTerm
          )}`,
          `${baseUrl}/api/searchManageOfficeData?search=${encodeURIComponent(
            searchTerm
          )}`,
          `${baseUrl}/api/searchOfficeSpaceData?search=${encodeURIComponent(
            searchTerm
          )}`,
        ];

        const responses = await Promise.all(
          endpoints.map((url) =>
            fetch(url, {
              headers: { "x-api-key": apiKey },
              signal: AbortController.signal, // Add timeout handling
            })
          )
        );
        const jsons = await Promise.all(responses.map((res) => res.json()));

        const allProperties = jsons.flatMap((json) => json.data || []);

        // Filter and limit results on frontend for better performance
        const filteredProperties = allProperties
          .filter(
            (prop) =>
              prop.buildingName
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
              prop.location?.city
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
              prop.location?.area
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase())
          )
          .slice(0, 10); // Limit to 10 results for better UX

        setPropertySearchResults(filteredProperties);
        setProperties(allProperties); // Keep full list for reference
      } catch (e) {
        console.error("Property search error:", e);
        setError("Failed to search for properties.");
        setPropertySearchResults([]);
      } finally {
        setIsSearchingProperties(false);
      }
    },
    [baseUrl, apiKey]
  );

  // Enhanced user search with debouncing and result limiting
  const searchUsers = useCallback(
    async (searchTerm) => {
      if (!searchTerm || searchTerm.length < 2) {
        setUserSearchResults([]);
        setIsSearchingUsers(false);
        return;
      }

      try {
        setIsSearchingUsers(true);
        const usersRes = await fetch(
          `${baseUrl}/api/getFlattenedMasterUsersData?search=${encodeURIComponent(
            searchTerm
          )}`,
          { headers: { "x-api-key": apiKey } }
        );
        const usersJson = await usersRes.json();

        if (usersJson.success) {
          const managers = (usersJson.data || [])
            .filter((u) => u.role === "manager")
            .filter(
              (u) =>
                u.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                u.city?.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .slice(0, 10); // Limit to 10 results

          setUserSearchResults(managers);
          setAssignableUsers(
            usersJson.data?.filter((u) => u.role === "manager") || []
          );
        }
      } catch (e) {
        console.error("User search error:", e);
        setError("Failed to search for users.");
        setUserSearchResults([]);
      } finally {
        setIsSearchingUsers(false);
      }
    },
    [baseUrl, apiKey]
  );

  // Debounced search effects
  useEffect(() => {
    const handler = setTimeout(() => {
      if (propertySearch) {
        searchProperties(propertySearch);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [propertySearch, searchProperties]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (userSearch) {
        searchUsers(userSearch);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [userSearch, searchUsers]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".property-dropdown-container")) {
        setIsPropertyDropdownOpen(false);
      }
      if (!event.target.closest(".user-dropdown-container")) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleVisitorChange = (e) =>
    setVisitorData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleLeadChange = (e) =>
    setLeadData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handlePropertySelect = (property) => {
    setSelectedProperty(property);
    setLeadData((prev) => ({ ...prev, propertyId: property._id, propertyType: property.type })); // ✅ ADDED: set propertyType
    setPropertySearch(property.buildingName);
    setIsPropertyDropdownOpen(false);
  };

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setLeadData((prev) => ({ ...prev, assignedAgentId: user.userId }));
    setUserSearch(user.fullName);
    setIsUserDropdownOpen(false);
  };

  const clearPropertySelection = () => {
    setSelectedProperty(null);
    setPropertySearch("");
    setLeadData((prev) => ({ ...prev, propertyId: "", propertyType: "" })); // ✅ ADDED: clear propertyType
    setPropertySearchResults([]);
  };

  const clearUserSelection = () => {
    setSelectedUser(null);
    setUserSearch("");
    setLeadData((prev) => ({ ...prev, assignedAgentId: "" }));
    setUserSearchResults([]);
  };

  const handleVisitorSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(`${baseUrl}/api/postVisitUsersData`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey },
        body: JSON.stringify(visitorData),
      });
      const json = await res.json();
      if (!res.ok || !json.success)
        throw new Error(json.message || "Failed to create visitor.");

      setNewVisitorId(json.data._id);
      setSuccess(
        `Visitor "${json.data.fullName}" created! Now, create a lead for them.`
      );
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const payload = { ...leadData, visitorId: newVisitorId };
      const res = await fetch(`${baseUrl}/api/postLeadData`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success)
        throw new Error(json.message || "Failed to create lead.");

      setSuccess("Lead created successfully for the new visitor!");
      setTimeout(() => {
        setStep(1);
        setVisitorData({ fullName: "", email: "", mobile: "", city: "" });
        setLeadData({ propertyId: "", message: "", assignedAgentId: "", propertyType: "" }); // ✅ ADDED: clear propertyType
        setNewVisitorId(null);
        setSuccess(null);
        // Reset search states
        clearPropertySelection();
        clearUserSelection();
      }, 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Onboard New Visitor and Create Lead
        </h1>

        {error && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-md">
            {success}
          </div>
        )}

        <div className="bg-white p-8 rounded-lg shadow-md">
          {step === 1 ? (
            <form onSubmit={handleVisitorSubmit}>
              <div className="flex items-center mb-4">
                <UserPlus className="text-blue-500 mr-3" />
                <h2 className="text-xl font-semibold">
                  Step 1: Add Visitor Details
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={visitorData.fullName}
                    onChange={handleVisitorChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={visitorData.email}
                    onChange={handleVisitorChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={visitorData.mobile}
                    onChange={handleVisitorChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-gray-700"
                  >
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={visitorData.city}
                    onChange={handleVisitorChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                >
                  {loading ? "Saving..." : "Save and Proceed to Create Lead"}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLeadSubmit}>
              <div className="flex items-center mb-4 text-green-600">
                <CheckCircle className="mr-3" />
                <h2 className="text-xl font-semibold">
                  Visitor &quot;{visitorData.fullName}&quot; Created!
                </h2>
              </div>
              <div className="flex items-center mb-4">
                <FilePlus className="text-blue-500 mr-3" />
                <h2 className="text-xl font-semibold">Step 2: Create Lead</h2>
              </div>
              <div className="space-y-4">
                {/* Enhanced Property Search Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Property <span className="text-red-500">*</span>
                  </label>
                  <div className="property-dropdown-container relative">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Type to search properties... (min 2 characters)"
                        value={propertySearch}
                        onChange={(e) => {
                          setPropertySearch(e.target.value);
                          setIsPropertyDropdownOpen(true);
                        }}
                        onFocus={() => {
                          if (propertySearch.length >= 2) {
                            setIsPropertyDropdownOpen(true);
                          }
                        }}
                        className="pl-10 pr-10 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      {selectedProperty && (
                        <button
                          type="button"
                          onClick={clearPropertySelection}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                      {isSearchingProperties && (
                        <div className="absolute right-3 top-3">
                          <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* Property Dropdown Results */}
                    {isPropertyDropdownOpen && propertySearch.length >= 2 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                        {propertySearchResults.length > 0 ? (
                          <>
                            <div className="px-3 py-2 bg-gray-50 text-xs text-gray-500 border-b">
                              Showing {propertySearchResults.length} results
                            </div>
                            {propertySearchResults.map((property) => (
                              <div
                                key={property._id}
                                onClick={() => handlePropertySelect(property)}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100"
                              >
                                <div className="font-medium text-sm">
                                  {property.buildingName}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {property.location?.area},{" "}
                                  {property.location?.city}
                                  {property.location?.state &&
                                    `, ${property.location.state}`}
                                </div>
                              </div>
                            ))}
                          </>
                        ) : (
                          <div className="px-3 py-2 text-sm text-gray-500">
                            {isSearchingProperties
                              ? "Searching..."
                              : "No properties found"}
                          </div>
                        )}
                      </div>
                    )}

                    {propertySearch.length > 0 && propertySearch.length < 2 && (
                      <div className="text-xs text-gray-500 mt-1">
                        Type at least 2 characters to search
                      </div>
                    )}
                  </div>

                  {/* Hidden input to make form validation work */}
                  <input
                    type="hidden"
                    name="propertyId"
                    value={leadData.propertyId}
                    required
                  />
                </div>

                {/* Enhanced User Search Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assign To (Manager) <span className="text-red-500">*</span>
                  </label>
                  <div className="user-dropdown-container relative">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Type to search managers... (min 2 characters)"
                        value={userSearch}
                        onChange={(e) => {
                          setUserSearch(e.target.value);
                          setIsUserDropdownOpen(true);
                        }}
                        onFocus={() => {
                          if (userSearch.length >= 2) {
                            setIsUserDropdownOpen(true);
                          }
                        }}
                        className="pl-10 pr-10 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      {selectedUser && (
                        <button
                          type="button"
                          onClick={clearUserSelection}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                      {isSearchingUsers && (
                        <div className="absolute right-3 top-3">
                          <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* User Dropdown Results */}
                    {isUserDropdownOpen && userSearch.length >= 2 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                        {userSearchResults.length > 0 ? (
                          <>
                            <div className="px-3 py-2 bg-gray-50 text-xs text-gray-500 border-b">
                              Showing {userSearchResults.length} managers
                            </div>
                            {userSearchResults.map((user) => (
                              <div
                                key={user.userId}
                                onClick={() => handleUserSelect(user)}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100"
                              >
                                <div className="font-medium text-sm">
                                  {user.fullName}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {user.email}
                                </div>
                              </div>
                            ))}
                          </>
                        ) : (
                          <div className="px-3 py-2 text-sm text-gray-500">
                            {isSearchingUsers
                              ? "Searching..."
                              : "No managers found"}
                          </div>
                        )}
                      </div>
                    )}

                    {userSearch.length > 0 && userSearch.length < 2 && (
                      <div className="text-xs text-gray-500 mt-1">
                        Type at least 2 characters to search
                      </div>
                    )}
                  </div>

                  {/* Hidden input to make form validation work */}
                  <input
                    type="hidden"
                    name="assignedAgentId"
                    value={leadData.assignedAgentId}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message / Requirement
                  </label>
                  <textarea
                    name="message"
                    value={leadData.message}
                    onChange={handleLeadChange}
                    required
                    rows="3"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  ></textarea>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm text-gray-600 hover:underline"
                >
                  Back to Edit Visitor
                </button>
                <button
                  type="submit"
                  disabled={
                    loading || !leadData.propertyId || !leadData.assignedAgentId
                  }
                  className="flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                >
                  {loading ? "Creating Lead..." : "Create Lead"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddVisitors;