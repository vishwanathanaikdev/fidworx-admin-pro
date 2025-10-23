// src/components/dashboard/(property)/PropertyDetails.js
"use client";
import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Building,
  MapPin,
  Users,
  Calendar,
  Home,
  Briefcase,
  Coffee,
  RefreshCw,
  AlertCircle,
  Edit,
  Phone,
  Globe,
  IndianRupee,
  Clock,
  Settings,
  Info,
  Tag,
  Shield,
  Car,
  Utensils,
  Wifi,
  Zap,
  Camera,
  Download,
} from "lucide-react";

const PropertyDetails = ({ propertyId, onBack, onEdit }) => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const showMessage = (type, msg) => {
    // A simple alert for now, you can replace with a proper toast notification
    alert(`${type.toUpperCase()}: ${msg}`);
  };

  // In PropertyDetails.js
  const handleDownloadPpt = async (propertyId, propertyName) => {
    try {
      setLoading(true);
      const res = await fetch(`${baseUrl}/api/generate-ppt?id=${propertyId}`, {
        headers: { "x-api-key": apiKey },
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.message || "Failed to download PPT");
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(propertyName || "property")
        .toString()
        .replace(/[\\/:*?"<>|]+/g, "_")}_presentation.pptx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      showMessage("error", `Download failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const propertyTypeConfig = {
    "co-working": {
      label: "Co-Working Space",
      icon: Coffee,
      color: "bg-blue-500",
      fetchEndpoint: "/api/getCoWorkingSpaceDataWithId",
    },
    office: {
      label: "Office Space",
      icon: Briefcase,
      color: "bg-green-500",
      fetchEndpoint: "/api/getOfficeSpaceDataWithId",
    },
    managed: {
      label: "Managed Office",
      icon: Home,
      color: "bg-purple-500",
      fetchEndpoint: "/api/getManagedOfficeDataWithId",
    },
  };

  // Schema-based field definitions for each property type
  const getFieldSchema = (propertyType) => {
    const commonFields = {
      availability: [
        {
          field: "availability_status",
          label: "Availability Status",
          type: "text",
        },
        { field: "availability_date", label: "Available From", type: "date" },
        { field: "is_active", label: "Property Active", type: "boolean" },
      ],
      location: [
        {
          field: "location",
          nestedField: "address",
          label: "Full Address",
          type: "text",
          icon: MapPin,
        },
        { field: "location", nestedField: "city", label: "City", type: "text" },
        {
          field: "location",
          nestedField: "zone",
          label: "Zone/Area",
          type: "text",
        },
        {
          field: "location",
          nestedField: "locationOfProperty",
          label: "Location Description",
          type: "text",
        },
        {
          field: "location",
          nestedField: "link",
          label: "Map Link",
          type: "url",
          icon: Globe,
        },
      ],
      transit: [
        {
          field: "transit",
          nestedField: "metroStations",
          label: "Metro Stations",
          type: "array",
        },
        {
          field: "transit",
          nestedField: "busStations",
          label: "Bus Stations",
          type: "array",
        },
        {
          field: "transit",
          nestedField: "trainStations",
          label: "Train Stations",
          type: "array",
        },
        {
          field: "transit",
          nestedField: "airports",
          label: "Airports",
          type: "array",
        },
      ],
      contact: [
        {
          field: "additionalContacts",
          label: "Additional Contacts",
          type: "contact_array",
        },
      ],
      other: [
        { field: "internal_notes", label: "Internal Notes", type: "textarea" },
        { field: "images", label: "Images", type: "array", icon: Camera },
      ],
    };

    const schemas = {
      "co-working": {
        generalInfo: [
          {
            field: "generalInfo",
            nestedField: "seaterOffered",
            label: "Seats Offered",
            type: "number",
            icon: Users,
          },
          {
            field: "generalInfo",
            nestedField: "deskTypes",
            label: "Desk Types",
            type: "text",
            icon: Tag,
          },
          {
            field: "generalInfo",
            nestedField: "floorSize",
            label: "Floor Size",
            type: "text",
            icon: Home,
          },
          {
            field: "generalInfo",
            nestedField: "totalBuiltUpArea",
            label: "Total Built-up Area",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "floors",
            label: "Number of Floors",
            type: "number",
            icon: Building,
          },
          {
            field: "generalInfo",
            nestedField: "floorsName",
            label: "Floor Names",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "rentPerSeat",
            label: "Rent Per Seat",
            type: "number",
            icon: IndianRupee,
          },
          {
            field: "generalInfo",
            nestedField: "dayPassPrice",
            label: "Day Pass Price",
            type: "number",
          },
          {
            field: "generalInfo",
            nestedField: "meetingRoomHourlyRate",
            label: "Meeting Room Hourly Rate",
            type: "number",
          },
          {
            field: "generalInfo",
            nestedField: "rentPrice",
            label: "Rent Price",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "maintenanceCharges",
            label: "Maintenance Charges",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "powerBackup",
            label: "Power Backup",
            type: "boolean",
          },
          {
            field: "generalInfo",
            nestedField: "ocAvailability",
            label: "OC Availability",
            type: "boolean",
          },
          {
            field: "generalInfo",
            nestedField: "lockInPeriod",
            label: "Lock-in Period",
            type: "text",
            icon: Clock,
          },
          {
            field: "generalInfo",
            nestedField: "furnishingLevel",
            label: "Furnishing Level",
            type: "text",
            icon: Settings,
          },
          {
            field: "generalInfo",
            nestedField: "membershipPlans",
            label: "Membership Plans",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "receptionHours",
            label: "Reception Hours",
            type: "text",
          },
        ],
        amenities: [
          {
            field: "amenities",
            nestedField: "parking",
            label: "Parking",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "parking4Wheeler",
            label: "4-Wheeler Parking",
            type: "boolean",
            icon: Car,
          },
          {
            field: "amenities",
            nestedField: "parking2Wheeler",
            label: "2-Wheeler Parking",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "security",
            label: "Security",
            type: "boolean",
            icon: Shield,
          },
          {
            field: "amenities",
            nestedField: "security24x7",
            label: "24x7 Security",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "cctv",
            label: "CCTV",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "pantryArea",
            label: "Pantry Area",
            type: "boolean",
            icon: Utensils,
          },
          {
            field: "amenities",
            nestedField: "cafeteria",
            label: "Cafeteria",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "coffeeTea",
            label: "Coffee/Tea",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "firstAidKit",
            label: "First Aid Kit",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "fireExtinguisher",
            label: "Fire Extinguisher",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "airConditioners",
            label: "Air Conditioners",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "powerBackup",
            label: "Power Backup",
            type: "boolean",
            icon: Zap,
          },
          {
            field: "amenities",
            nestedField: "wifi",
            label: "WiFi",
            type: "boolean",
            icon: Wifi,
          },
          {
            field: "amenities",
            nestedField: "lift",
            label: "Lift",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "gym",
            label: "Gym",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "loungeArea",
            label: "Lounge Area",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "chairs",
            label: "Chairs",
            type: "text",
          },
          {
            field: "amenities",
            nestedField: "washrooms",
            label: "Washrooms",
            type: "text",
          },
          {
            field: "amenities",
            nestedField: "meetingRooms",
            label: "Meeting Rooms",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "trainingRooms",
            label: "Training Rooms",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "eventSpace",
            label: "Event Space",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "reception",
            label: "Reception",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "mailHandling",
            label: "Mail Handling",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "printingServices",
            label: "Printing Services",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "communityEvents",
            label: "Community Events",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "storageLockers",
            label: "Storage Lockers",
            type: "boolean",
          },
        ],
        publicFacilities: [
          {
            field: "publicFacilities",
            nestedField: "hospital",
            label: "Hospitals",
            type: "array",
          },
          {
            field: "publicFacilities",
            nestedField: "restaurants",
            label: "Restaurants",
            type: "array",
          },
          {
            field: "publicFacilities",
            nestedField: "atms",
            label: "ATMs",
            type: "array",
          },
        ],
      },
      office: {
        generalInfo: [
          {
            field: "generalInfo",
            nestedField: "seaterOffered",
            label: "Seats Offered",
            type: "number",
            icon: Users,
          },
          {
            field: "generalInfo",
            nestedField: "floorSize",
            label: "Floor Size",
            type: "text",
            icon: Home,
          },
          {
            field: "generalInfo",
            nestedField: "totalBuiltUpArea",
            label: "Total Built-up Area",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "floors",
            label: "Number of Floors",
            type: "number",
            icon: Building,
          },
          {
            field: "generalInfo",
            nestedField: "floorsName",
            label: "Floor Names",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "rentPerSeat",
            label: "Rent Per Seat",
            type: "number",
            icon: IndianRupee,
          },
          {
            field: "generalInfo",
            nestedField: "rentPrice",
            label: "Rent Price",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "maintenanceCharges",
            label: "Maintenance Charges",
            type: "text",
          },
          {
            field: "generalInfo",
            nestedField: "powerBackup",
            label: "Power Backup",
            type: "boolean",
            icon: Zap,
          },
          {
            field: "generalInfo",
            nestedField: "ocAvailability",
            label: "OC Availability",
            type: "boolean",
          },
          {
            field: "generalInfo",
            nestedField: "lockInPeriod",
            label: "Lock-in Period",
            type: "text",
            icon: Clock,
          },
          {
            field: "generalInfo",
            nestedField: "furnishingLevel",
            label: "Furnishing Level",
            type: "text",
            icon: Settings,
          },
        ],
        amenities: [
          {
            field: "amenities",
            nestedField: "parking",
            label: "Parking",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "parking4Wheeler",
            label: "4-Wheeler Parking",
            type: "boolean",
            icon: Car,
          },
          {
            field: "amenities",
            nestedField: "parking2Wheeler",
            label: "2-Wheeler Parking",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "security",
            label: "Security",
            type: "boolean",
            icon: Shield,
          },
          {
            field: "amenities",
            nestedField: "security24x7",
            label: "24x7 Security",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "pantryArea",
            label: "Pantry Area",
            type: "boolean",
            icon: Utensils,
          },
          {
            field: "amenities",
            nestedField: "firstAidKit",
            label: "First Aid Kit",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "fireExtinguisher",
            label: "Fire Extinguisher",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "airConditioners",
            label: "Air Conditioners",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "powerBackup",
            label: "Power Backup",
            type: "boolean",
            icon: Zap,
          },
          {
            field: "amenities",
            nestedField: "wifi",
            label: "WiFi",
            type: "boolean",
            icon: Wifi,
          },
          {
            field: "amenities",
            nestedField: "lift",
            label: "Lift",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "gym",
            label: "Gym",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "chairs",
            label: "Chairs",
            type: "text",
          },
          {
            field: "amenities",
            nestedField: "washrooms",
            label: "Washrooms",
            type: "text",
          },
          {
            field: "amenities",
            nestedField: "meetingRooms",
            label: "Meeting Rooms",
            type: "boolean",
          },
        ],
        publicFacilities: [
          {
            field: "publicFacilities",
            nestedField: "hospital",
            label: "Hospitals",
            type: "array",
          },
          {
            field: "publicFacilities",
            nestedField: "restaurants",
            label: "Restaurants",
            type: "array",
          },
          {
            field: "publicFacilities",
            nestedField: "atms",
            label: "ATMs",
            type: "array",
          },
        ],
      },
      managed: {
        generalInfo: [
          {
            field: "generalInfo",
            nestedField: "seaterOffered",
            label: "Seats Offered",
            type: "number",
            icon: Users,
          },
          {
            field: "generalInfo",
            nestedField: "rentPerSeat",
            label: "Rent Per Seat",
            type: "text",
            icon: IndianRupee,
          },
          {
            field: "generalInfo",
            nestedField: "powerAndBackup",
            label: "Power and Backup",
            type: "text",
            icon: Zap,
          },
          {
            field: "generalInfo",
            nestedField: "ocAvailability",
            label: "OC Availability",
            type: "boolean",
          },
          {
            field: "generalInfo",
            nestedField: "lockInPeriod",
            label: "Lock-in Period",
            type: "text",
            icon: Clock,
          },
          {
            field: "generalInfo",
            nestedField: "furnishingLevel",
            label: "Furnishing Level",
            type: "text",
            icon: Settings,
          },
        ],
        amenities: [
          {
            field: "amenities",
            nestedField: "parking",
            label: "Parking",
            type: "text",
          },
          {
            field: "amenities",
            nestedField: "chairsDesks",
            label: "Chairs & Desks",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "washrooms",
            label: "Washrooms",
            type: "text",
          },
          {
            field: "amenities",
            nestedField: "meetingRooms",
            label: "Meeting Rooms",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "security",
            label: "Security",
            type: "boolean",
            icon: Shield,
          },
          {
            field: "amenities",
            nestedField: "pantryArea",
            label: "Pantry Area",
            type: "boolean",
            icon: Utensils,
          },
          {
            field: "amenities",
            nestedField: "firstAidKit",
            label: "First Aid Kit",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "fireExtinguisher",
            label: "Fire Extinguisher",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "airConditioners",
            label: "Air Conditioners",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "powerBackup",
            label: "Power Backup",
            type: "boolean",
            icon: Zap,
          },
          {
            field: "amenities",
            nestedField: "recreationArea",
            label: "Recreation Area",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "privateCabin",
            label: "Private Cabin",
            type: "boolean",
          },
          {
            field: "amenities",
            nestedField: "receptionArea",
            label: "Reception Area",
            type: "boolean",
          },
        ],
        location: [
          ...commonFields.location,
          {
            field: "location",
            nestedField: "areaSqft",
            label: "Area (sq ft)",
            type: "number",
          },
        ],
        publicFacilities: [
          {
            field: "publicFacilities",
            nestedField: "hospitals",
            label: "Hospitals",
            type: "array",
          },
          {
            field: "publicFacilities",
            nestedField: "restaurants",
            label: "Restaurants",
            type: "array",
          },
          {
            field: "publicFacilities",
            nestedField: "atms",
            label: "ATMs",
            type: "array",
          },
        ],
      },
    };

    return {
      ...schemas[propertyType],
      ...commonFields,
    };
  };

  // Try fetching from all property types since we don't know the type initially
  const fetchProperty = async () => {
    setLoading(true);
    setError("");

    try {
      let foundProperty = null;
      let propertyType = null;

      // Try each property type endpoint
      for (const [type, config] of Object.entries(propertyTypeConfig)) {
        try {
          const response = await fetch(
            `${baseUrl}${config.fetchEndpoint}?Id=${propertyId}`,
            {
              method: "GET",
              headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
              },
            }
          );

          if (response.ok) {
            const result = await response.json();
            if (result.success && result.data) {
              foundProperty = result.data;
              propertyType = type;
              break;
            }
          }
        } catch (err) {
          console.log(`Failed to fetch from ${type}:`, err);
          // Continue to next type
        }
      }

      if (foundProperty) {
        const propertyWithType = { ...foundProperty, propertyType };
        setProperty(propertyWithType);
      } else {
        setError("Property not found");
      }
    } catch (error) {
      console.error("Error fetching property:", error);
      setError("Failed to fetch property details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (propertyId) {
      fetchProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyId]);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "available":
        return "bg-green-100 text-green-800 border-green-200";
      case "booked":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "sold out":
        return "bg-red-100 text-red-800 border-red-200";
      case "under maintenance":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getValue = (obj, field, nestedField = null) => {
    if (nestedField) {
      return obj?.[field]?.[nestedField] || "";
    }
    return obj?.[field] || "";
  };

  const InfoCard = ({ title, children, icon: Icon }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center mb-4">
        {Icon && <Icon className="h-5 w-5 text-gray-600 mr-2" />}
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );

  const DetailRow = ({ fieldConfig }) => {
    const { field, nestedField, label, type, icon: Icon } = fieldConfig;
    const displayValue = getValue(property, field, nestedField);

    // Don't show empty values except for contact arrays
    if (
      !displayValue &&
      !Array.isArray(displayValue) &&
      type !== "contact_array"
    )
      return null;

    // For contact arrays, check if there are any contacts
    if (
      type === "contact_array" &&
      (!displayValue ||
        !Array.isArray(displayValue) ||
        displayValue.length === 0)
    ) {
      return null;
    }

    let formattedValue = displayValue;

    if (type === "boolean") {
      formattedValue = displayValue ? "Yes" : "No";
    } else if (type === "array" && Array.isArray(displayValue)) {
      if (field === "images" && displayValue.length > 0) {
        // Special handling for images - show actual images
        formattedValue = (
          <div className="mt-2">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {displayValue
                .filter((url) => url && typeof url === "string" && url.trim())
                .map((url, index) => (
                  <div key={index} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url.trim()}
                      alt={`Property image ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => window.open(url.trim(), "_blank")}
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <div
                      className="w-full h-24 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center text-xs text-gray-500"
                      style={{ display: "none" }}
                    >
                      Invalid URL
                    </div>
                  </div>
                ))}
            </div>
          </div>
        );
      } else {
        formattedValue =
          displayValue.length > 0 ? displayValue.join(", ") : "None";
      }
    } else if (type === "url" && displayValue) {
      formattedValue = (
        <a
          href={displayValue}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-700 underline flex items-center"
        >
          View Link
          <Globe size={14} className="ml-1" />
        </a>
      );
    } else if (type === "email" && displayValue) {
      formattedValue = (
        <a
          href={`mailto:${displayValue}`}
          className="text-blue-600 hover:text-blue-700"
        >
          {displayValue}
        </a>
      );
    } else if (type === "tel" && displayValue) {
      formattedValue = (
        <a
          href={`tel:${displayValue}`}
          className="text-blue-600 hover:text-blue-700"
        >
          {displayValue}
        </a>
      );
    } else if (
      type === "contact_array" &&
      Array.isArray(displayValue) &&
      displayValue.length > 0
    ) {
      formattedValue = (
        <div className="space-y-2">
          {displayValue.map((contact, index) => (
            <div key={index} className="bg-gray-50 p-3 rounded-lg border">
              <div className="grid grid-cols-2 gap-2 text-xs">
                {contact.name && (
                  <div>
                    <span className="font-medium">Name:</span> {contact.name}
                  </div>
                )}
                {contact.role && (
                  <div>
                    <span className="font-medium">Role:</span> {contact.role}
                  </div>
                )}
                {contact.phone && (
                  <div>
                    <span className="font-medium">Phone:</span>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-blue-600 hover:text-blue-700 ml-1"
                    >
                      {contact.phone}
                    </a>
                  </div>
                )}
                {contact.email && (
                  <div>
                    <span className="font-medium">Email:</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-blue-600 hover:text-blue-700 ml-1"
                    >
                      {contact.email}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    } else if (type === "date" && displayValue) {
      formattedValue = formatDate(displayValue);
    }

    return (
      <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
        <div className="flex items-center min-w-0 flex-1">
          {Icon && (
            <Icon className="h-4 w-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
          )}
          <span className="text-sm font-medium text-gray-600 mr-4 flex-shrink-0">
            {label}:
          </span>
          <span className="text-sm text-gray-900 break-words">
            {formattedValue || "N/A"}
          </span>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center py-16">
            <RefreshCw className="animate-spin mr-3" size={24} />
            <span className="text-gray-600">Loading property details...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error && !property) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <button
              onClick={onBack}
              type="button"
              className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Properties
            </button>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center">
            <AlertCircle className="h-6 w-6 text-red-500 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-red-800">Error</h3>
              <p className="text-red-600">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <button
              onClick={onBack}
              type="button"
              className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Properties
            </button>
          </div>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <Building size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">
              Property not found
            </h3>
            <p className="text-gray-600">
              The requested property could not be found.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const config = propertyTypeConfig[property.propertyType];
  const IconComponent = config?.icon || Building;
  const fieldSchema = getFieldSchema(property.propertyType);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button and Edit Button */}
        <div className="mb-6">
          <button
            onClick={onBack}
            type="button"
            className="flex items-center text-blue-600 hover:text-blue-700 transition-colors mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Properties
          </button>

          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${config?.color} text-white`}>
                  <IconComponent size={32} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {property.buildingName}
                  </h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config?.color} text-white`}
                    >
                      {config?.label}
                    </span>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                        property.availability_status
                      )}`}
                    >
                      {property.availability_status}
                    </span>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        property.is_active
                          ? "bg-green-100 text-green-800 border-green-200"
                          : "bg-red-100 text-red-800 border-red-200"
                      } border`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full mr-2 ${
                          property.is_active ? "bg-green-500" : "bg-red-500"
                        }`}
                      ></div>
                      {property.is_active ? "Active" : "Inactive"}
                    </span>
                    {/* Assigned Agent */}
                    <span>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Assigned Agent:{" "}
                        <span>
                          {/* Prefer backend-populated object */}
                          {property.assigned_agent?.fullName ||
                            property.assigned_agent?.name ||
                            (property.assigned_agent?.firstName ||
                            property.assigned_agent?.lastName
                              ? `${property.assigned_agent.firstName || ""} ${
                                  property.assigned_agent.lastName || ""
                                }`.trim()
                              : null) ||
                            /* fallback to older frontend-normalized field if present */
                            property.assignedAgent?.fullName ||
                            property.assignedAgent?.name ||
                            /* last fallback: show raw id string if that's all we have */
                            property.assigned_agent ||
                            property.assignedAgent ||
                            "N/A"}
                        </span>
                        <span>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Property ID:{" "}
                            <span className="font-mono text-gray-800">
                              {property.propertyId}
                            </span>
                          </label>
                        </span>
                      </label>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {onEdit && (
                  <button
                    onClick={() => onEdit(propertyId)}
                    type="button"
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Edit size={16} className="mr-2" />
                    Edit Property
                  </button>
                )}

                {/* NEW "Download PPT" BUTTON */}
                {property.propertyType === "managed" && (
                  <button
                    onClick={() =>
                      handleDownloadPpt(propertyId, property.buildingName)
                    }
                    className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Download size={16} className="mr-2" />
                    Download PPT
                  </button>
                )}

                <div className="text-sm text-gray-500 text-right">
                  {property.last_updated && (
                    <p>Last updated: {formatDate(property.last_updated)}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content - Left Side */}
          <div className="xl:col-span-2 space-y-6">
            {/* Location Information */}
            <InfoCard title="Location Details" icon={MapPin}>
              <div className="space-y-3">
                {(fieldSchema.location || []).map((fieldConfig, index) => (
                  <DetailRow key={index} fieldConfig={fieldConfig} />
                ))}
              </div>
            </InfoCard>

            {/* General Information */}
            <InfoCard title="General Information" icon={Info}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div className="space-y-3">
                  {(fieldSchema.generalInfo || [])
                    .slice(
                      0,
                      Math.ceil((fieldSchema.generalInfo || []).length / 2)
                    )
                    .map((fieldConfig, index) => (
                      <DetailRow key={index} fieldConfig={fieldConfig} />
                    ))}
                </div>
                <div className="space-y-3">
                  {(fieldSchema.generalInfo || [])
                    .slice(
                      Math.ceil((fieldSchema.generalInfo || []).length / 2)
                    )
                    .map((fieldConfig, index) => (
                      <DetailRow key={index} fieldConfig={fieldConfig} />
                    ))}
                </div>
              </div>
            </InfoCard>

            {/* Amenities */}
            <InfoCard title="Amenities" icon={Settings}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div className="space-y-3">
                  {(fieldSchema.amenities || [])
                    .slice(
                      0,
                      Math.ceil((fieldSchema.amenities || []).length / 2)
                    )
                    .map((fieldConfig, index) => (
                      <DetailRow key={index} fieldConfig={fieldConfig} />
                    ))}
                </div>
                <div className="space-y-3">
                  {(fieldSchema.amenities || [])
                    .slice(Math.ceil((fieldSchema.amenities || []).length / 2))
                    .map((fieldConfig, index) => (
                      <DetailRow key={index} fieldConfig={fieldConfig} />
                    ))}
                </div>
              </div>
            </InfoCard>

            {/* Transit Information */}
            <InfoCard title="Transit & Connectivity" icon={MapPin}>
              <div className="space-y-3">
                {(fieldSchema.transit || []).map((fieldConfig, index) => (
                  <DetailRow key={index} fieldConfig={fieldConfig} />
                ))}
              </div>
            </InfoCard>

            {/* Public Facilities */}
            <InfoCard title="Public Facilities" icon={Building}>
              <div className="space-y-3">
                {(fieldSchema.publicFacilities || []).map(
                  (fieldConfig, index) => (
                    <DetailRow key={index} fieldConfig={fieldConfig} />
                  )
                )}
              </div>
            </InfoCard>

            {/* Additional Contacts */}
            <InfoCard title="Additional Contacts" icon={Phone}>
              <div className="space-y-3">
                {(fieldSchema.contact || []).map((fieldConfig, index) => (
                  <DetailRow key={index} fieldConfig={fieldConfig} />
                ))}
              </div>
            </InfoCard>

            {/* Other Information */}
            <InfoCard title="Other Information">
              <div className="space-y-3">
                {(fieldSchema.other || []).map((fieldConfig, index) => (
                  <DetailRow key={index} fieldConfig={fieldConfig} />
                ))}
              </div>
            </InfoCard>
          </div>

          {/* Sidebar - Right Side */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <InfoCard title="Quick Stats">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium text-blue-900">
                    Total Seats
                  </span>
                  <span className="text-lg font-bold text-blue-600">
                    {property.generalInfo?.seaterOffered || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium text-green-900">
                    Rent/Seat
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    {property.generalInfo?.rentPerSeat || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm font-medium text-purple-900">
                    Furnishing
                  </span>
                  <span className="text-sm font-semibold text-purple-600">
                    {property.generalInfo?.furnishingLevel || "N/A"}
                  </span>
                </div>
              </div>
            </InfoCard>

            {/* Availability */}
            <InfoCard title="Availability" icon={Calendar}>
              <div className="space-y-3">
                {(fieldSchema.availability || []).map((fieldConfig, index) => (
                  <DetailRow key={index} fieldConfig={fieldConfig} />
                ))}
              </div>
            </InfoCard>

            {/* System Information */}
            <InfoCard title="System Information">
              <div className="space-y-3 text-sm">
                <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center min-w-0 flex-1">
                    <span className="text-sm font-medium text-gray-600 mr-4 flex-shrink-0">
                      Property ID:
                    </span>
                    <span className="text-sm text-gray-900 break-words">
                      {property.propertyId || "N/A"}
                    </span>
                  </div>
                </div>
                <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center min-w-0 flex-1">
                    <span className="text-sm font-medium text-gray-600 mr-4 flex-shrink-0">
                      Property Type:
                    </span>
                    <span className="text-sm text-gray-900 break-words">
                      {config?.label}
                    </span>
                  </div>
                </div>
                {property.created_at && (
                  <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center min-w-0 flex-1">
                      <span className="text-sm font-medium text-gray-600 mr-4 flex-shrink-0">
                        Created:
                      </span>
                      <span className="text-sm text-gray-900 break-words">
                        {formatDate(property.created_at)}
                      </span>
                    </div>
                  </div>
                )}
                {property.last_updated && (
                  <div className="flex items-start py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center min-w-0 flex-1">
                      <span className="text-sm font-medium text-gray-600 mr-4 flex-shrink-0">
                        Last Updated:
                      </span>
                      <span className="text-sm text-gray-900 break-words">
                        {formatDate(property.last_updated)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </InfoCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
