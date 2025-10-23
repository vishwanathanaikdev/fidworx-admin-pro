// src/components/dashboard/(property)/ManageProperty.js
"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
import {
  Building,
  Search,
  Filter,
  Edit,
  Trash2,
  EyeOff,
  EyeIcon,
  MapPin,
  Users,
  Home,
  Briefcase,
  Coffee,
  RefreshCw,
  Download,
} from "lucide-react";

const ManageProperty = ({
  onNavigateToProperty,
  filters,
  setFilters,
  searchTerm,
  setSearchTerm,
  selectedPropertyType,
  setSelectedPropertyType,
  currentPage,
  setCurrentPage,
}) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  const [allEndpointAvailable, setAllEndpointAvailable] = useState(null);
  const allProbeDoneRef = useRef(false);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const maxClientFetch = 250;

  const propertyTypeConfig = useMemo(
    () => ({
      "co-working": {
        label: "Co-Working Spaces",
        icon: Coffee,
        color: "bg-blue-500",
        searchEndpoint: "/api/searchCoWorkingSpaceData",
        deleteEndpoint: "/api/deleteCoWorkingSpaceDataWithId",
        updateEndpoint: "/api/putCoWorkingSpaceDataWithId",
      },
      office: {
        label: "Office Spaces",
        icon: Briefcase,
        color: "bg-green-500",
        searchEndpoint: "/api/searchOfficeSpaceData",
        deleteEndpoint: "/api/deleteOfficeSpaceDataWithId",
        updateEndpoint: "/api/putOfficeSpaceDataWithId",
      },
      managed: {
        label: "Managed Offices",
        icon: Home,
        color: "bg-purple-500",
        searchEndpoint: "/api/searchManageOfficeData",
        deleteEndpoint: "/api/deleteManagedOfficeDataWithId",
        updateEndpoint: "/api/putManagedOfficeDataWithId",
      },
    }),
    []
  );

  const cacheRef = useRef(new Map());
  const CACHE_TTL = 30 * 1000;
  const controllerRef = useRef(null);

  const clearController = () => {
    if (controllerRef.current) {
      try {
        controllerRef.current.abort();
      } catch {}
      controllerRef.current = null;
    }
  };

  const buildCacheKey = (opts) =>
    JSON.stringify({
      page: opts.page,
      size: opts.size,
      type: opts.type,
      search: opts.search,
      filters: opts.filters,
    });

  const showMessage = (type, msg) => {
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
    }, 3000);
  };

  const handleResetFilters = () => {
    setFilters({ availability_status: "", city: "", zone: "" });
    setSearchTerm("");
    setSelectedPropertyType("all");
    setCurrentPage(1);
  };

  const buildUrl = useCallback(
    (type, page = 1, size = 10) => {
      const cfg = propertyTypeConfig[type];
      const params = new URLSearchParams();
      params.append("page", String(page));
      params.append("size", String(size));
      if (searchTerm.trim()) params.append("search", searchTerm.trim());
      if (filters.city.trim()) {
        if (type === "managed") params.append("location", filters.city.trim());
        else params.append("city", filters.city.trim());
      }
      if (filters.zone.trim()) params.append("zone", filters.zone.trim());
      if (filters.availability_status)
        params.append("availability_status", filters.availability_status);
      return `${baseUrl}${cfg.searchEndpoint}?${params.toString()}`;
    },
    [baseUrl, filters, searchTerm, propertyTypeConfig]
  );

  const fetchType = useCallback(
    async (
      type,
      page = 1,
      size = 10,
      { useCache = true, shareController = true } = {}
    ) => {
      const key = buildCacheKey({
        page,
        size,
        type,
        search: searchTerm,
        filters,
      });
      const now = Date.now();
      if (useCache) {
        const cached = cacheRef.current.get(key);
        if (cached && now - cached.ts < CACHE_TTL) {
          return { data: cached.data.slice(), total: cached.total };
        }
      }

      let ctrl = null;
      if (shareController) {
        clearController();
        ctrl = new AbortController();
        controllerRef.current = ctrl;
      }

      try {
        const url = buildUrl(type, page, size);
        const res = await fetch(url, {
          headers: { "x-api-key": apiKey },
          signal: ctrl?.signal,
        });
        if (!res.ok)
          throw new Error(`Failed to fetch ${propertyTypeConfig[type].label}`);
        const json = await res.json();
        if (!json.success) throw new Error(json.message || "Fetch failed");
        const data = (json.data || []).map((d) => ({
          ...d,
          propertyType: type,
        }));
        const total = json.total || json.count || 0;
        cacheRef.current.set(key, { ts: now, data, total });
        return { data, total };
      } catch (err) {
        if (err.name === "AbortError")
          return { data: [], total: 0, aborted: true };
        console.error(`Error fetching type ${type}`, err);
        return { data: [], total: 0 };
      } finally {
        if (shareController && controllerRef.current === ctrl)
          controllerRef.current = null;
      }
    },
    [apiKey, buildUrl, filters, searchTerm, CACHE_TTL, propertyTypeConfig]
  );

  useEffect(() => {
    if (allProbeDoneRef.current) return;
    allProbeDoneRef.current = true;

    const probe = async () => {
      try {
        const ctrl = new AbortController();
        controllerRef.current = ctrl;
        const probeUrl = `${baseUrl}/api/searchAllProperties?page=1&size=1`;
        const res = await fetch(probeUrl, {
          headers: { "x-api-key": apiKey },
          signal: ctrl.signal,
        });
        if (!res.ok) {
          setAllEndpointAvailable(false);
          return;
        }
        const json = await res.json();
        setAllEndpointAvailable(Boolean(json?.success));
      } catch (e) {
        if (e.name !== "AbortError") setAllEndpointAvailable(false);
      } finally {
        controllerRef.current = null;
      }
    };

    probe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchData = useCallback(
    async (page = 1, size = pageSize, { bypassCache = false } = {}) => {
      setLoading(true);
      setError("");

      try {
        if (selectedPropertyType === "all" && allEndpointAvailable) {
          const key = buildCacheKey({
            page,
            size,
            type: "all",
            search: searchTerm,
            filters,
          });
          const now = Date.now();
          if (!bypassCache) {
            const cached = cacheRef.current.get(key);
            if (cached && now - cached.ts < CACHE_TTL) {
              setProperties(cached.data.slice());
              setTotalItems(cached.total);
              setLoading(false);
              return;
            }
          }

          clearController();
          const ctrl = new AbortController();
          controllerRef.current = ctrl;
          try {
            const params = new URLSearchParams();
            params.append("page", String(page));
            params.append("size", String(size));
            if (searchTerm.trim()) params.append("search", searchTerm.trim());
            if (filters.city.trim()) params.append("city", filters.city.trim());
            if (filters.zone.trim()) params.append("zone", filters.zone.trim());
            if (filters.availability_status)
              params.append("availability_status", filters.availability_status);

            const url = `${baseUrl}/api/searchAllProperties?${params.toString()}`;
            const res = await fetch(url, {
              headers: { "x-api-key": apiKey },
              signal: ctrl.signal,
            });
            if (!res.ok) throw new Error("Failed to fetch combined properties");
            const json = await res.json();
            if (!json.success) throw new Error(json.message || "Fetch failed");

            const data = (json.data || []).map((d) => ({ ...d }));
            const total = json.total || json.count || 0;

            setProperties(data);
            setTotalItems(total);
            cacheRef.current.set(key, { ts: Date.now(), data, total });

            setLoading(false);
            return;
          } catch (err) {
            if (err.name === "AbortError") {
              setLoading(false);
              return;
            }
            throw err;
          } finally {
            if (controllerRef.current === ctrl) controllerRef.current = null;
          }
        }

        if (selectedPropertyType === "all") {
          const fetchSizePerType = Math.min(
            Math.max(size * 2, size),
            maxClientFetch
          );
          const mergedKey = buildCacheKey({
            page,
            size,
            type: "merged",
            search: searchTerm,
            filters,
          });
          const now = Date.now();
          if (!bypassCache) {
            const cachedMerged = cacheRef.current.get(mergedKey);
            if (cachedMerged && now - cachedMerged.ts < CACHE_TTL) {
              setProperties(cachedMerged.data.slice());
              setTotalItems(cachedMerged.total);
              setLoading(false);
              return;
            }
          }

          const types = Object.keys(propertyTypeConfig);
          const results = await Promise.all(
            types.map((t) =>
              fetchType(t, 1, fetchSizePerType, {
                useCache: !bypassCache,
                shareController: false,
              })
            )
          );

          let combined = [];
          results.forEach((r) => {
            combined = combined.concat(r.data || []);
          });

          if (filters.availability_status) {
            combined = combined.filter(
              (p) =>
                String(p.availability_status || "").toLowerCase() ===
                filters.availability_status.toLowerCase()
            );
          }

          combined.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          const startIndex = (page - 1) * size;
          const pageItems = combined.slice(startIndex, startIndex + size);

          setProperties(pageItems);
          setTotalItems(combined.length);
          cacheRef.current.set(mergedKey, {
            ts: Date.now(),
            data: pageItems,
            total: combined.length,
          });
          setLoading(false);
          return;
        }

        const { data, total } = await fetchType(
          selectedPropertyType,
          page,
          size,
          { useCache: true, shareController: true }
        );
        setProperties(data);
        setTotalItems(total);
        setLoading(false);
      } catch (e) {
        console.error("FetchData error:", e);
        setLoading(false);
        showMessage("error", e.message || "Failed to fetch data");
        setProperties([]);
        setTotalItems(0);
      }
    },
    [
      allEndpointAvailable,
      apiKey,
      fetchType,
      pageSize,
      selectedPropertyType,
      filters,
      searchTerm,
      baseUrl,
      CACHE_TTL,
      propertyTypeConfig,
    ]
  );

  const debounceRef = useRef(null);
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      // ...
      setCurrentPage(1);
      fetchData(1, pageSize);
      debounceRef.current = null;
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, filters, selectedPropertyType, pageSize]);

  useEffect(() => {
    fetchData(currentPage, pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const gotoPage = (p) => {
    const computedTotalPages = Math.max(
      1,
      Math.ceil((totalItems || 0) / pageSize)
    );
    let requested = Number(p);
    if (!Number.isFinite(requested) || requested <= 0) requested = 1;
    const num = Math.max(
      1,
      Math.min(computedTotalPages, Math.floor(requested))
    );
    setCurrentPage(num);
    fetchData(num, pageSize, { bypassCache: false });
  };

  const handleDelete = async (p) => {
    if (!confirm(`Delete "${p.buildingName}"? This action cannot be undone.`))
      return;
    try {
      const cfg = propertyTypeConfig[p.propertyType];
      const res = await fetch(`${baseUrl}${cfg.deleteEndpoint}?Id=${p._id}`, {
        method: "DELETE",
        headers: { "x-api-key": apiKey },
      });
      const json = await res.json();
      if (!res.ok || !json.success)
        throw new Error(json.message || "Delete failed");
      showMessage("success", "Property deleted");
      fetchData(currentPage, pageSize, { bypassCache: true });
    } catch (e) {
      showMessage("error", e.message || "Delete failed");
    }
  };

  const handleDeactivate = async (p) => {
    if (
      !confirm(
        `Deactivate "${p.buildingName}"? The property will be hidden but not deleted.`
      )
    )
      return;
    try {
      const cfg = propertyTypeConfig[p.propertyType];
      const res = await fetch(`${baseUrl}${cfg.updateEndpoint}?Id=${p._id}`, {
        method: "PUT",
        headers: { "x-api-key": apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: false }),
      });
      const json = await res.json();
      if (!res.ok || !json.success)
        throw new Error(json.message || "Deactivation failed");
      showMessage("success", "Property deactivated");
      fetchData(currentPage, pageSize, { bypassCache: true });
    } catch (e) {
      showMessage("error", e.message || "Deactivation failed");
    }
  };

  const handleActivate = async (p) => {
    if (
      !confirm(
        `Activate "${p.buildingName}"? The property will be visible to users.`
      )
    )
      return;
    try {
      const cfg = propertyTypeConfig[p.propertyType];
      const res = await fetch(`${baseUrl}${cfg.updateEndpoint}?Id=${p._id}`, {
        method: "PUT",
        headers: { "x-api-key": apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: true }),
      });
      const json = await res.json();
      if (!res.ok || !json.success)
        throw new Error(json.message || "Activation failed");
      showMessage("success", "Property activated");
      fetchData(currentPage, pageSize, { bypassCache: true });
    } catch (e) {
      showMessage("error", e.message || "Activation failed");
    }
  };

  // Download PPT Handler with Loading State
  const handleDownloadPpt = async (propertyId, propertyName) => {
    try {
      setDownloadingId(propertyId);
      const res = await fetch(`${baseUrl}/api/generate-ppt?id=${propertyId}`, {
        headers: { "x-api-key": apiKey },
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.message || "Failed to generate PPT");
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

      showMessage("success", "Presentation downloaded!");
    } catch (e) {
      showMessage("error", e.message || "Download failed");
    } finally {
      setDownloadingId(null);
    }
  };

  const TypeIcon = (type) => {
    const Comp = propertyTypeConfig[type]?.icon || Building;
    return <Comp className="w-4 h-4" />;
  };

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil((totalItems || 0) / pageSize)),
    [totalItems, pageSize]
  );

  const getVisiblePages = (cur, total, maxWindow = 9) => {
    const pages = [];
    if (total <= maxWindow) {
      for (let i = 1; i <= total; i++) pages.push(i);
      return pages;
    }
    const side = Math.floor((maxWindow - 3) / 2);
    let left = Math.max(2, cur - side);
    let right = Math.min(total - 1, cur + side);
    if (cur - 1 <= side) {
      left = 2;
      right = Math.min(total - 1, maxWindow - 2);
    }
    if (total - cur <= side) {
      right = total - 1;
      left = Math.max(2, total - (maxWindow - 3));
    }
    pages.push(1);
    if (left > 2) pages.push("left-ellipsis");
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < total - 1) pages.push("right-ellipsis");
    pages.push(total);
    return pages;
  };

  const visiblePages = useMemo(
    () => getVisiblePages(currentPage, totalPages, 9),
    [currentPage, totalPages]
  );

  const [jumpTo, setJumpTo] = useState("");

  return (
    <div className="bg-white rounded shadow flex flex-col">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Property Management</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResetFilters}
              className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-gray-400"
              title="Reset filters and search"
            >
              Reset
            </button>
            <button
              onClick={() => {
                if (showFilters) {
                  setFilters({ availability_status: "", city: "", zone: "" });
                  setSearchTerm("");
                  setSelectedPropertyType("all");
                  setCurrentPage(1);
                  setShowFilters(false);
                } else {
                  setShowFilters(true);
                }
              }}
              className="px-3 py-2 bg-blue-600 text-white rounded"
              title={showFilters ? "Reset filters" : "Toggle filters"}
            >
              <Filter className="w-4 h-4 inline mr-2" /> Filters
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="w-full pl-9 pr-3 py-2 border rounded"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="border rounded px-3 py-2"
            value={selectedPropertyType}
            onChange={(e) => {
              setSelectedPropertyType(e.target.value);
              setCurrentPage(1);
            }}
            title="Property type"
          >
            <option value="all">All Types</option>
            <option value="co-working">Co-Working</option>
            <option value="office">Office</option>
            <option value="managed">Managed</option>
          </select>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Rows per page</span>
            <select
              className="border rounded px-2 py-1"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              title="Rows per page"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        {showFilters && (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              className="border rounded px-3 py-2"
              value={filters.availability_status}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  availability_status: e.target.value,
                }))
              }
            >
              <option value="">All Status</option>
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
              <option value="Sold Out">Sold Out</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>

            <input
              className="border rounded px-3 py-2"
              placeholder="City"
              value={filters.city}
              onChange={(e) =>
                setFilters((f) => ({ ...f, city: e.target.value }))
              }
            />

            <input
              className="border rounded px-3 py-2"
              placeholder="Zone/Area"
              value={filters.zone}
              onChange={(e) =>
                setFilters((f) => ({ ...f, zone: e.target.value }))
              }
            />
          </div>
        )}
      </div>

      {error && (
        <div className="p-3 text-red-700 bg-red-50 border border-red-200">
          {error}
        </div>
      )}
      {success && (
        <div className="p-3 text-green-700 bg-green-50 border border-green-200">
          {success}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center">
          <RefreshCw className="w-5 h-5 animate-spin inline mr-2" /> Loading...
        </div>
      ) : properties.length === 0 ? (
        <div className="p-8 text-center text-gray-500">No properties found</div>
      ) : (
        <div className="overflow-y-auto max-h-[60vh]">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left">Property ID</th>
                <th className="px-6 py-3 text-left">Property</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Location</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Seats</th>
                <th className="px-6 py-3 text-left">Rent/Seat</th>
                <th className="px-6 py-3 text-left">Active</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {properties.map((p) => {
                const isDownloading = downloadingId === p._id;

                return (
                  <tr key={p._id}>
                    <td className="px-6 py-3">
                      <button
                        className="text-blue-600 hover:underline font-medium"
                        onClick={() =>
                          onNavigateToProperty && onNavigateToProperty(p._id)
                        }
                      >
                        {p.propertyId}
                      </button>
                    </td>
                    <td className="px-6 py-3">
                      <button
                        className="text-blue-600 hover:underline font-medium"
                        onClick={() =>
                          onNavigateToProperty && onNavigateToProperty(p._id)
                        }
                      >
                        {p.buildingName || "Unnamed Property"}
                      </button>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center">
                        <span
                          className={`p-1 rounded ${
                            propertyTypeConfig[p.propertyType]?.color ||
                            "bg-gray-400"
                          } mr-2`}
                        >
                          {TypeIcon(p.propertyType)}
                        </span>
                        {propertyTypeConfig[p.propertyType]?.label ||
                          p.propertyType}
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                        {p.location?.city || "N/A"}
                        {p.location?.zone ? `, ${p.location.zone}` : ""}
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      {p.availability_status || "N/A"}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-gray-400 mr-1" />
                        {p.generalInfo?.seaterOffered ?? "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-3 text-green-600">
                      {p.generalInfo?.rentPerSeat ?? "N/A"}
                    </td>
                    <td className="px-6 py-3">
                      {p.is_active ? "Active" : "Inactive"}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          className="text-blue-600 hover:text-blue-800"
                          onClick={() =>
                            onNavigateToProperty &&
                            onNavigateToProperty(p._id, true)
                          }
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-800"
                          onClick={() => handleDelete(p)}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          className={
                            p.is_active
                              ? "text-green-600 hover:text-green-800"
                              : "text-red-600 hover:text-red-800"
                          }
                          onClick={() => {
                            p.is_active
                              ? handleDeactivate(p)
                              : handleActivate(p);
                          }}
                          title={p.is_active ? "Deactivate" : "Activate"}
                        >
                          {p.is_active ? (
                            <EyeIcon className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>

                        {/* Enhanced Download PPT Button with Loading */}
                        {p.propertyType === "managed" && (
                          <button
                            onClick={() =>
                              handleDownloadPpt(p._id, p.buildingName)
                            }
                            disabled={isDownloading}
                            className={`
                              relative inline-flex items-center justify-center
                              transition-all duration-300 ease-in-out
                              ${
                                isDownloading
                                  ? "text-purple-400 cursor-not-allowed"
                                  : "text-purple-600 hover:text-purple-800 hover:scale-110"
                              }
                              disabled:opacity-75
                            `}
                            title={
                              isDownloading ? "Generating..." : "Download PPT"
                            }
                          >
                            {isDownloading ? (
                              <svg
                                className="animate-spin h-4 w-4 text-purple-600"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                            ) : (
                              <Download className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="p-3 border-t text-sm text-gray-700 flex flex-col md:flex-row items-center justify-between gap-3 sticky bottom-0 bg-white z-10">
        <div>
          Total: {totalItems} | Showing{" "}
          {totalItems === 0
            ? 0
            : Math.min((currentPage - 1) * pageSize + 1, totalItems)}
          -{Math.min(currentPage * pageSize, totalItems)} of {totalItems}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="px-2 py-1 border rounded disabled:opacity-50"
            onClick={() => gotoPage(1)}
            disabled={currentPage === 1}
            title="First page"
          >
            {"<<"}
          </button>
          <button
            className="px-2 py-1 border rounded disabled:opacity-50"
            onClick={() => gotoPage(currentPage - 1)}
            disabled={currentPage === 1}
            title="Previous page"
          >
            Prev
          </button>

          {visiblePages.map((p, i) =>
            p === "left-ellipsis" || p === "right-ellipsis" ? (
              <span key={`ell-${i}`} className="px-2">
                …
              </span>
            ) : (
              <button
                key={p}
                className={`px-2 py-1 border rounded ${
                  currentPage === p ? "bg-gray-200" : ""
                }`}
                onClick={() => gotoPage(p)}
                aria-current={currentPage === p ? "page" : undefined}
              >
                {p}
              </button>
            )
          )}

          <button
            className="px-2 py-1 border rounded disabled:opacity-50"
            onClick={() => gotoPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            title="Next page"
          >
            Next
          </button>
          <button
            className="px-2 py-1 border rounded disabled:opacity-50"
            onClick={() => gotoPage(totalPages)}
            disabled={currentPage === totalPages}
            title="Last page"
          >
            {">>"}
          </button>

          <div className="flex items-center gap-2 ml-3">
            <input
              type="number"
              min={1}
              max={totalPages}
              className="w-20 px-2 py-1 border rounded"
              placeholder="Page"
              value={jumpTo}
              onChange={(e) => setJumpTo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  gotoPage(jumpTo);
                  setJumpTo("");
                }
              }}
            />
            <button
              className="px-3 py-1 border rounded bg-gray-100"
              onClick={() => {
                gotoPage(jumpTo);
                setJumpTo("");
              }}
            >
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageProperty;
