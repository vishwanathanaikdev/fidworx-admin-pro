"use client";
import React, { useState, useEffect } from "react";
import {
  Building,
  MapPin,
  Camera,
  FileSpreadsheet,
  Settings,
  Plus,
  X,
  Save,
  Users,
} from "lucide-react";

const AddProperty = () => {
  const [propertyType, setPropertyType] = useState("");
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [agents, setAgents] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedOfficeSpaceFile, setSelectedOfficeSpaceFile] = useState(null);
  // NEW state for bulk upload result UI
  const [bulkResult, setBulkResult] = useState(null);
  const [officeSpaceBulkResult, setOfficeSpaceBulkResult] = useState(null);
  const [bulkError, setBulkError] = useState("");
  const [officeSpaceBulkError, setOfficeSpaceBulkError] = useState("");
  const [showBulkDetails, setShowBulkDetails] = useState(true);
  const [showOfficeSpaceBulkDetails, setShowOfficeSpaceBulkDetails] =
    useState(true);
  const [isManagedUploading, setIsManagedUploading] = useState(false);
  const [isOfficeUploading, setIsOfficeUploading] = useState(false);

  // Configurable Google Sheet link for the sample Excel file
  const sampleExcelUrl = process.env.NEXT_PUBLIC_SAMPLE_EXCEL_URL || "";

  // Use backend API URL from environment variable, remove trailing slash
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const propertyTypes = [
    {
      value: "co-working",
      label: "Co-Working Space",
      endpoint: "/api/postCoWorkingSpaceData",
    },
    {
      value: "office",
      label: "Office Space",
      endpoint: "/api/postOfficeSpaceData",
    },
    {
      value: "managed",
      label: "Managed Office Space",
      endpoint: "/api/postManagedOfficeData",
    },
  ];

  const showMessage = (type, content) => {
    setMessageType(type);
    setMessage(content);
    setTimeout(() => setMessage(""), 4000);
  };

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleOfficeSpaceFileChange = (event) => {
    setSelectedOfficeSpaceFile(event.target.files[0]);
  };

  const handleOfficeSpaceBulkUpload = async () => {
    if (!selectedOfficeSpaceFile) {
      showMessage("error", "Please select a file to upload.");
      return;
    }

    const ext = selectedOfficeSpaceFile.name.split(".").pop()?.toLowerCase();
    if (!["xlsx", "xls", "csv"].includes(ext)) {
      showMessage("error", "Please upload a .xlsx, .xls, or .csv file.");
      return;
    }

    setIsOfficeUploading(true);
    setOfficeSpaceBulkResult(null);
    setOfficeSpaceBulkError("");

    try {
      const form = new FormData();
      form.append("file", selectedOfficeSpaceFile);

      const response = await fetch(
        `${baseUrl}/api/postOfficeSpaceDataWithExcel`,
        {
          method: "POST",
          headers: { "x-api-key": apiKey },
          body: form,
        }
      );

      let result = {};
      try {
        result = await response.json();
      } catch (e) {
        result = { message: "Unexpected response from server." };
      }

      if (response.ok && result?.success) {
        setOfficeSpaceBulkResult(result.results || null);
        setOfficeSpaceBulkError("");
        showMessage("success", result.message || "Bulk upload successful!");
      } else {
        setOfficeSpaceBulkResult(result.results || null);
        setOfficeSpaceBulkError(result.message || "Bulk upload failed.");
        showMessage("error", result.message || "Bulk upload failed.");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      setOfficeSpaceBulkResult(null);
      setOfficeSpaceBulkError("An error occurred during the upload.");
      showMessage("error", "An error occurred during the upload.");
    } finally {
      setIsOfficeUploading(false);
    }
  };

  const handleBulkUpload = async () => {
    if (!selectedFile) {
      showMessage("error", "Please select a file to upload.");
      return;
    }

    // Basic extension check
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    if (!["xlsx", "xls", "csv"].includes(ext)) {
      showMessage("error", "Please upload a .xlsx, .xls, or .csv file.");
      return;
    }

    setIsManagedUploading(true);
    setBulkResult(null);
    setBulkError("");

    try {
      const form = new FormData();
      form.append("file", selectedFile);

      const response = await fetch(
        `${baseUrl}/api/postManagedOfficeDataUsingExcel`,
        {
          method: "POST",
          headers: { "x-api-key": apiKey },
          body: form,
        }
      );

      // Try to parse response JSON safely
      let result = {};
      try {
        result = await response.json();
      } catch (e) {
        // Non-JSON cases
        result = { message: "Unexpected response from server." };
      }

      // Surface backend’s details if provided
      if (response.ok && result?.success) {
        setBulkResult(result.results || null);
        setBulkError("");
        showMessage("success", result.message || "Bulk upload successful!");
      } else {
        setBulkResult(result.results || null);
        setBulkError(result.message || "Bulk upload failed.");
        showMessage("error", result.message || "Bulk upload failed.");
      }
      if (result.details) {
        console.error("Server details:", result.details);
        showMessage(
          "error",
          `${result.message} — ${
            result.details.message || JSON.stringify(result.details)
          }`
        );
      } else {
        showMessage("error", result.message || "Bulk upload failed.");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      setBulkResult(null);
      setBulkError("An error occurred during the upload.");
      showMessage("error", "An error occurred during the upload.");
    } finally {
      setIsManagedUploading(false);
    }
  };

  // Initialize form data based on property type
  const initializeFormData = (type) => {
    const baseData = {
      buildingName: "",
      type: type,
      generalInfo: {},
      amenities: {},
      location: {
        address: "",
        city: "",
        zone: "",
        locationOfProperty: "",
        link: "",
      },
      transit: {
        metroStations: [""],
        busStations: [""],
        trainStations: [""],
        airports: [""],
      },
      publicFacilities: {},
      images: [""],
      availability_status: "Available",
      is_active: true,
      availability_date: "",
      assigned_agent: "",
      additionalContacts: [{ name: "", phone: "", email: "", role: "" }],
      internal_notes: "",
    };

    if (type === "co-working") {
      baseData.generalInfo = {
        seaterOffered: "",
        deskTypes: "",
        floorSize: "",
        totalBuiltUpArea: "",
        floors: "",
        floorsName: "",
        rentPerSeat: "",
        dayPassPrice: "",
        meetingRoomHourlyRate: "",
        rentPrice: "",
        maintenanceCharges: "",
        powerBackup: false,
        ocAvailability: false,
        lockInPeriod: "",
        furnishingLevel: "",
        membershipPlans: "",
        receptionHours: "",
      };
      baseData.amenities = {
        parking: false,
        parking4Wheeler: false,
        parking2Wheeler: false,
        security: false,
        security24x7: false,
        cctv: false,
        pantryArea: false,
        cafeteria: false,
        coffeeTea: false,
        firstAidKit: false,
        fireExtinguisher: false,
        airConditioners: false,
        powerBackup: false,
        wifi: false,
        lift: false,
        gym: false,
        loungeArea: false,
        chairs: "",
        washrooms: "",
        meetingRooms: false,
        trainingRooms: false,
        eventSpace: false,
        reception: false,
        mailHandling: false,
        printingServices: false,
        communityEvents: false,
        storageLockers: false,
      };
      baseData.publicFacilities = {
        hospital: [""],
        restaurants: [""],
        atms: [""],
      };
    } else if (type === "office") {
      baseData.generalInfo = {
        seaterOffered: "",
        floorSize: "",
        totalBuiltUpArea: "",
        floors: "",
        floorsName: "",
        rentPerSeat: "",
        rentPrice: "",
        maintenanceCharges: "",
        powerBackup: false,
        ocAvailability: false,
        lockInPeriod: "",
        furnishingLevel: "",
      };
      baseData.amenities = {
        parking: false,
        parking4Wheeler: false,
        parking2Wheeler: false,
        security: false,
        security24x7: false,
        pantryArea: false,
        firstAidKit: false,
        fireExtinguisher: false,
        airConditioners: false,
        powerBackup: false,
        wifi: false,
        lift: false,
        gym: false,
        chairs: "",
        washrooms: "",
        meetingRooms: false,
      };
      baseData.publicFacilities = {
        hospital: [""],
        restaurants: [""],
        atms: [""],
      };
    } else if (type === "managed") {
      baseData.generalInfo = {
        seaterOffered: "",
        rentPerSeat: "",
        powerAndBackup: "",
        ocAvailability: false,
        lockInPeriod: "",
        furnishingLevel: "",
      };
      baseData.amenities = {
        parking: "",
        chairsDesks: false,
        washrooms: "",
        meetingRooms: false,
        security: false,
        pantryArea: false,
        firstAidKit: false,
        fireExtinguisher: false,
        airConditioners: false,
        powerBackup: false,
        recreationArea: false,
        privateCabin: false,
        receptionArea: false,
        wifi: false,
      };
      baseData.location.areaSqft = "";
      baseData.publicFacilities = {
        hospitals: [""],
        restaurants: [""],
        atms: [""],
      };
    }

    setFormData(baseData);
  };

  // Fetch agents
  useEffect(() => {
    const fetchData = async () => {
      try {
        try {
          const agentsResponse = await fetch(
            `${baseUrl}/api/getFlattenedMasterUsersData?page=1&size=100`,
            {
              headers: { "x-api-key": apiKey },
            }
          );
          if (agentsResponse.ok) {
            const agentsResult = await agentsResponse.json();
            setAgents(agentsResult.data || []);
          }
        } catch (agentError) {
          console.log("Agents endpoint not available:", agentError.message);
          setAgents([
            { userId: "1", fullName: "John Doe" },
            { userId: "2", fullName: "Jane Smith" },
            { userId: "3", fullName: "Mike Johnson" },
          ]);
        }
      } catch (error) {
        console.error("Error in fetchData:", error);
        setAgents([
          { userId: "1", fullName: "Demo Agent 1" },
          { userId: "2", fullName: "Demo Agent 2" },
        ]);
      }
    };

    fetchData();
  }, [apiKey, baseUrl]);

  const handlePropertyTypeChange = (e) => {
    const selectedType = e.target.value;
    setPropertyType(selectedType);
    if (selectedType) {
      initializeFormData(selectedType);
    } else {
      setFormData({});
    }
  };

  const handleInputChange = (section, field, value, index = null) => {
    setFormData((prev) => {
      const newData = { ...prev };

      if (section && field) {
        if (!newData[section]) newData[section] = {};

        if (index !== null) {
          if (!Array.isArray(newData[section][field])) {
            newData[section][field] = [];
          }
          newData[section][field][index] = value;
        } else {
          newData[section][field] = value;
        }
      } else if (field) {
        if (index !== null) {
          if (!Array.isArray(newData[field])) {
            newData[field] = [];
          }
          newData[field][index] = value;
        } else {
          newData[field] = value;
        }
      }

      return newData;
    });
  };

  const addArrayItem = (section, field) => {
    if (field === 'images' && formData.images.length >= 6) {
      showMessage('error', 'You can only add a maximum of 6 images.');
      return;
    }
    setFormData((prev) => {
      if (section) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: [...(prev[section]?.[field] || []), ""],
          },
        };
      } else {
        return {
          ...prev,
          [field]: [...(prev[field] || []), ""],
        };
      }
    });
  };

  const removeArrayItem = (section, field, index) => {
    setFormData((prev) => {
      if (section) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: prev[section][field].filter((_, i) => i !== index),
          },
        };
      } else {
        return {
          ...prev,
          [field]: prev[field].filter((_, i) => i !== index),
        };
      }
    });
  };

  const addContact = () => {
    setFormData((prev) => ({
      ...prev,
      additionalContacts: [
        ...prev.additionalContacts,
        { name: "", phone: "", email: "", role: "" },
      ],
    }));
  };

  const removeContact = (index) => {
    setFormData((prev) => ({
      ...prev,
      additionalContacts: prev.additionalContacts.filter((_, i) => i !== index),
    }));
  };

  const validateAndCleanData = (data) => {
    const cleanData = { ...data };

    if (cleanData.transit) {
      Object.keys(cleanData.transit).forEach((key) => {
        cleanData.transit[key] = cleanData.transit[key].filter(
          (item) => item && item.trim() !== ""
        );
      });
    }

    if (cleanData.publicFacilities) {
      Object.keys(cleanData.publicFacilities).forEach((key) => {
        cleanData.publicFacilities[key] = cleanData.publicFacilities[
          key
        ].filter((item) => item && item.trim() !== "");
      });
    }

    cleanData.images = cleanData.images.filter((img) => {
      if (!img || img.trim() === "") return false;
      try {
        new URL(img);
        return true;
      } catch {
        return false;
      }
    });

    cleanData.additionalContacts = cleanData.additionalContacts.filter(
      (contact) => contact.name || contact.phone || contact.email
    );

    if (!cleanData.assigned_agent || cleanData.assigned_agent.trim() === "") {
      throw new Error("Assigned agent is required");
    }

    if (cleanData.generalInfo) {
      Object.keys(cleanData.generalInfo).forEach((key) => {
        const value = cleanData.generalInfo[key];
        if (typeof value === "string") {
          if (propertyType === "managed" && key === "rentPerSeat") {
            if (value.trim() === "") {
              delete cleanData.generalInfo[key];
            }
          } else if (
            key.includes("seaterOffered") ||
            key.includes("floors") ||
            key.includes("rentPerSeat") ||
            key.includes("Price") ||
            key.includes("Rate")
          ) {
            const numValue = parseFloat(value);
            if (!isNaN(numValue)) {
              cleanData.generalInfo[key] = numValue;
            } else if (value.trim() === "") {
              delete cleanData.generalInfo[key];
            }
          }
        }
      });
    }

    if (propertyType === "managed" && cleanData.location?.areaSqft) {
      const areaValue = parseFloat(cleanData.location.areaSqft);
      if (!isNaN(areaValue)) {
        cleanData.location.areaSqft = areaValue;
      } else {
        delete cleanData.location.areaSqft;
      }
    }

    return cleanData;
  };

  const handleSubmit = async () => {
    if (!propertyType) {
      showMessage("error", "Please select a property type");
      return;
    }

    if (!formData.buildingName) {
      showMessage("error", "Building name is required");
      return;
    }

    if (!formData.assigned_agent) {
      showMessage("error", "Assigned agent is required");
      return;
    }

    setLoading(true);

    try {
      const selectedProperty = propertyTypes.find(
        (p) => p.value === propertyType
      );

      const cleanData = validateAndCleanData(formData);

      console.log("Sending data:", JSON.stringify(cleanData, null, 2));

      const response = await fetch(`${baseUrl}${selectedProperty.endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify(cleanData),
      });

      const result = await response.json();
      console.log("Response:", result);

      if (response.ok && result.success) {
        showMessage("success", `${selectedProperty.label} added successfully!`);
        setPropertyType("");
        setFormData({});
      } else {
        showMessage("error", result.message || "Failed to add property");
      }
    } catch (error) {
      console.error("Error adding property:", error);
      showMessage("error", "Error adding property: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderGeneralInfo = () => {
    if (!propertyType || !formData.generalInfo) return null;

    const generalFields = Object.keys(formData.generalInfo);

    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Settings className="h-5 w-5 mr-2" />
          General Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {generalFields.map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.charAt(0).toUpperCase() +
                  field.slice(1).replace(/([A-Z])/g, " $1")}
                {(field === "seaterOffered" && propertyType !== "managed") ||
                (field === "rentPerSeat" && propertyType === "office") ||
                (field === "floors" && propertyType !== "managed")
                  ? " *"
                  : ""}
              </label>
              {typeof formData.generalInfo[field] === "boolean" ? (
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.generalInfo[field] || false}
                    onChange={(e) =>
                      handleInputChange("generalInfo", field, e.target.checked)
                    }
                    className="mr-2"
                  />
                  <span className="text-sm">Yes</span>
                </label>
              ) : field === "furnishingLevel" ? (
                <select
                  value={formData.generalInfo[field] || ""}
                  onChange={(e) =>
                    handleInputChange("generalInfo", field, e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Select Level</option>
                  <option value="Fully">Fully Furnished</option>
                  <option value="Semi">Semi Furnished</option>
                  <option value="Bare Shell">Bare Shell</option>
                  <option value="Warm Shell">Warm Shell</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              ) : (
                <input
                  type={
                    propertyType === "managed" && field === "rentPerSeat"
                      ? "text"
                      : field.includes("Price") ||
                        field.includes("Rate") ||
                        field.includes("Charges") ||
                        field === "seaterOffered" ||
                        field === "floors" ||
                        field === "rentPerSeat" ||
                        field === "dayPassPrice" ||
                        field === "meetingRoomHourlyRate"
                      ? "number"
                      : "text"
                  }
                  value={formData.generalInfo[field] || ""}
                  onChange={(e) =>
                    handleInputChange("generalInfo", field, e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                  placeholder={
                    propertyType === "managed" && field === "rentPerSeat"
                      ? "e.g., Rs.8500/- Per seat"
                      : `Enter ${field
                          .replace(/([A-Z])/g, " $1")
                          .toLowerCase()}`
                  }
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAmenities = () => {
    if (!propertyType || !formData.amenities) return null;

    const amenityFields = Object.keys(formData.amenities);

    return (
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Building className="h-5 w-5 mr-2" />
          Amenities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {amenityFields.map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.charAt(0).toUpperCase() +
                  field.slice(1).replace(/([A-Z])/g, " $1")}
              </label>
              {typeof formData.amenities[field] === "boolean" ? (
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.amenities[field] || false}
                    onChange={(e) =>
                      handleInputChange("amenities", field, e.target.checked)
                    }
                    className="mr-2"
                  />
                  <span className="text-sm">Available</span>
                </label>
              ) : (
                <input
                  type="text"
                  value={formData.amenities[field] || ""}
                  onChange={(e) =>
                    handleInputChange("amenities", field, e.target.value)
                  }
                  className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                  placeholder={
                    propertyType === "managed" && field === "parking"
                      ? "e.g., 2 wheeler parking"
                      : field === "washrooms"
                      ? "e.g., Separate Washroom"
                      : `Enter ${field
                          .replace(/([A-Z])/g, " $1")
                          .toLowerCase()}`
                  }
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderArrayField = (section, field, label) => {
    const items = section
      ? formData[section]?.[field] || [""]
      : formData[field] || [""];

    const isImagesField = field === 'images';
    const isAddButtonDisabled = isImagesField && items.length >= 6;

    return (
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
          <button
            type="button"
            onClick={() => addArrayItem(section, field)}
            className="text-blue-600 hover:text-blue-800 text-sm flex items-center disabled:text-gray-400 disabled:cursor-not-allowed"
            disabled={isAddButtonDisabled}
          >
            <Plus size={16} className="mr-1" />
            Add
          </button>
        </div>
        {items.map((item, index) => (
          <div key={index} className="flex mb-2">
            <input
              type="text"
              value={item || ""}
              onChange={(e) =>
                handleInputChange(section, field, e.target.value, index)
              }
              className="flex-1 p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
              placeholder={`Enter ${label.toLowerCase()}`}
            />
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem(section, field, index)}
                className="ml-2 text-red-600 hover:text-red-800"
              >
                <X size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Add New Property
        </h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              messageType === "success"
                ? "bg-green-100 text-green-700 border border-green-200"
                : messageType === "error"
                ? "bg-red-100 text-red-700 border border-red-200"
                : "bg-blue-100 text-blue-700 border border-blue-200"
            }`}
          >
            {message}
          </div>
        )}

        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 8,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <FileSpreadsheet size={18} />
            <h3 style={{ margin: 0, fontWeight: 600 }}>
              Bulk Upload (Managed Office)
            </h3>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              aria-label="Select Excel file (.xlsx/.xls/.csv)"
            />
            <button
              type="button"
              onClick={handleBulkUpload}
              disabled={isManagedUploading || !selectedFile}
              style={{
                background: isManagedUploading ? "#9ca3af" : "#155dfc",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                padding: "8px 12px",
                cursor: isManagedUploading ? "not-allowed" : "pointer",
              }}
            >
              {isManagedUploading ? "Uploading…" : "Upload Excel"}
            </button>

            <button
              type="button"
              onClick={() =>
                window.open(sampleExcelUrl, "_blank", "noopener,noreferrer")
              }
              disabled={!sampleExcelUrl}
              title={
                sampleExcelUrl
                  ? "Open sample spreadsheet"
                  : "Configure NEXT_PUBLIC_SAMPLE_EXCEL_URL"
              }
              style={{
                background: "#f3f4f6",
                color: "#111827",
                border: "1px solid #d1d5db",
                borderRadius: 6,
                padding: "8px 12px",
                cursor: sampleExcelUrl ? "pointer" : "not-allowed",
              }}
            >
              View sample excel file
            </button>
          </div>

          {(bulkError || bulkResult) && (
            <div style={{ marginTop: 16 }}>
              {bulkError && (
                <div
                  style={{
                    color: "#991b1b",
                    background: "#fee2e2",
                    border: "1px solid #fecaca",
                    padding: 8,
                    borderRadius: 6,
                  }}
                >
                  {bulkError}
                </div>
              )}

              {bulkResult && (
                <div
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 8,
                    marginTop: 12,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: 12,
                      background: "#f9fafb",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          background: "#e5fbea",
                          color: "#065f46",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        Inserted: {bulkResult?.successfullyInserted ?? 0}
                      </span>
                      <span
                        style={{
                          background: "#fff7ed",
                          color: "#9a3412",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        Duplicates: {bulkResult?.duplicatesFound ?? 0}
                      </span>
                      <span
                        style={{
                          background: "#fee2e2",
                          color: "#991b1b",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        Failed: {bulkResult?.failedEntries ?? 0}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBulkDetails((v) => !v)}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "#2563eb",
                        cursor: "pointer",
                      }}
                    >
                      {showBulkDetails ? "Hide details" : "Show details"}
                    </button>
                  </div>

                  {showBulkDetails && (
                    <div style={{ padding: 12 }}>
                      <div style={{ marginBottom: 12 }}>
                        <h4 style={{ margin: "0 0 8px 0" }}>Duplicates</h4>
                        {Array.isArray(bulkResult?.duplicates) &&
                        bulkResult.duplicates.length > 0 ? (
                          <ul style={{ margin: 0, paddingLeft: 18 }}>
                            {bulkResult.duplicates.map((d, idx) => (
                              <li key={`dup-${idx}`}>
                                <code>{d?.buildingName || "Unknown"}</code>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p style={{ margin: 0, color: "#6b7280" }}>
                            No duplicates detected.
                          </p>
                        )}
                      </div>

                      <div>
                        <h4 style={{ margin: "0 0 8px 0" }}>Failed rows</h4>
                        {Array.isArray(bulkResult?.failed) &&
                        bulkResult.failed.length > 0 ? (
                          <ul style={{ margin: 0, paddingLeft: 18 }}>
                            {bulkResult.failed.map((f, idx) => (
                              <li key={`fail-${idx}`}>
                                <code>{f?.buildingName || "Unknown"}</code>
                                {" — "}
                                <span style={{ color: "#991b1b" }}>
                                  {f?.reason || "Rejected"}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p style={{ margin: 0, color: "#6b7280" }}>
                            No failed rows.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 8,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <FileSpreadsheet size={18} />
            <h3 style={{ margin: 0, fontWeight: 600 }}>
              Bulk Upload (Office Space)
            </h3>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleOfficeSpaceFileChange}
              aria-label="Select Excel file (.xlsx/.xls/.csv)"
            />
            <button
              type="button"
              onClick={handleOfficeSpaceBulkUpload}
              disabled={isOfficeUploading || !selectedOfficeSpaceFile}
              style={{
                background: isOfficeUploading ? "#9ca3af" : "#155dfc",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                padding: "8px 12px",
                cursor: isOfficeUploading ? "not-allowed" : "pointer",
              }}
            >
              {isOfficeUploading ? "Uploading…" : "Upload Excel"}
            </button>
            <button
              type="button"
              onClick={() =>
                window.open(sampleExcelUrl, "_blank", "noopener,noreferrer")
              }
              disabled={!sampleExcelUrl}
              title={
                sampleExcelUrl
                  ? "Open sample spreadsheet"
                  : "Configure NEXT_PUBLIC_SAMPLE_EXCEL_URL"
              }
              style={{
                background: "#f3f4f6",
                color: "#111827",
                border: "1px solid #d1d5db",
                borderRadius: 6,
                padding: "8px 12px",
                cursor: sampleExcelUrl ? "pointer" : "not-allowed",
              }}
            >
              View sample excel file
            </button>
          </div>
          {(officeSpaceBulkError || officeSpaceBulkResult) && (
            <div style={{ marginTop: 16 }}>
              {officeSpaceBulkError && (
                <div
                  style={{
                    color: "#991b1b",
                    background: "#fee2e2",
                    border: "1px solid #fecaca",
                    padding: 8,
                    borderRadius: 6,
                  }}
                >
                  {officeSpaceBulkError}
                </div>
              )}
              {officeSpaceBulkResult && (
                <div
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 8,
                    marginTop: 12,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: 12,
                      background: "#f9fafb",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          background: "#e5fbea",
                          color: "#065f46",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        Inserted:{" "}
                        {officeSpaceBulkResult?.successfullyInserted ?? 0}
                      </span>
                      <span
                        style={{
                          background: "#fff7ed",
                          color: "#9a3412",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        Duplicates:{" "}
                        {officeSpaceBulkResult?.duplicatesFound ?? 0}
                      </span>
                      <span
                        style={{
                          background: "#fee2e2",
                          color: "#991b1b",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        Failed: {officeSpaceBulkResult?.failedEntries ?? 0}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowOfficeSpaceBulkDetails((v) => !v)}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "#2563eb",
                        cursor: "pointer",
                      }}
                    >
                      {showOfficeSpaceBulkDetails
                        ? "Hide details"
                        : "Show details"}
                    </button>
                  </div>
                  {showOfficeSpaceBulkDetails && (
                    <div style={{ padding: 12 }}>
                      <div style={{ marginBottom: 12 }}>
                        <h4 style={{ margin: "0 0 8px 0" }}>Duplicates</h4>
                        {Array.isArray(officeSpaceBulkResult?.duplicates) &&
                        officeSpaceBulkResult.duplicates.length > 0 ? (
                          <ul style={{ margin: 0, paddingLeft: 18 }}>
                            {officeSpaceBulkResult.duplicates.map((d, idx) => (
                              <li key={`dup-${idx}`}>
                                <code>{d?.buildingName || "Unknown"}</code>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p style={{ margin: 0, color: "#6b7280" }}>
                            No duplicates detected.
                          </p>
                        )}
                      </div>
                      <div>
                        <h4 style={{ margin: "0 0 8px 0" }}>Failed rows</h4>
                        {Array.isArray(officeSpaceBulkResult?.failed) &&
                        officeSpaceBulkResult.failed.length > 0 ? (
                          <ul style={{ margin: 0, paddingLeft: 18 }}>
                            {officeSpaceBulkResult.failed.map((f, idx) => (
                              <li key={`fail-${idx}`}>
                                <code>{f?.buildingName || "Unknown"}</code>
                                {" — "}
                                <span style={{ color: "#991b1b" }}>
                                  {f?.reason || "Rejected"}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p style={{ margin: 0, color: "#6b7280" }}>
                            No failed rows.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Select Property Type
          </h3>
          <select
            value={propertyType}
            onChange={handlePropertyTypeChange}
            className="w-full md:w-1/2 p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
          >
            <option value="">Choose Property Type</option>
            {propertyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {propertyType && (
          <>
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Building Name *
                  </label>
                  <input
                    type="text"
                    value={formData.buildingName || ""}
                    onChange={(e) =>
                      handleInputChange(null, "buildingName", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Enter building name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Availability Status
                  </label>
                  <select
                    value={formData.availability_status || "Available"}
                    onChange={(e) =>
                      handleInputChange(
                        null,
                        "availability_status",
                        e.target.value
                      )
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="Booked">Booked</option>
                    <option value="Sold Out">Sold Out</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assigned Agent *
                  </label>
                  <select
                    value={formData.assigned_agent || ""}
                    onChange={(e) =>
                      handleInputChange(null, "assigned_agent", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    required
                  >
                    <option value="">Select Agent (Required)</option>
                    {agents.map((agent) => (
                      <option key={agent.userId} value={agent.userId}>
                        {agent.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Availability Date
                  </label>
                  <input
                    type="date"
                    value={formData.availability_date || ""}
                    onChange={(e) =>
                      handleInputChange(
                        null,
                        "availability_date",
                        e.target.value
                      )
                    }
                    onInput={(e) => {
                      const value = e.target.value;
                      const [year, month, day] = value.split("-");
                      if (year && year.length > 4) {
                        e.target.value = `${year.slice(0, 4)}${
                          month ? "-" + month : ""
                        }${day ? "-" + day : ""}`;
                      }
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.is_active || false}
                      onChange={(e) =>
                        handleInputChange(null, "is_active", e.target.checked)
                      }
                      className="mr-2"
                    />
                    <span className="text-sm">Property is Active</span>
                  </label>
                </div>
              </div>
            </div>

            {renderGeneralInfo()}

            {renderAmenities()}

            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Location
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea
                    value={formData.location?.address || ""}
                    onChange={(e) =>
                      handleInputChange("location", "address", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    rows="2"
                    placeholder="Enter full address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.location?.city || ""}
                    onChange={(e) =>
                      handleInputChange("location", "city", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Enter city"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Zone
                  </label>
                  <input
                    type="text"
                    value={formData.location?.zone || ""}
                    onChange={(e) =>
                      handleInputChange("location", "zone", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Enter zone"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location Description
                  </label>
                  <input
                    type="text"
                    value={formData.location?.locationOfProperty || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "location",
                        "locationOfProperty",
                        e.target.value
                      )
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="e.g., Near Metro Station"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Google Maps Link
                  </label>
                  <input
                    type="url"
                    value={formData.location?.link || ""}
                    onChange={(e) =>
                      handleInputChange("location", "link", e.target.value)
                    }
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Enter Google Maps URL"
                  />
                </div>
                {propertyType === "managed" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Area (Sq.ft)
                    </label>
                    <input
                      type="number"
                      value={formData.location?.areaSqft || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "location",
                          "areaSqft",
                          e.target.value
                        )
                      }
                      className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                      placeholder="Enter area in sq.ft"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Transit Options
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderArrayField("transit", "metroStations", "Metro Stations")}
                {renderArrayField("transit", "busStations", "Bus Stations")}
                {renderArrayField("transit", "trainStations", "Train Stations")}
                {renderArrayField("transit", "airports", "Airports")}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Public Facilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {propertyType === "managed" ? (
                  <>
                    {renderArrayField(
                      "publicFacilities",
                      "hospitals",
                      "Hospitals"
                    )}
                    {renderArrayField(
                      "publicFacilities",
                      "restaurants",
                      "Restaurants"
                    )}
                    {renderArrayField("publicFacilities", "atms", "ATMs")}
                  </>
                ) : (
                  <>
                    {renderArrayField(
                      "publicFacilities",
                      "hospital",
                      "Hospitals"
                    )}
                    {renderArrayField(
                      "publicFacilities",
                      "restaurants",
                      "Restaurants"
                    )}
                    {renderArrayField("publicFacilities", "atms", "ATMs")}
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Camera className="h-5 w-5 mr-2" />
                Property Images (Max 6 - Valid URLs only)
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Enter valid image URLs (must start with http:// or https://)
              </p>
              {renderArrayField("", "images", "Image URLs")}
            </div>

            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Additional Contacts
                </h3>
                <button
                  type="button"
                  onClick={addContact}
                  className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                >
                  <Plus size={16} className="mr-1" />
                  Add Contact
                </button>
              </div>
              {formData.additionalContacts?.map((contact, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 p-4 border border-gray-200 rounded"
                >
                  <input
                    type="text"
                    value={contact.name}
                    onChange={(e) => {
                      const newContacts = [...formData.additionalContacts];
                      newContacts[index].name = e.target.value;
                      handleInputChange(
                        null,
                        "additionalContacts",
                        newContacts
                      );
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Contact Name"
                  />
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => {
                      const newContacts = [...formData.additionalContacts];
                      newContacts[index].phone = e.target.value;
                      handleInputChange(
                        null,
                        "additionalContacts",
                        newContacts
                      );
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Phone Number"
                  />
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => {
                      const newContacts = [...formData.additionalContacts];
                      newContacts[index].email = e.target.value;
                      handleInputChange(
                        null,
                        "additionalContacts",
                        newContacts
                      );
                    }}
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                    placeholder="Email"
                  />
                  <div className="flex">
                    <input
                      type="text"
                      value={contact.role}
                      onChange={(e) => {
                        const newContacts = [...formData.additionalContacts];
                        newContacts[index].role = e.target.value;
                        handleInputChange(
                          null,
                          "additionalContacts",
                          newContacts
                        );
                      }}
                      className="flex-1 p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                      placeholder="Role"
                    />
                    {formData.additionalContacts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeContact(index)}
                        className="ml-2 text-red-600 hover:text-red-800"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Internal Notes
              </h3>
              <textarea
                value={formData.internal_notes || ""}
                onChange={(e) =>
                  handleInputChange(null, "internal_notes", e.target.value)
                }
                className="w-full p-3 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                rows="4"
                placeholder="Add any internal notes or comments about this property..."
              />
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setPropertyType("");
                    setFormData({});
                  }}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`px-6 py-2 text-white rounded-lg flex items-center ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  <Save size={16} className="mr-2" />
                  {loading ? "Adding Property..." : "Add Property"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AddProperty;