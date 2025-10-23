"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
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
  CheckCircle,
  Save,
  X,
  Phone,
  Globe,
  DollarSign,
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
  Plus,
  Trash2,
  ExternalLink,
  Eye,
} from "lucide-react";

const EditProperty = ({ propertyId, onBack, onSaveSuccess }) => {
  // State
  const [property, setProperty] = useState(null);
  const [editedProperty, setEditedProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [agents, setAgents] = useState([]); // <-- NEW: agents list

  // Use backend API URL from environment variable, remove trailing slash
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  // Static config
  const propertyTypeConfig = useMemo(() => ({
    "co-working": {
      label: "Co-Working Space",
      icon: Coffee,
      color: "bg-blue-500",
      fetchEndpoint: "/api/getCoWorkingSpaceDataWithId",
      updateEndpoint: "/api/putCoWorkingSpaceDataWithId",
    },
    office: {
      label: "Office Space",
      icon: Briefcase,
      color: "bg-green-500",
      fetchEndpoint: "/api/getOfficeSpaceDataWithId",
      updateEndpoint: "/api/putOfficeSpaceDataWithId",
    },
    managed: {
      label: "Managed Office",
      icon: Home,
      color: "bg-purple-500",
      fetchEndpoint: "/api/getManagedOfficeDataWithId",
      updateEndpoint: "/api/putManagedOfficeDataWithId",
    },
  }), []);

  // Image URL validation
  const validateImageUrl = (url) => {
    if (!url || url.trim() === "") return { isValid: false, error: "" };
    const urlPattern = /^(https?:\/\/[^\s]+)$/;
    if (!urlPattern.test(url)) {
      return { isValid: false, error: "Must be a valid HTTP/HTTPS URL" };
    }
    return { isValid: true, error: "" };
  };

  // ImageUrlManager component (unchanged)
  const ImageUrlManager = ({ images, onChange }) => {
    const [imageErrors, setImageErrors] = useState({});
    const [previews, setPreviews] = useState({});

    const handleImageChange = (index, value) => {
      const newImages = [...images];
      newImages[index] = value;

      // Validate the URL
      const validation = validateImageUrl(value);
      setImageErrors((prev) => ({
        ...prev,
        [index]: validation.error,
      }));

      // Update images array
      onChange(
        newImages.filter(
          (img) => img !== "" || newImages.indexOf(img) < newImages.length - 1
        )
      );
    };

    const addImageField = () => {
      if (images.length < 6) {
        onChange([...images, ""]);
      }
    };

    const removeImage = (index) => {
      const newImages = images.filter((_, i) => i !== index);
      onChange(newImages);

      // Clean up errors and previews
      setImageErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[index];
        return newErrors;
      });
      setPreviews((prev) => {
        const newPreviews = { ...prev };
        delete newPreviews[index];
        return newPreviews;
      });
    };

    const previewImage = (url, index) => {
      if (validateImageUrl(url).isValid) {
        setPreviews((prev) => ({ ...prev, [index]: url }));
      }
    };

    const hidePreview = (index) => {
      setPreviews((prev) => {
        const newPreviews = { ...prev };
        delete newPreviews[index];
        return newPreviews;
      });
    };

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Property Images</label>
          <div className="text-xs text-gray-500">
            {images.filter(Boolean).length}/6 images
          </div>
        </div>

        {images.map((url, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="flex-1">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  placeholder="Enter image URL (https://...)"
                  className={`w-full border rounded px-3 py-2 ${
                    imageErrors[index] ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {imageErrors[index] && (
                  <p className="text-xs text-red-500 mt-1">
                    {imageErrors[index]}
                  </p>
                )}
              </div>

              {url && validateImageUrl(url).isValid && (
                <button
                  type="button"
                  onClick={() =>
                    previews[index]
                      ? hidePreview(index)
                      : previewImage(url, index)
                  }
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  title={previews[index] ? "Hide preview" : "Show preview"}
                >
                  <Eye className="w-4 h-4" />
                </button>
              )}

              {url && validateImageUrl(url).isValid && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-600 hover:bg-gray-50 rounded"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              <button
                type="button"
                onClick={() => removeImage(index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded"
                title="Remove image"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {previews[index] && (
              <div className="mt-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previews[index]}
                  alt={`Preview ${index + 1}`}
                  className="w-32 h-24 object-cover rounded border"
                  onError={(e) => {
                    e.target.style.display = "none";
                    setImageErrors((prev) => ({
                      ...prev,
                      [index]: "Failed to load image. Please check the URL.",
                    }));
                  }}
                  onLoad={() => {
                    if (
                      imageErrors[index] ===
                      "Failed to load image. Please check the URL."
                    ) {
                      setImageErrors((prev) => {
                        const newErrors = { ...prev };
                        delete newErrors[index];
                        return newErrors;
                      });
                    }
                  }}
                />
              </div>
            )}
          </div>
        ))}

        {images.length < 6 && (
          <button
            type="button"
            onClick={addImageField}
            className="flex items-center space-x-2 px-3 py-2 border-2 border-dashed border-gray-300 rounded hover:border-gray-400 hover:bg-gray-50 w-full justify-center"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Add Image URL</span>
          </button>
        )}

        {images.length >= 6 && (
          <p className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
            Maximum 6 images allowed. Remove an image to add a new one.
          </p>
        )}
      </div>
    );
  };

  // Schema builder (unchanged)
  const getFieldSchema = useMemo(
    () => (propertyType) => {
      const common = {
        availability: [
          {
            field: "availability_status",
            label: "Availability Status",
            type: "select",
            options: ["Available", "Booked", "Sold Out", "Under Maintenance"],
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
          {
            field: "location",
            nestedField: "city",
            label: "City",
            type: "text",
          },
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
          {
            field: "internal_notes",
            label: "Internal Notes",
            type: "textarea",
          },
          {
            field: "images",
            label: "Property Images",
            type: "image_array",
            icon: Camera,
          },
        ],
      };

      const co = {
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
            icon: DollarSign,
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
            type: "select",
            options: [
              "Fully",
              "Semi",
              "Bare Shell",
              "Warm Shell",
              "Unfurnished",
            ],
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
      };

      const off = {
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
            icon: DollarSign,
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
            type: "select",
            options: [
              "Fully",
              "Semi",
              "Bare Shell",
              "Warm Shell",
              "Unfurnished",
            ],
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
      };

      const man = {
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
            icon: DollarSign,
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
            type: "select",
            options: [
              "Fully",
              "Semi",
              "Bare Shell",
              "Warm Shell",
              "Unfurnished",
            ],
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
          {
            field: "location",
            nestedField: "address",
            label: "Full Address",
            type: "text",
            icon: MapPin,
          },
          {
            field: "location",
            nestedField: "city",
            label: "City",
            type: "text",
          },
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
      };

      const schemas = { "co-working": co, office: off, managed: man };
      return { ...(schemas[propertyType] || {}), ...common };
    },
    []
  );

  // Messaging
  const showMessage = useCallback((type, msg) => {
    if (type === "error") {
      setError(msg);
      setSuccess("");
    } else {
      setSuccess(msg);
      setError("");
    }
    setTimeout(() => {
      setError("");
      setSuccess("");
    }, 4000);
  }, []);

  // Normalize nested
  const initializeNestedObjects = useCallback((data) => {
    const d = data ? { ...data } : {};
    for (const key of [
      "generalInfo",
      "amenities",
      "location",
      "transit",
      "publicFacilities",
    ]) {
      if (!d[key] || typeof d[key] !== "object") d[key] = {};
    }
    if (!Array.isArray(d.additionalContacts)) d.additionalContacts = [];
    if (!Array.isArray(d.images)) d.images = [];
    return d;
  }, []);

  // Validate images before save
  const validateImages = useCallback((images) => {
    if (!Array.isArray(images))
      return { isValid: false, error: "Images must be an array" };
    if (images.length > 6)
      return { isValid: false, error: "Maximum 6 images allowed" };

    const validImages = images.filter(Boolean); // Remove empty strings
    for (let i = 0; i <validImages.length; i++) {
      const validation = validateImageUrl(validImages[i]);
      if (!validation.isValid) {
        return {
          isValid: false,
          error: `Image ${i + 1}: ${validation.error || "Invalid URL"}`,
        };
      }
    }

    return { isValid: true, error: "" };
  }, []);

// ...

  // Fetch property
  const fetchProperty = useCallback(async () => {
    if (!propertyId) return;
    setLoading(true);
    setError("");
    try {
      let found = null,
        type = null;
      for (const [t, cfg] of Object.entries(propertyTypeConfig)) {
        try {
          const res = await fetch(
            `${baseUrl}${cfg.fetchEndpoint}?Id=${propertyId}`,
            {
              headers: { "x-api-key": apiKey || "" },
            }
          );
          if (res.ok) {
            const json = await res.json();
            if (json.success && json.data) {
              found = json.data;
              type = t;
              break;
            }
          }
        } catch {
          // continue
        }
      }
      if (!found) {
        setError("Property not found");
        return;
      }
      const prepared = initializeNestedObjects({
        ...found,
        propertyType: type,
      });

      // Convert numerics to strings while editing (except managed rentPerSeat already string)
      const toEdit = { ...prepared };
      const str = (v) => (v === null || v === undefined ? "" : String(v));
      if (type !== "managed" && toEdit.generalInfo) {
        for (const k of [
          "seaterOffered",
          "floors",
          "rentPerSeat",
          "dayPassPrice",
          "meetingRoomHourlyRate",
        ]) {
          if (k in toEdit.generalInfo)
            toEdit.generalInfo[k] = str(toEdit.generalInfo[k]);
        }
      }
      if (
        type === "managed" &&
        toEdit.location &&
        "areaSqft" in toEdit.location
      ) {
        toEdit.location.areaSqft = str(toEdit.location.areaSqft);
      }
      // After initializeNestedObjects(...) and before setEditedProperty(toEdit)
      const toArray = (v) =>
        Array.isArray(v)
          ? v
          : typeof v === "string"
          ? v
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];

      toEdit.transit = toEdit.transit || {};
      toEdit.transit.metroStations = toArray(toEdit.transit.metroStations);
      toEdit.transit.busStations = toArray(toEdit.transit.busStations);
      toEdit.transit.trainStations = toArray(toEdit.transit.trainStations);
      toEdit.transit.airports = toArray(toEdit.transit.airports);

      toEdit.publicFacilities = toEdit.publicFacilities || {};
      if ((toEdit.propertyType || property?.propertyType) === "managed") {
        toEdit.publicFacilities.hospitals = toArray(
          toEdit.publicFacilities.hospitals
        );
      } else {
        toEdit.publicFacilities.hospital = toArray(
          toEdit.publicFacilities.hospital
        );
      }
      toEdit.publicFacilities.restaurants = toArray(
        toEdit.publicFacilities.restaurants
      );
      toEdit.publicFacilities.atms = toArray(toEdit.publicFacilities.atms);

      // Ensure assigned_agent exists as string (could already be id)
      if (toEdit.assigned_agent && typeof toEdit.assigned_agent === "object") {
        // if backend returns a user object, set to its id or userId if present
        toEdit.assigned_agent =
          toEdit.assigned_agent.userId ||
          toEdit.assigned_agent._id ||
          String(toEdit.assigned_agent);
      }

      setProperty(prepared);
      setEditedProperty(toEdit);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyId, baseUrl, apiKey, initializeNestedObjects, propertyTypeConfig]);

  useEffect(() => {
    fetchProperty();
  }, [fetchProperty]);

// ...
  // NEW: fetch agents (same approach as AddProperty)
  useEffect(() => {
    const fetchAgents = async () => {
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
          return;
        }
      } catch (err) {
        // ignore and fall through to fallback list
      }
      // fallback demo agents
      setAgents([
        { userId: "1", fullName: "John Doe" },
        { userId: "2", fullName: "Jane Smith" },
        { userId: "3", fullName: "Mike Johnson" },
      ]);
    };
    fetchAgents();
  }, [apiKey, baseUrl]);

  // Field setters
  const setField = useCallback((parent, key, value) => {
    setEditedProperty((prev) => {
      if (!prev) return prev;
      if (parent)
        return { ...prev, [parent]: { ...(prev[parent] || {}), [key]: value } };
      return { ...prev, [key]: value };
    });
  }, []);

  const handleFieldChange = useCallback(
    (field, value, nestedField = null) => {
      setField(nestedField ? field : null, nestedField || field, value);
    },
    [setField]
  );

  const handleContactArrayChange = useCallback((index, contactField, value) => {
    setEditedProperty((prev) => {
      if (!prev) return prev;
      const list = Array.isArray(prev.additionalContacts)
        ? [...prev.additionalContacts]
        : [];
      const item = { ...(list[index] || {}) };
      item[contactField] = value;
      list[index] = item;
      return { ...prev, additionalContacts: list };
    });
  }, []);

  const addContact = useCallback(() => {
    setEditedProperty((prev) => ({
      ...prev,
      additionalContacts: [
        ...(prev?.additionalContacts || []),
        { name: "", phone: "", email: "", role: "" },
      ],
    }));
  }, []);

  const removeContact = useCallback((index) => {
    setEditedProperty((prev) => ({
      ...prev,
      additionalContacts: (prev?.additionalContacts || []).filter(
        (_, i) => i !== index
      ),
    }));
  }, []);

  // Save handler (unchanged except preserving assigned_agent)
  const handleSave = useCallback(async () => {
    if (!property || !editedProperty) return;

    // Validate images before saving
    const imageValidation = validateImages(editedProperty.images || []);
    if (!imageValidation.isValid) {
      setError(imageValidation.error);
      return;
    }

    setSaving(true);
    setError("");

    try {
      const cfg = propertyTypeConfig[property.propertyType];
      const payload = JSON.parse(JSON.stringify(editedProperty));

      // Normalize arrays - filter out empty strings and keep only valid URLs
      if (Array.isArray(payload.images)) {
        payload.images = payload.images.filter((img) => {
          return img && img.trim() !== "" && validateImageUrl(img).isValid;
        });
      }

      // Convert numeric strings to numbers for non-managed types
      if (payload.generalInfo && property.propertyType !== "managed") {
        for (const k of [
          "seaterOffered",
          "floors",
          "rentPerSeat",
          "dayPassPrice",
          "meetingRoomHourlyRate",
        ]) {
          if (k in payload.generalInfo) {
            const v = payload.generalInfo[k];
            payload.generalInfo[k] = v === "" ? undefined : Number(v);
          }
        }
      }
      if (
        property.propertyType === "managed" &&
        payload.location &&
        "areaSqft" in payload.location
      ) {
        const v = payload.location.areaSqft;
        payload.location.areaSqft = v === "" ? undefined : Number(v);
      }

      // assigned_agent: keep as-is (we expect a userId / id string)
      // If it's empty string, backend can handle validation; otherwise we send it through.

      delete payload.propertyType;

      const res = await fetch(
        `${baseUrl}${cfg.updateEndpoint}?Id=${propertyId}`,
        {
          method: "PUT",
          headers: {
            "x-api-key": apiKey || "",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.success)
        throw new Error(json.message || "Failed to update property");
      setProperty(editedProperty);
      setSuccess("Property updated successfully!");
      onSaveSuccess && onSaveSuccess(editedProperty);
    } catch (e) {
      setError(e.message || "Update failed");
    } finally {
      setSaving(false);
    }
  }, [
    property,
    editedProperty,
    propertyId,
    baseUrl,
    apiKey,
    onSaveSuccess,
    propertyTypeConfig,
    validateImages,
  ]);

  const handleCancel = useCallback(() => {
    if (property) setEditedProperty(property);
    setError("");
    setSuccess("");
    onBack && onBack();
  }, [property, onBack]);

  // compute schema
  const propertyType =
    editedProperty?.propertyType || property?.propertyType || "co-working";
  const schema = useMemo(
    () => getFieldSchema(propertyType),
    [propertyType, getFieldSchema]
  );
  const typeInfo = propertyTypeConfig[propertyType] || {};

  const renderField = (def) => {
    const { field, nestedField, label, type, options, icon: Icon } = def;
    const id = `${field}-${nestedField || "root"}`;
    let value = nestedField
      ? editedProperty?.[field]?.[nestedField]
      : editedProperty?.[field];
    value = value ?? "";
  
    if (type === "array") {
      const items = Array.isArray(value) ? value : [];
  
      const handleAddItem = () => {
        handleFieldChange(field, [...items, ""], nestedField);
      };
  
      const handleRemoveItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        handleFieldChange(field, newItems, nestedField);
      };
  
      const handleItemChange = (index, newValue) => {
        const newItems = [...items];
        newItems[index] = newValue;
        handleFieldChange(field, newItems, nestedField);
      };
  
      return (
        <div key={id} className="space-y-2 col-span-full md:col-span-1">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              {label}
            </label>
            <button
              type="button"
              onClick={handleAddItem}
              className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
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
                onChange={(e) => handleItemChange(index, e.target.value)}
                className="flex-1 p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                placeholder={`Enter ${label.toLowerCase()}`}
              />
              <button
                type="button"
                onClick={() => handleRemoveItem(index)}
                className="ml-2 text-red-600 hover:text-red-800"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-xs text-gray-500">No items added yet.</div>
          )}
        </div>
      );
    }
  
    if (type === "boolean") {
      return (
        <div key={id} className="flex items-center space-x-2">
          <input
            id={id}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) =>
              handleFieldChange(field, e.target.checked, nestedField)
            }
          />
          <label htmlFor={id} className="text-sm">
            {label}
          </label>
        </div>
      );
    }
  
    if (type === "select") {
      return (
        <div key={id} className="space-y-1">
          <label htmlFor={id} className="text-sm">
            {label}
          </label>
          <select
            id={id}
            value={value || ""}
            onChange={(e) =>
              handleFieldChange(field, e.target.value, nestedField)
            }
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select {label}</option>
            {options?.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      );
    }
  
    if (type === "date") {
      const v = value ? new Date(value).toISOString().split("T")[0] : "";
      return (
        <div key={id} className="space-y-1">
          <label htmlFor={id} className="text-sm">
            {label}
          </label>
          <input
            id={id}
            type="date"
            value={v}
            onChange={(e) => {
              let dateValue = e.target.value;
              if (dateValue) {
                const [year, month, day] = dateValue.split("-");
                if (year && year.length > 4) {
                  dateValue = `${year.slice(0, 4)}-${month}-${day}`;
                }
              }
              handleFieldChange(
                field,
                dateValue ? new Date(dateValue).toISOString() : "",
                nestedField
              );
            }}
            className="w-full border rounded px-3 py-2"
          />
        </div>
      );
    }
  
    if (type === "image_array") {
      return (
        <div key={id} className="col-span-full">
          <ImageUrlManager
            images={Array.isArray(value) ? value : []}
            onChange={(newImages) =>
              handleFieldChange(field, newImages, nestedField)
            }
          />
        </div>
      );
    }
  
    if (type === "contact_array") {
      return (
        <div key={id} className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm">{label}</label>
            <button
              type="button"
              onClick={addContact}
              className="px-2 py-1 text-xs bg-blue-600 text-white rounded"
            >
              Add
            </button>
          </div>
          {(editedProperty?.additionalContacts || []).map((c, i) => (
            <div
              key={i}
              className="grid grid-cols-1 md:grid-cols-2 gap-2 p-3 bg-gray-50 border rounded"
            >
              <input
                className="border rounded px-3 py-2"
                placeholder="Name"
                value={c.name || ""}
                onChange={(e) =>
                  handleContactArrayChange(i, "name", e.target.value)
                }
              />
              <input
                className="border rounded px-3 py-2"
                placeholder="Phone"
                value={c.phone || ""}
                onChange={(e) =>
                  handleContactArrayChange(i, "phone", e.target.value)
                }
              />
              <input
                className="border rounded px-3 py-2"
                placeholder="Email"
                value={c.email || ""}
                onChange={(e) =>
                  handleContactArrayChange(i, "email", e.target.value)
                }
              />
              <div className="flex items-center">
                <input
                  className="border rounded px-3 py-2 flex-1"
                  placeholder="Role"
                  value={c.role || ""}
                  onChange={(e) =>
                    handleContactArrayChange(i, "role", e.target.value)
                  }
                />
                <button
                  type="button"
                  onClick={() => removeContact(i)}
                  className="ml-2 text-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      );
    }
  
    if (type === "textarea") {
      return (
        <div key={id} className="space-y-1">
          <label htmlFor={id} className="text-sm">
            {label}
          </label>
          <textarea
            id={id}
            rows={3}
            value={value ?? ""}
            onChange={(e) =>
              handleFieldChange(field, e.target.value, nestedField)
            }
            className="w-full border rounded px-3 py-2"
          />
        </div>
      );
    }
  
    // Default text
    return (
      <div key={id} className="space-y-1">
        <label htmlFor={id} className="text-sm">
          {label}
        </label>
        <input
          id={id}
          type="text"
          value={value ?? ""}
          onChange={(e) =>
            handleFieldChange(field, e.target.value, nestedField)
          }
          className="w-full border rounded px-3 py-2"
        />
      </div>
    );
  };
  

  // conditional renders
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <RefreshCw className="w-5 h-5 animate-spin mr-2" />
        <span>Loading property…</span>
      </div>
    );
  }
  if (!editedProperty) {
    return (
      <div className="p-6">
        <AlertCircle className="w-5 h-5 inline text-red-500 mr-2" />
        <span>{error || "Property not found"}</span>
      </div>
    );
  }

  const TypeIcon = typeInfo.icon || Building;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded shadow p-4 mb-4">
        <div className="flex items-center justify-between">
          <button
            onClick={handleCancel}
            className="text-gray-600 hover:text-gray-800 flex items-center"
            type="button"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
              type="button"
            >
              {saving ? (
                <RefreshCw className="w-4 h-4 animate-spin inline mr-2" />
              ) : (
                <Save className="w-4 h-4 inline mr-2" />
              )}
              {saving ? "Saving…" : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded"
              type="button"
            >
              <X className="w-4 h-4 inline mr-2" /> Cancel
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center">
          <div
            className={`p-2 rounded ${typeInfo.color || "bg-gray-500"} mr-3`}
          >
            <TypeIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">
              Edit {editedProperty.buildingName}
            </h2>
            <p className="text-gray-600">{typeInfo.label}</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded p-3 mb-4">
          <AlertCircle className="w-4 h-4 inline mr-2" />
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 rounded p-3 mb-4">
          <CheckCircle className="w-4 h-4 inline mr-2" />
          {success}
        </div>
      )}

      <InfoCard title="Basic Information" icon={Info}>
        <div className="space-y-1">
          <label className="text-sm">Building Name *</label>
          <input
            type="text"
            value={editedProperty.buildingName || ""}
            onChange={(e) => setField(null, "buildingName", e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* NEW: Assigned Agent select (matches AddProperty behavior) */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Assigned Agent
          </label>
          <select
            value={editedProperty.assigned_agent || ""}
            onChange={(e) => setField(null, "assigned_agent", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Agent</option>
            {agents.map((agent) => (
              <option
                key={agent.userId || agent._id}
                value={agent.userId || agent._id}
              >
                {agent.fullName}
              </option>
            ))}
          </select>
        </div>
      </InfoCard>

      {Object.entries(schema).map(([section, fields]) => {
        const sectionIcon =
          {
            generalInfo: Info,
            amenities: Settings,
            location: MapPin,
            transit: Building,
            contact: Phone,
            availability: Calendar,
            publicFacilities: Building,
            other: Tag,
          }[section] || Info;
        const title = section
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (s) => s.toUpperCase());
        return (
          <InfoCard key={section} title={title} icon={sectionIcon}>
            {fields.map((f) => renderField(f))}
          </InfoCard>
        );
      })}
    </div>
  );
};

const InfoCard = ({ title, children, icon: Icon }) => (
  <div className="bg-white rounded shadow p-4 mb-4">
    <div className="flex items-center mb-3">
      {Icon ? <Icon className="w-4 h-4 mr-2" /> : null}
      <h3 className="font-semibold">{title}</h3>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {children}
    </div>
  </div>
);

export default EditProperty;  