// src/components/dashboard/(leads)/ManageLeads.js

"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import {
  Search,
  Filter,
  Users,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  RefreshCw,
  MessageSquare,
  Send,
  X,
  Settings,
  ChevronLeft,
  ChevronRight,
  Edit,
  Save,
} from "lucide-react";
import PropertyDetails from "../(property)/PropertyDetails";

// Skeleton loader component
const TableSkeleton = () => (
  <div className="animate-pulse">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="border-b border-gray-200">
        <div className="px-6 py-4 flex space-x-4">
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-3 bg-gray-100 rounded w-1/2"></div>
          </div>
          <div className="w-24 h-4 bg-gray-200 rounded"></div>
          <div className="w-32 h-4 bg-gray-200 rounded"></div>
          <div className="w-20 h-6 bg-gray-200 rounded"></div>
          <div className="w-24 h-4 bg-gray-200 rounded"></div>
          <div className="w-32 h-8 bg-gray-200 rounded"></div>
        </div>
      </div>
    ))}
  </div>
);

// Debounce hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

const ManageLeads = () => {
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [visitorsMap, setVisitorsMap] = useState({});
  const [propertiesMap, setPropertiesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [paginationLoading, setPaginationLoading] = useState(false); // For pagination changes
  const [roleLoading, setRoleLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentUserProfile, setCurrentUserProfile] = useState(null);
  const [roleCache, setRoleCache] = useState({});

  // Pagination state for leads
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  // Background loading states
  const [backgroundLoading, setBackgroundLoading] = useState({
    visitors: false,
    properties: false,
    users: false,
  });
  
  // Track if data was loaded from cache
  const [loadedFromCache, setLoadedFromCache] = useState(false);

  // Pagination settings for different data sources
  const [dataSources, setDataSources] = useState({
    visitors: { page: 1, size: 100, loading: false }, // Increased default size
    properties: { page: 1, size: 500, loading: false }, // Increased to 500 for better coverage
    users: { page: 1, size: 50, loading: false },
  });
  
  // Track when initial property fetch is complete
  const [propertiesLoadComplete, setPropertiesLoadComplete] = useState(false);

  // Settings panel state
  const [showSettings, setShowSettings] = useState(false);

  // Interactive features state
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const [statusFilter, setStatusFilter] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "descending",
  });

  // Per-row state
  const [selectedAgents, setSelectedAgents] = useState({});
  const [assignLoading, setAssignLoading] = useState({});
  const [statusLoading, setStatusLoading] = useState({});
  const [remarksEditing, setRemarksEditing] = useState({});
  const [remarksValues, setRemarksValues] = useState({});
  const [remarksLoading, setRemarksLoading] = useState({});

  // Reply functionality state
  const [replyingToLead, setReplyingToLead] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);

  // Property details view state
  const [viewingProperty, setViewingProperty] = useState(null);

  // Cache refs - In-memory cache for current session
  const visitorsCache = useRef(new Map());
  const propertiesCache = useRef(new Map());
  const usersCache = useRef(new Map());
  const leadsCache = useRef(new Map());
  const CACHE_TTL = 30000; // 30 seconds for in-memory
  const PERSISTENT_CACHE_TTL = 5 * 60 * 1000; // 5 minutes for localStorage

  // Persistent cache helpers
  const persistentCache = {
    set: (key, data) => {
      try {
        const cacheData = {
          data,
          timestamp: Date.now(),
        };
        localStorage.setItem(`leads_cache_${key}`, JSON.stringify(cacheData));
      } catch (e) {
        console.warn('Failed to cache data:', e);
      }
    },
    get: (key) => {
      try {
        const cached = localStorage.getItem(`leads_cache_${key}`);
        if (!cached) return null;
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp > PERSISTENT_CACHE_TTL) {
          localStorage.removeItem(`leads_cache_${key}`);
          return null;
        }
        return data;
      } catch (e) {
        return null;
      }
    },
    clear: (pattern) => {
      try {
        if (pattern) {
          Object.keys(localStorage)
            .filter(key => key.includes(`leads_cache_${pattern}`))
            .forEach(key => localStorage.removeItem(key));
        } else {
          Object.keys(localStorage)
            .filter(key => key.startsWith('leads_cache_'))
            .forEach(key => localStorage.removeItem(key));
        }
      } catch (e) {
        console.warn('Failed to clear cache:', e);
      }
    },
  };

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const propertyTypeConfig = {
    "co-working": { endpoint: "/api/coreCoWorkingSpaceData" },
    office: { endpoint: "/api/coreOfficeSpaceData" },
    managed: { endpoint: "/api/coreManagedOfficeData" },
  };


  const toUrl = (endpoint, baseUrl) => {
    if (/^https?:\/\//i.test(endpoint)) return endpoint;
    const origin =
      baseUrl || "https://fidworx.vercel.app";
    return `${origin.replace(/\/$/, "")}${
      endpoint.startsWith("/") ? endpoint : `/${endpoint}`
    }`;
  };

  const fetchAPI = useCallback(async (endpoint, options = {}) => {
    const { method = "GET", body = null } = options;
    const config = {
      method,
      headers: { "x-api-key": apiKey, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : null,
    };
    const res = await fetch(toUrl(endpoint, baseUrl), config);
    if (res.status === 401) {
      if (typeof window !== "undefined") {
        document.cookie.split(";").forEach((c) => {
          document.cookie = c
            .replace(/^ +/, "")
            .replace(
              /=.*/,
              "=;expires=" + new Date().toUTCString() + ";path=/"
            );
        });
        window.location.href = "/login";
      }
      throw new Error("Session expired. Redirecting to login.");
    }
    if (!res.ok) {
      const errorBody = await res
        .json()
        .catch(() => ({ message: res.statusText }));
      throw new Error(errorBody.message || `An error occurred: ${res.status}`);
    }
    return res.json();
  }, [apiKey, baseUrl]);

  const getUserIdFromCookies = () => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp("(^| )userId=([^;]+)"));
    return match ? match[2] : null;
  };

  const showMessage = useCallback((type, message) => {
    setSuccess(type === "success" ? message : null);
    setError(type === "error" ? message : null);
    setTimeout(() => {
      setSuccess(null);
      setError(null);
    }, 5000);
  }, []);

  // Cleanup old cache on mount
  useEffect(() => {
    const cleanupOldCache = () => {
      try {
        const now = Date.now();
        Object.keys(localStorage)
          .filter(key => key.startsWith('leads_cache_'))
          .forEach(key => {
            try {
              const cached = localStorage.getItem(key);
              if (cached) {
                const { timestamp } = JSON.parse(cached);
                if (now - timestamp > PERSISTENT_CACHE_TTL) {
                  localStorage.removeItem(key);
                }
              }
            } catch (e) {
              localStorage.removeItem(key);
            }
          });
      } catch (e) {
        console.warn('Failed to cleanup cache:', e);
      }
    };
    cleanupOldCache();
  }, [PERSISTENT_CACHE_TTL]);

  // Optimized initialization - load critical data first, then background data
  useEffect(() => {
    // Inside the initialization effect where userId is read from cookies
    const userId = getUserIdFromCookies();
    if (userId) {
      // Before: setCurrentUser(userId);
      setCurrentUser({ userId }); // keep a stable shape: { userId: string }
      initializeData(userId);
    } else {
      setError("User not found. Please log in again.");
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (currentUserProfile && users.length === 0 && currentUser?.userId) {
      fetchUsers(currentUserProfile, currentUser.userId).catch(console.error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUserProfile, currentUser?.userId, users.length]);

  // Separate effect for leads refetch (when pagination or filter changes)
  useEffect(() => {
    if (currentUser?.userId) {
      // Mark as pagination change if not first page or if page size changed
      const isPaginationChange = currentPage !== 1 || pageSize !== 10;
      fetchLeads(currentUser.userId, currentPage, pageSize, statusFilter, false, isPaginationChange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?.userId, currentPage, pageSize, statusFilter]);

  // Reset to page 1 when filter changes
  useEffect(() => {
    if (currentPage !== 1 && statusFilter) {
      setCurrentPage(1);
    }
  }, [statusFilter, currentPage]);

  const initializeData = useCallback(async (userId) => {
    // CRITICAL: Check for cached data FIRST before showing loader
    const leadsKey = `leads:${userId}:${currentPage}:${pageSize}:${statusFilter || ''}`;
    const cachedLeads = persistentCache.get(leadsKey);
    const hasCachedData = !!cachedLeads;

    // If we have cached data, load it immediately (instant display!)
    if (hasCachedData) {
      setLeads(cachedLeads.data || []);
      setTotalItems(cachedLeads.total || 0);
      setLoading(false); // Don't show spinner, we have data!
      setLoadedFromCache(true); // Mark that we loaded from cache
      
      // Load cached visitors and properties too for complete instant experience
      const visitorsKey = `visitors_${dataSources.visitors.page}_${dataSources.visitors.size}`;
      const propertiesKey = `properties_${dataSources.properties.page}_${dataSources.properties.size}`;
      const usersKey = `users:${dataSources.users.page}:${dataSources.users.size}`;
      
      const cachedVisitors = persistentCache.get(visitorsKey);
      const cachedProperties = persistentCache.get(propertiesKey);
      const cachedUsers = persistentCache.get(usersKey);
      
      if (cachedVisitors) setVisitorsMap((prev) => ({ ...prev, ...cachedVisitors }));
      if (cachedProperties) {
        setPropertiesMap((prev) => ({ ...prev, ...cachedProperties }));
        setPropertiesLoadComplete(true);
      }
      if (cachedUsers) setUsers(cachedUsers);
      
      // Clear cache indicator after 3 seconds
      setTimeout(() => setLoadedFromCache(false), 3000);
    } else {
      // No cached data, show loading spinner
      setLoading(true);
      setLoadedFromCache(false);
    }

    try {
      // Phase 1: Get the current user's profile first, as permissions are needed.
      const profileResult = await fetchCurrentUserProfile(userId);

      // Phase 2: Now fetch leads and assignable users in parallel (will use cache or fetch fresh).
      await Promise.all([
        fetchLeads(userId, currentPage, pageSize, statusFilter),
        profileResult ? fetchUsers(profileResult, userId).catch(console.error) : Promise.resolve(),
      ]);

      setLoading(false); // UI is shown after data is loaded.

      // Phase 3: Load non-critical background data (visitors, properties) - will use cache or fetch fresh.
      Promise.all([
        fetchVisitors().catch(console.error),
        fetchProperties().catch(console.error),
      ]);
    } catch (err) {
      console.error("Error initializing data:", err);
      showMessage("error", "Failed to load initial page data.");
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageSize, statusFilter, dataSources]);

  const fetchLeads = useCallback(async (requesterId, page, size, status, forceRefresh = false, isPaginationChange = false) => {
    const cacheKey = `leads:${requesterId}:${page}:${size}:${status || ''}`;
    
    // Check in-memory cache first
    const memCached = leadsCache.current.get(cacheKey);
    if (!forceRefresh && memCached && (Date.now() - memCached.timestamp < CACHE_TTL)) {
      setLeads(memCached.data);
      setTotalItems(memCached.total);
      setPaginationLoading(false);
      return;
    }

    // Check persistent cache for instant load
    if (!forceRefresh) {
      const persistentCached = persistentCache.get(cacheKey);
      if (persistentCached) {
        setLeads(persistentCached.data || []);
        setTotalItems(persistentCached.total || 0);
        setPaginationLoading(false);
        // Continue to fetch fresh data in background
      } else if (isPaginationChange) {
        // No cache available for this page, show skeleton
        setPaginationLoading(true);
      }
    }

    try {
      const statusQuery = status ? `&status=${status}` : "";
      const endpoint = `/api/getLeadsDataWithRequesterId?requesterId=${requesterId}&page=${page}&size=${size}${statusQuery}`;
      const response = await fetchAPI(endpoint);

      if (response.success) {
        const leadsData = response.data || [];
        const totalData = response.total || 0;
        
        setLeads(leadsData);
        setTotalItems(totalData);
        setPaginationLoading(false);

        // Store in both caches
        leadsCache.current.set(cacheKey, {
          data: leadsData,
          total: totalData,
          timestamp: Date.now(),
        });
        
        persistentCache.set(cacheKey, {
          data: leadsData,
          total: totalData,
        });

        const newTotalPages = Math.ceil(totalData / size) || 1;
        if (page > newTotalPages && page > 1) setCurrentPage(1);
      } else {
        throw new Error(response.message || "Failed to fetch leads");
      }
    } catch (err) {
      console.error("Error fetching leads:", err);
      const errorMessage = err.message || "Failed to fetch leads";
      showMessage("error", `Failed to fetch leads: ${errorMessage}`);
      setPaginationLoading(false);
      
      // If it's a network error, try to load from cache as fallback
      if (err.message?.includes('network') || err.message?.includes('fetch')) {
        const fallbackCache = persistentCache.get(cacheKey);
        if (fallbackCache) {
          setLeads(fallbackCache.data || []);
          setTotalItems(fallbackCache.total || 0);
          showMessage("error", "Network error. Showing cached data.");
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [CACHE_TTL]);

  // Memoized roles fetch
  const fetchAllRoles = useCallback(async () => {
    const cacheKey = "all_roles";
    if (usersCache.current.has(cacheKey)) {
      return usersCache.current.get(cacheKey);
    }

    try {
      const response = await fetchAPI("/api/getRolesData");
      if (response.success && Array.isArray(response.data)) {
        const cache = response.data.reduce((acc, role) => {
          acc[role._id] = role.roleName;
          return acc;
        }, {});
        setRoleCache(cache);
        usersCache.current.set(cacheKey, cache);
        return cache;
      }
      return {};
    } catch (err) {
      console.error("Could not pre-fetch roles:", err);
      return {};
    }
  }, [fetchAPI]);

  const fetchVisitors = async () => {
    const cacheKey = `visitors_${dataSources.visitors.page}_${dataSources.visitors.size}`;
    
    // Check in-memory cache
    if (visitorsCache.current.has(cacheKey)) {
      const cached = visitorsCache.current.get(cacheKey);
      setVisitorsMap((prev) => ({ ...prev, ...cached }));
      return;
    }

    // Check persistent cache for instant load
    const persistentCached = persistentCache.get(cacheKey);
    if (persistentCached) {
      setVisitorsMap((prev) => ({ ...prev, ...persistentCached }));
      visitorsCache.current.set(cacheKey, persistentCached);
      // Continue to fetch fresh data in background
    }

    setBackgroundLoading((prev) => ({ ...prev, visitors: true }));
    try {
      const { page, size } = dataSources.visitors;
      const response = await fetchAPI(
        `/api/coreVisitUsersData?page=${page}&size=${size}`
      );
      if (response.success) {
        const newMap = (response.data || []).reduce((acc, visitor) => {
          acc[visitor._id] = visitor;
          return acc;
        }, {});
        visitorsCache.current.set(cacheKey, newMap);
        persistentCache.set(cacheKey, newMap);
        setVisitorsMap((prev) => ({ ...prev, ...newMap }));
      }
    } catch (err) {
      console.error("Error fetching visitors:", err);
    } finally {
      setBackgroundLoading((prev) => ({ ...prev, visitors: false }));
    }
  };

  const fetchProperties = async () => {
    const cacheKey = `properties_${dataSources.properties.page}_${dataSources.properties.size}`;
    
    // Check in-memory cache
    if (propertiesCache.current.has(cacheKey)) {
      const cached = propertiesCache.current.get(cacheKey);
      setPropertiesMap((prev) => ({ ...prev, ...cached }));
      setPropertiesLoadComplete(true);
      return;
    }

    // Check persistent cache for instant load
    const persistentCached = persistentCache.get(cacheKey);
    if (persistentCached) {
      setPropertiesMap((prev) => ({ ...prev, ...persistentCached }));
      propertiesCache.current.set(cacheKey, persistentCached);
      setPropertiesLoadComplete(true);
      // Continue to fetch fresh data in background
    }

    setBackgroundLoading((prev) => ({ ...prev, properties: true }));
    try {
      const { page, size } = dataSources.properties;
      const promises = Object.entries(propertyTypeConfig).map(
        ([type, config]) =>
          fetchAPI(`${config.endpoint}?page=${page}&size=${size}`).then((res) =>
            (res.data || []).map((p) => ({ ...p, propertyType: type }))
          )
      );
      const results = await Promise.all(promises);
      const allProps = results.flat();
      const newMap = allProps.reduce((acc, prop) => {
        acc[prop._id] = prop;
        return acc;
      }, {});
      propertiesCache.current.set(cacheKey, newMap);
      persistentCache.set(cacheKey, newMap);
      setPropertiesMap((prev) => ({ ...prev, ...newMap }));
      setPropertiesLoadComplete(true);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setPropertiesLoadComplete(true); // Mark as complete even on error
    } finally {
      setBackgroundLoading((prev) => ({ ...prev, properties: false }));
    }
  };

  const fetchCurrentUserProfile = async (userId) => {
    setRoleLoading(true);
    try {
      const profile = await fetchAPI(
        `/api/getUsersProfileDataWithUserId?userId=${userId}`
      );
      if (profile.success && profile.data) {
        const role = await fetchAPI(
          `/api/getRoleDataWithId?RoleID=${profile.data.roleId}`
        );
        if (role.success && role.data) {
          const userProfile = {
            ...profile.data,
            roleId: { _id: profile.data.roleId, roleName: role.data.roleName },
          };
          setCurrentUserProfile(userProfile);
          return userProfile;
        } else {
          throw new Error("Role data missing");
        }
      } else {
        throw new Error("Profile data missing");
      }
    } catch (err) {
      console.error("Error fetching current user profile:", err);
      showMessage("error", "Could not verify your permissions.");
      const fallbackProfile = { userId, roleId: { roleName: "handler" } };
      setCurrentUserProfile(fallbackProfile);
      return fallbackProfile;
    } finally {
      setRoleLoading(false);
    }
  };

// Replace the current fetchUsers with this version
const fetchUsers = async (profileOverride, requesterIdOverride) => {
  const cacheKey = `users:${dataSources.users.page}:${dataSources.users.size}`;
  
  // Check in-memory cache
  if (usersCache.current.has(cacheKey)) {
    const cached = usersCache.current.get(cacheKey);
    setUsers(cached);
    return;
  }

  // Check persistent cache for instant load
  const persistentCached = persistentCache.get(cacheKey);
  if (persistentCached) {
    setUsers(persistentCached);
    usersCache.current.set(cacheKey, persistentCached);
    // Continue to fetch fresh data in background
  }

  setBackgroundLoading(prev => ({ ...prev, users: true }));
  try {
    // Ensure roles are available; fetch if cache is empty
    const roles =
      Object.keys(roleCache || {}).length > 0 ? roleCache : await fetchAllRoles();

    const { page, size } = dataSources.users;
    const response = await fetchAPI(
      `/api/getFlattenedMasterUsersData?page=${page}&size=${size}`
    );

    if (response.success) {
      let usersWithRoles = response.data.map(user => ({
        ...user,
        roleName: roles?.[user.roleId] ?? "Unknown",
      }));

      // Use the fresh profile and requester where provided
      const effectiveProfile = profileOverride ?? currentUserProfile;
      const requesterId = requesterIdOverride ?? currentUser?.userId;

      const currentUserRole =
        effectiveProfile?.roleId?.roleName ?? effectiveProfile?.roleName;

      let assignableUsers = usersWithRoles;

      if (currentUserRole === "manager") {
        // Managers can assign to their handlers
        assignableUsers = usersWithRoles.filter(
          u => u.roleName === "handler" && String(u.managerId) === String(requesterId)
        );
      } else if (currentUserRole !== "admin") {
        // Handlers: only themselves
        assignableUsers = usersWithRoles.filter(
          u => String(u.userId) === String(requesterId)
        );
      }

      usersCache.current.set(cacheKey, assignableUsers);
      persistentCache.set(cacheKey, assignableUsers);
      setUsers(assignableUsers);
    } else {
      throw new Error(response.message || "Failed to fetch assignable users.");
    }
  } catch (err) {
    console.error("Error fetching users:", err);
    showMessage("error", "Failed to fetch assignable users.");
  } finally {
    setBackgroundLoading(prev => ({ ...prev, users: false }));
  }
};


  // Data source settings handlers
  const handleDataSourceChange = (source, field, value) => {
    setDataSources((prev) => ({
      ...prev,
      [source]: {
        ...prev[source],
        [field]: parseInt(value) || 1,
      },
    }));
  };

  const applyDataSourceSettings = async () => {
    try {
      setShowSettings(false);
      showMessage("success", "Updating data with new settings...");

      // Clear both in-memory and persistent caches
      visitorsCache.current.clear();
      propertiesCache.current.clear();
      usersCache.current.clear();
      persistentCache.clear(); // Clear all persistent cache
      setPropertiesLoadComplete(false);

      await Promise.all([fetchVisitors(), fetchProperties(), fetchUsers()]);
      showMessage("success", "Data source settings updated successfully!");
    } catch (err) {
      showMessage("error", "Failed to apply settings.");
    }
  };

  // Helper functions with memoization
  const getVisitorData = useCallback(
    (visitorId) => {
      if (typeof visitorId === "object" && visitorId !== null) {
        return visitorId;
      }
      return (
        visitorsMap[visitorId] || {
          fullName: "Loading...",
          email: "",
          mobile: "",
          city: "",
        }
      );
    },
    [visitorsMap]
  );

  const getPropertyData = useCallback(
    (propertyId) => {
      if (typeof propertyId === "object" && propertyId !== null) {
        return propertyId;
      }
      
      // If property exists in map, return it
      if (propertiesMap[propertyId]) {
        return propertiesMap[propertyId];
      }
      
      // If still loading, show loading state
      if (!propertiesLoadComplete) {
        return {
          buildingName: null, // null indicates loading
          propertyType: "",
          _isLoading: true,
        };
      }
      
      // If load complete but not found, show not found
      return {
        buildingName: "Not Found",
        propertyType: "",
        _isNotFound: true,
      };
    },
    [propertiesMap, propertiesLoadComplete]
  );

  // Optimized property click handler
  const handlePropertyClick = useCallback((propertyId) => {
    if (propertyId) {
      const propertyIdString =
        typeof propertyId === "object" ? propertyId._id : propertyId;
      setViewingProperty(propertyIdString);
    }
  }, []);

  const handleBackFromProperty = useCallback(() => {
    setViewingProperty(null);
  }, []);

  // Optimistic UI updates for better UX
  const handleAssignLead = async (leadId) => {
    if (!currentUser?.userId) {
      showMessage("error", "User not authenticated.");
      return;
    }

    const assignedAgentId = selectedAgents[leadId];
    if (!assignedAgentId) {
      showMessage("error", "Please select an agent to assign the lead.");
      return;
    }

    if (
      !currentUserProfile ||
      currentUserProfile.roleId?.roleName === "handler"
    ) {
      showMessage("error", "You do not have permission to assign leads.");
      return;
    }

    setAssignLoading((prev) => ({ ...prev, [leadId]: true }));

    // Optimistic update
    const selectedAgent = users.find((u) => u.userId === assignedAgentId);
    const updatedLeads = leads.map((lead) =>
      lead._id === leadId
        ? {
            ...lead,
            assignedAgentId: {
              fullName: selectedAgent?.fullName || "Assigning...",
            },
          }
        : lead
    );
    setLeads(updatedLeads);

    try {
      const response = await fetchAPI(`/api/assignLead`, {
        method: "PATCH",
        body: {
          leadId,
          assignedAgentId,
          requesterId: currentUser.userId,
        },
      });

      if (response.success) {
        showMessage("success", "Lead assigned successfully!");
        setSelectedAgents((prev) => ({ ...prev, [leadId]: "" }));
        // Refresh the specific lead data
        await fetchLeads(
          currentUser.userId,
          currentPage,
          pageSize,
          statusFilter
        );
      } else {
        // Revert optimistic update
        await fetchLeads(
          currentUser.userId,
          currentPage,
          pageSize,
          statusFilter
        );
        showMessage("error", `Failed to assign lead: ${response.message}`);
      }
    } catch (err) {
      // Revert optimistic update
      await fetchLeads(currentUser.userId, currentPage, pageSize, statusFilter);
      console.error("Error assigning lead:", err);
      showMessage("error", `Error assigning lead: ${err.message}`);
    } finally {
      setAssignLoading((prev) => ({ ...prev, [leadId]: false }));
    }
  };

  // Optimistic status update
  const handleStatusChange = async (leadId, newStatus, currentStatus) => {
    if (newStatus === currentStatus) return;

    if (!currentUser?.userId) {
      showMessage("error", "User not authenticated.");
      return;
    }

    setStatusLoading((prev) => ({ ...prev, [leadId]: true }));

    // Optimistic update
    const updatedLeads = leads.map((lead) =>
      lead._id === leadId ? { ...lead, status: newStatus } : lead
    );
    setLeads(updatedLeads);

    try {
      const response = await fetchAPI(
        `/api/patchLeadStatus?leadId=${leadId}&requesterId=${currentUser.userId}`,
        {
          method: "PATCH",
          body: { status: newStatus },
        }
      );

      if (response.success) {
        showMessage("success", "Status updated successfully!");
      } else {
        // Revert optimistic update
        const revertedLeads = leads.map((lead) =>
          lead._id === leadId ? { ...lead, status: currentStatus } : lead
        );
        setLeads(revertedLeads);
        showMessage("error", `Failed to update status: ${response.message}`);
      }
    } catch (error) {
      // Revert optimistic update
      const revertedLeads = leads.map((lead) =>
        lead._id === leadId ? { ...lead, status: currentStatus } : lead
      );
      setLeads(revertedLeads);
      console.error("Error updating status:", error);
      showMessage("error", `Error updating status: ${error.message}`);
    } finally {
      setStatusLoading((prev) => ({ ...prev, [leadId]: false }));
    }
  };

  const handleAgentSelection = useCallback((leadId, agentId) => {
    setSelectedAgents((prev) => ({ ...prev, [leadId]: agentId }));
  }, []);

  // Remarks handlers
  const handleRemarksEdit = useCallback((leadId, currentRemarks) => {
    setRemarksEditing((prev) => ({ ...prev, [leadId]: true }));
    setRemarksValues((prev) => ({ ...prev, [leadId]: currentRemarks || "" }));
  }, []);

  const handleRemarksCancel = useCallback((leadId) => {
    setRemarksEditing((prev) => ({ ...prev, [leadId]: false }));
    setRemarksValues((prev) => ({ ...prev, [leadId]: "" }));
  }, []);

  const handleRemarksSave = async (leadId) => {
    if (!currentUser?.userId) {
      showMessage("error", "User not authenticated.");
      return;
    }

    const remarks = remarksValues[leadId] || "";
    
    setRemarksLoading((prev) => ({ ...prev, [leadId]: true }));

    try {
      const response = await fetchAPI(`/api/updateLeadRemarks`, {
        method: "PATCH",
        body: {
          leadId,
          remarks: remarks.trim(),
          requesterId: currentUser.userId,
        },
      });

      if (response.success) {
        // Update the lead in the local state
        const updatedLeads = leads.map((lead) =>
          lead._id === leadId ? { ...lead, remarks: remarks.trim() } : lead
        );
        setLeads(updatedLeads);
        
        showMessage("success", "Remarks updated successfully!");
        setRemarksEditing((prev) => ({ ...prev, [leadId]: false }));
      } else {
        showMessage("error", `Failed to update remarks: ${response.message}`);
      }
    } catch (error) {
      console.error("Error updating remarks:", error);
      showMessage("error", `Error updating remarks: ${error.message}`);
    } finally {
      setRemarksLoading((prev) => ({ ...prev, [leadId]: false }));
    }
  };

  // Reply modal functions
  const handleOpenReplyModal = useCallback((lead) => {
    setReplyingToLead(lead);
    setReplyMessage("");
  }, []);

  const handleCloseReplyModal = useCallback(() => {
    setReplyingToLead(null);
    setReplyMessage("");
    setReplyLoading(false);
  }, []);

  const handleSendReply = async () => {
    if (!replyMessage.trim()) {
      showMessage("error", "Please enter a message.");
      return;
    }

    if (!currentUser?.userId) {
      showMessage("error", "User not authenticated.");
      return;
    }

    setReplyLoading(true);

    try {
      const response = await fetchAPI("/api/replyToVisitor", {
        method: "POST",
        body: {
          leadId: replyingToLead._id,
          message: replyMessage.trim(),
          senderId: currentUser.userId,
        },
      });

      if (response.success) {
        showMessage(
          "success",
          "Reply sent successfully! The visitor will be notified."
        );
        handleCloseReplyModal();
      } else {
        showMessage("error", `Failed to send reply: ${response.message}`);
      }
    } catch (error) {
      console.error("Error sending reply:", error);
      showMessage(
        "error",
        `An error occurred while sending the reply: ${error.message}`
      );
    } finally {
      setReplyLoading(false);
    }
  };

  // Optimized refresh with retry mechanism
  const handleRefresh = async (isRetry = false) => {
    if (currentUser?.userId) {
      if (!isRetry) {
        // Clear both in-memory and persistent caches for fresh data
        visitorsCache.current.clear();
        propertiesCache.current.clear();
        usersCache.current.clear();
        leadsCache.current.clear();
        persistentCache.clear(); // Clear all persistent cache
        setPropertiesLoadComplete(false);
      }

      try {
        await initializeData(currentUser.userId);
        showMessage("success", "Data refreshed successfully!");
      } catch (err) {
        console.error("Refresh failed:", err);
        showMessage("error", "Failed to refresh data. Please try again.");
      }
    }
  };

  // Status display helper
  const getStatusDisplay = useCallback((status) => {
    switch (status) {
      case "new":
        return {
          color: "bg-blue-100 text-blue-800 border-blue-200",
          icon: <AlertCircle size={14} />,
          label: "New",
        };
      case "hold":
        return {
          color: "bg-yellow-100 text-yellow-800 border-yellow-200",
          icon: <Clock size={14} />,
          label: "On Hold",
        };
      case "converted":
        return {
          color: "bg-green-100 text-green-800 border-green-200",
          icon: <CheckCircle size={14} />,
          label: "Converted",
        };
      case "rejected":
        return {
          color: "bg-red-100 text-red-800 border-red-200",
          icon: <XCircle size={14} />,
          label: "Rejected",
        };
      default:
        return {
          color: "bg-gray-100 text-gray-800 border-gray-200",
          icon: <AlertCircle size={14} />,
          label: status,
        };
    }
  }, []);

  // Check permissions
  const canAssignLeads = useMemo(() => {
    return (
      currentUserProfile &&
      (currentUserProfile.roleId?.roleName === "admin" ||
        currentUserProfile.roleId?.roleName === "manager")
    );
  }, [currentUserProfile]);

  // Memoized filtered and sorted leads using debounced search
  const filteredAndSortedLeads = useMemo(() => {
    let processedLeads = [...leads];

    // Apply search filter with debounced term
    if (debouncedSearchTerm) {
      processedLeads = processedLeads.filter((lead) => {
        const visitorData = getVisitorData(lead.visitorId);
        const propertyData = getPropertyData(lead.propertyId);

        const visitorName = visitorData?.fullName || "";
        const visitorPhone = visitorData?.mobile || "";
        const visitorCity = visitorData?.city || "";
        const propertyName = propertyData?.buildingName || "";

        return (
          visitorName
            .toLowerCase()
            .includes(debouncedSearchTerm.toLowerCase()) ||
          visitorPhone
            .toLowerCase()
            .includes(debouncedSearchTerm.toLowerCase()) ||
          visitorCity
            .toLowerCase()
            .includes(debouncedSearchTerm.toLowerCase()) ||
          propertyName.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
        );
      });
    }

    // Apply sorting
    if (sortConfig.key !== null) {
      processedLeads.sort((a, b) => {
        let aValue, bValue;
        if (sortConfig.key === "visitorId.fullName") {
          aValue = getVisitorData(a.visitorId)?.fullName || "";
          bValue = getVisitorData(b.visitorId)?.fullName || "";
        } else if (sortConfig.key === "propertyId.buildingName") {
          aValue = getPropertyData(a.propertyId)?.buildingName || "";
          bValue = getPropertyData(b.propertyId)?.buildingName || "";
        } else if (sortConfig.key === "assignedAgentId.fullName") {
          aValue = a.assignedAgentId?.fullName || "";
          bValue = b.assignedAgentId?.fullName || "";
        } else {
          aValue = a[sortConfig.key] || "";
          bValue = b[sortConfig.key] || "";
        }
        if (aValue < bValue)
          return sortConfig.direction === "ascending" ? -1 : 1;
        if (aValue > bValue)
          return sortConfig.direction === "ascending" ? 1 : -1;
        return 0;
      });
    }

    return processedLeads;
  }, [leads, debouncedSearchTerm, sortConfig, getVisitorData, getPropertyData]);

  // Pagination calculations
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalItems / pageSize)),
    [totalItems, pageSize]
  );

  const pageStart = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const pageEnd = Math.min(totalItems, currentPage * pageSize);

  // Column sorting
  const requestSort = useCallback((key) => {
    setSortConfig((prevConfig) => {
      let direction = "ascending";
      if (prevConfig.key === key && prevConfig.direction === "ascending") {
        direction = "descending";
      }
      return { key, direction };
    });
  }, []);

  // Scroll to top helper
  const scrollToTop = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Pagination handlers with loading state and scroll to top
  const handlePageSizeChange = useCallback((newSize) => {
    setPaginationLoading(true);
    setPageSize(Number(newSize));
    setCurrentPage(1);
    scrollToTop();
  }, [scrollToTop]);

  const handlePrevPage = useCallback(() => {
    if (currentPage > 1) {
      setPaginationLoading(true);
      setCurrentPage(currentPage - 1);
      scrollToTop();
    }
  }, [currentPage, scrollToTop]);

  const handleNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setPaginationLoading(true);
      setCurrentPage(currentPage + 1);
      scrollToTop();
    }
  }, [currentPage, totalPages, scrollToTop]);

  const handlePageClick = useCallback((pageNum) => {
    if (pageNum !== currentPage && pageNum !== '...') {
      setPaginationLoading(true);
      setCurrentPage(pageNum);
      scrollToTop();
    }
  }, [currentPage, scrollToTop]);

  // Keyboard navigation for pagination (must be after handlers are defined)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only handle if not typing in input/textarea/select
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        return;
      }

      // Left arrow - previous page
      if (e.key === 'ArrowLeft' && currentPage > 1 && !paginationLoading) {
        e.preventDefault();
        handlePrevPage();
      }
      // Right arrow - next page
      else if (e.key === 'ArrowRight' && currentPage < totalPages && !paginationLoading) {
        e.preventDefault();
        handleNextPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, totalPages, paginationLoading, handlePrevPage, handleNextPage]);

  // Generate page numbers for pagination
  const getPageNumbers = useMemo(() => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  }, [currentPage, totalPages]);

  if (viewingProperty) {
    return (
      <PropertyDetails
        propertyId={viewingProperty}
        onBack={handleBackFromProperty}
      />
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Manage Leads</h1>
            {currentUserProfile && (
              <p className="text-sm text-gray-600 mt-1">
                Role:{" "}
                <span className="font-medium capitalize">
                  {roleLoading ? (
                    <span className="inline-flex items-center">
                      <RefreshCw className="animate-spin h-3 w-3 mr-1" />
                      Loading...
                    </span>
                  ) : (
                    currentUserProfile.roleId?.roleName || "Unknown"
                  )}
                </span>
                {Object.values(backgroundLoading).some(
                  (loading) => loading
                ) && (
                  <span className="ml-2 text-xs text-blue-600">
                    • Updating data...
                  </span>
                )}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSettings(true)}
              className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 transition-colors"
              title="Data Source Settings"
            >
              <Settings size={16} className="mr-2" />
              Settings
            </button>
            <button
              onClick={() => handleRefresh(false)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || paginationLoading}
              aria-label="Refresh data"
            >
              <RefreshCw
                size={16}
                className={`mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-slide-in" role="alert">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-red-700 font-medium">{error}</p>
                {error.includes('Network') || error.includes('Failed to fetch') ? (
                  <p className="text-red-600 text-sm mt-1">
                    Check your internet connection and try again.
                  </p>
                ) : null}
              </div>
              <button
                onClick={() => setError(null)}
                className="ml-2 text-red-400 hover:text-red-600 transition-colors"
                aria-label="Dismiss error"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-slide-in" role="status">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                <span className="text-green-700">{success}</span>
              </div>
              <button
                onClick={() => setSuccess(null)}
                className="ml-2 text-green-400 hover:text-green-600 transition-colors"
                aria-label="Dismiss success message"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Settings Modal */}
        {showSettings && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md animate-scale-in">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Data Source Settings</h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Visitors Page Size
                  </label>
                  <select
                    value={dataSources.visitors.size}
                    onChange={(e) =>
                      handleDataSourceChange("visitors", "size", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                    <option value={200}>200</option>
                    <option value={500}>500</option>
                    <option value={1000}>1000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Properties Page Size
                  </label>
                  <select
                    value={dataSources.properties.size}
                    onChange={(e) =>
                      handleDataSourceChange(
                        "properties",
                        "size",
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                    <option value={200}>200</option>
                    <option value={500}>500</option>
                    <option value={1000}>1000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Users Page Size
                  </label>
                  <select
                    value={dataSources.users.size}
                    onChange={(e) =>
                      handleDataSourceChange("users", "size", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                    <option value={200}>200</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={applyDataSourceSettings}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Apply Settings
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filter and Search Controls */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by visitor name, phone, or property..."
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm !== debouncedSearchTerm && (
                <div className="absolute right-3 top-2.5">
                  <RefreshCw className="h-4 w-4 animate-spin text-gray-400" />
                </div>
              )}
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <select
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="new">New</option>
                <option value="hold">On Hold</option>
                <option value="converted">Converted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Showing {pageStart}-{pageEnd} of {totalItems} leads
            </div>
            {canAssignLeads && (
              <div className="text-sm text-green-600 font-medium">
                ✓ You can assign leads to team members
              </div>
            )}
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {loading || paginationLoading ? (
            <div className="p-4">
              <TableSkeleton />
              {paginationLoading && !loading && (
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center text-sm text-blue-600">
                    <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                    Loading page {currentPage}...
                  </div>
                </div>
              )}
            </div>
          ) : filteredAndSortedLeads.length === 0 ? (
            <div className="p-8 text-center">
              <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <div className="text-gray-500">
                {searchTerm || statusFilter
                  ? "No leads found matching your criteria."
                  : "No leads available."}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      onClick={() => requestSort("visitorId.fullName")}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      Visitor
                      {sortConfig.key === "visitorId.fullName" && (
                        <span className="ml-1">
                          {sortConfig.direction === "ascending" ? "↑" : "↓"}
                        </span>
                      )}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone & City
                    </th>
                    <th
                      onClick={() => requestSort("propertyId.buildingName")}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      Property
                      {sortConfig.key === "propertyId.buildingName" && (
                        <span className="ml-1">
                          {sortConfig.direction === "ascending" ? "↑" : "↓"}
                        </span>
                      )}
                    </th>
                    <th
                      onClick={() => requestSort("status")}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      Status
                      {sortConfig.key === "status" && (
                        <span className="ml-1">
                          {sortConfig.direction === "ascending" ? "↑" : "↓"}
                        </span>
                      )}
                    </th>
                    <th
                      onClick={() => requestSort("assignedAgentId.fullName")}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      Assigned To
                      {sortConfig.key === "assignedAgentId.fullName" && (
                        <span className="ml-1">
                          {sortConfig.direction === "ascending" ? "↑" : "↓"}
                        </span>
                      )}
                    </th>
                    {canAssignLeads && (
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Re-assign Lead
                      </th>
                    )}
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Message
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Remarks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAndSortedLeads.map((lead) => {
                    const statusDisplay = getStatusDisplay(lead.status);
                    const visitorData = getVisitorData(lead.visitorId);
                    const propertyData = getPropertyData(lead.propertyId);

                    return (
                      <tr
                        key={lead._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {visitorData?.fullName}
                            </div>
                            <div className="text-sm text-gray-500">
                              {visitorData?.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {visitorData?.mobile || "N/A"}
                            </div>
                            <div className="text-sm text-gray-500">
                              {visitorData?.city || "N/A"}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {propertyData?._isLoading ? (
                            <div className="flex items-center text-gray-500">
                              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              <span className="text-xs">Loading...</span>
                            </div>
                          ) : propertyData?._isNotFound ? (
                            <span className="text-red-500 text-xs italic">
                              Property Not Found
                            </span>
                          ) : (
                            <>
                              <button
                                onClick={() => handlePropertyClick(lead.propertyId)}
                                className="text-blue-600 hover:text-blue-700 underline font-medium transition-colors"
                              >
                                {propertyData?.buildingName}
                              </button>
                              {propertyData?.propertyType && (
                                <div className="text-xs text-gray-500 capitalize">
                                  {propertyData.propertyType.replace("-", " ")}
                                </div>
                              )}
                            </>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusChange(
                                lead._id,
                                e.target.value,
                                lead.status
                              )
                            }
                            disabled={statusLoading[lead._id]}
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusDisplay.color} cursor-pointer disabled:opacity-50 transition-colors`}
                          >
                            <option value="new">New</option>
                            <option value="hold">On Hold</option>
                            <option value="converted">Converted</option>
                            <option value="rejected">Rejected</option>
                          </select>
                          {statusLoading[lead._id] && (
                            <RefreshCw className="inline-block ml-2 h-3 w-3 animate-spin" />
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {lead.assignedAgentId?.fullName || "Unassigned"}
                        </td>
                        {canAssignLeads && (
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              <select
                                className="block w-36 p-2 text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                value={selectedAgents[lead._id] || ""}
                                onChange={(e) =>
                                  handleAgentSelection(lead._id, e.target.value)
                                }
                                disabled={assignLoading[lead._id]}
                              >
                                <option value="">Select Agent</option>
                                {users.map((user) => (
                                  <option key={user.userId} value={user.userId}>
                                    {user.fullName}
                                  </option>
                                ))}
                              </select>
                              <button
                                onClick={() => handleAssignLead(lead._id)}
                                disabled={
                                  !selectedAgents[lead._id] ||
                                  assignLoading[lead._id]
                                }
                                className={`px-3 py-2 text-white rounded-md text-sm font-medium transition-colors ${
                                  !selectedAgents[lead._id] ||
                                  assignLoading[lead._id]
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-blue-600 hover:bg-blue-700"
                                }`}
                              >
                                {assignLoading[lead._id] ? (
                                  <RefreshCw className="h-4 w-4 animate-spin" />
                                ) : (
                                  "Assign"
                                )}
                              </button>
                            </div>
                          </td>
                        )}
                        <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                          <div className="truncate" title={lead.message}>
                            {lead.message || "No message"}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 min-w-[200px]">
                          {remarksEditing[lead._id] ? (
                            <div className="flex items-start gap-2">
                              <textarea
                                value={remarksValues[lead._id] || ""}
                                onChange={(e) =>
                                  setRemarksValues((prev) => ({
                                    ...prev,
                                    [lead._id]: e.target.value,
                                  }))
                                }
                                placeholder="Enter remarks..."
                                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                rows={2}
                                disabled={remarksLoading[lead._id]}
                              />
                              <div className="flex flex-col gap-1">
                                <button
                                  onClick={() => handleRemarksSave(lead._id)}
                                  disabled={remarksLoading[lead._id]}
                                  className="p-1 text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                  title="Save remarks"
                                >
                                  {remarksLoading[lead._id] ? (
                                    <RefreshCw className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <Save size={14} />
                                  )}
                                </button>
                                <button
                                  onClick={() => handleRemarksCancel(lead._id)}
                                  disabled={remarksLoading[lead._id]}
                                  className="p-1 text-gray-600 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 transition-colors"
                                  title="Cancel"
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start gap-2 group">
                              <div
                                className="flex-1 text-sm text-gray-700 break-words"
                                title={lead.remarks || "No remarks"}
                              >
                                {lead.remarks ? (
                                  <div className="whitespace-pre-wrap">
                                    {lead.remarks}
                                  </div>
                                ) : (
                                  <span className="text-gray-400 italic">
                                    No remarks
                                  </span>
                                )}
                              </div>
                              <button
                                onClick={() =>
                                  handleRemarksEdit(lead._id, lead.remarks)
                                }
                                className="opacity-0 group-hover:opacity-100 p-1 text-blue-600 hover:text-blue-700 transition-all"
                                title="Edit remarks"
                              >
                                <Edit size={14} />
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleOpenReplyModal(lead)}
                            className="flex items-center px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500 transition-colors"
                            title="Reply to Visitor"
                          >
                            <MessageSquare size={16} className="mr-1" />
                            Reply
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Reply Modal */}
        {replyingToLead && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md animate-scale-in">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Reply to Visitor</h3>
                <button
                  onClick={handleCloseReplyModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={replyLoading}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  Replying to:{" "}
                  <span className="font-medium">
                    {getVisitorData(replyingToLead.visitorId)?.fullName}
                  </span>
                </p>
                <p className="text-sm text-gray-600">
                  Property:{" "}
                  <span className="font-medium">
                    {getPropertyData(replyingToLead.propertyId)?.buildingName}
                  </span>
                </p>
              </div>

              <textarea
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                placeholder="Type your reply message..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                disabled={replyLoading}
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={handleCloseReplyModal}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  disabled={replyLoading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendReply}
                  disabled={replyLoading || !replyMessage.trim()}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {replyLoading && (
                    <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                  )}
                  <Send size={16} className="mr-2" />
                  {replyLoading ? "Sending..." : "Send Reply"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Pagination Footer */}
        <div className="bg-white rounded-lg shadow mt-6 px-4 py-4 border-t">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Showing {pageStart}-{pageEnd} of {totalItems} leads
              {paginationLoading && (
                <span className="ml-2 text-blue-600">
                  <RefreshCw className="inline animate-spin h-3 w-3" />
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Rows per page</span>
                <select
                  className="border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  value={pageSize}
                  onChange={(e) => handlePageSizeChange(e.target.value)}
                  disabled={paginationLoading}
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>

              <div className="flex items-center gap-1">
                <button
                  className="p-2 border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1 || paginationLoading}
                  title="Previous page (←)"
                  aria-label="Go to previous page"
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="flex items-center gap-1">
                  {getPageNumbers.map((pageNum, index) => (
                    <button
                      key={index}
                      onClick={() => handlePageClick(pageNum)}
                      disabled={pageNum === "..." || paginationLoading}
                      className={`px-3 py-1.5 text-sm rounded transition-colors ${
                        pageNum === currentPage
                          ? "bg-blue-600 text-white"
                          : pageNum === "..."
                          ? "cursor-default"
                          : paginationLoading
                          ? "opacity-50 cursor-not-allowed"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  className="p-2 border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages || paginationLoading}
                  title="Next page (→)"
                  aria-label="Go to next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes slide-in {
          from {
            transform: translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ManageLeads;