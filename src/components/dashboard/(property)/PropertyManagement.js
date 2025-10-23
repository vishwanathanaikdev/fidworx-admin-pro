//src\components\dashboard\(property)\PropertyManagement.js
"use client";
import React, { useState, useCallback } from "react";
import ManageProperty from "./ManageProperty";
import PropertyDetails from "./PropertyDetails";
import EditProperty from "./EditProperty";

const PropertyManagement = () => {
  const [currentView, setCurrentView] = useState("list"); // list | details | edit
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);

  // State lifted from ManageProperty
  const [filters, setFilters] = useState({
    availability_status: "",
    city: "",
    zone: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPropertyType, setSelectedPropertyType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const handleNavigateToProperty = useCallback((propertyId, editMode = false) => {
    setSelectedPropertyId(propertyId);
    setCurrentView(editMode ? "edit" : "details");
  }, []);

  const handleEditProperty = useCallback((propertyId) => {
    setSelectedPropertyId(propertyId);
    setCurrentView("edit");
  }, []);

  const handleBackToList = useCallback(() => {
    setCurrentView("list");
    setSelectedPropertyId(null);
  }, []);

  const handleBackToDetails = useCallback(() => {
    setCurrentView("details");
  }, []);

  const handleSaveSuccess = useCallback(() => {
    setCurrentView("details");
  }, []);

  return (
    <div className="w-full">
      {currentView === "list" && (
        <ManageProperty
          onNavigateToProperty={handleNavigateToProperty}
          filters={filters}
          setFilters={setFilters}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedPropertyType={selectedPropertyType}
          setSelectedPropertyType={setSelectedPropertyType}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentView === "details" && selectedPropertyId && (
        <PropertyDetails
          propertyId={selectedPropertyId}
          onBack={handleBackToList}
          onEdit={() => handleEditProperty(selectedPropertyId)}
        />
      )}
      {currentView === "edit" && selectedPropertyId && (
        <EditProperty
          propertyId={selectedPropertyId}
          onBack={handleBackToDetails}
          onSaveSuccess={handleSaveSuccess}
        />
      )}
    </div>
  );
};

export default PropertyManagement;