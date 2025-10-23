import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  User,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";

const VisitUser = () => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const showMessage = (type, content) => {
    setMessageType(type);
    setMessage(content);
    setTimeout(() => setMessage(""), 3000);
  };

  // Fetch visitors data
  const fetchVisitors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
        ...(search && { search }),
      });

      const response = await fetch(
        `${baseUrl}/api/coreVisitUsersData?${params}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setVisitors(result.data || []);
        setTotal(result.total || 0);
      } else {
        showMessage("error", result.message || "Failed to fetch visitors");
        setVisitors([]);
        setTotal(0);
      }
    } catch (error) {
      console.error("Error fetching visitors:", error);
      showMessage("error", "Error fetching visitors");
      setVisitors([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, size, search]);

  // Handle search
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  // Handle page size change
  const handlePageSizeChange = (e) => {
    setSize(parseInt(e.target.value));
    setPage(1);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / size)),
    [total, size]
  );

  // visiblePages logic (same approach as ManageProperty)
  const visiblePages = useMemo(() => {
    const maxToShow = 7;
    let start = Math.max(1, page - 3);
    let end = Math.min(totalPages, start + maxToShow - 1);
    start = Math.max(1, end - maxToShow + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [page, totalPages]);

  const startRecord = total === 0 ? 0 : (page - 1) * size + 1;
  const endRecord = Math.min(page * size, total);

  return (
    // full viewport height, column layout
    <div className="h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto h-full flex flex-col p-6">
        {/* HEADER (fixed) */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">
            Visit Users
          </h1>

          {/* Message */}
          {message && (
            <div
              role="status"
              aria-live="polite"
              className={`mb-4 p-3 rounded-lg text-sm ${
                messageType === "success"
                  ? "bg-green-50 text-green-800 border border-green-100"
                  : messageType === "error"
                  ? "bg-red-50 text-red-800 border border-red-100"
                  : "bg-blue-50 text-blue-800 border border-blue-100"
              }`}
            >
              {message}
            </div>
          )}

          {/* Controls */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search visitors..."
                value={search}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:border-sky-500 focus:outline-none transition-colors shadow-sm bg-white"
                aria-label="Search visitors"
              />
            </div>

            {/* Page Size Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Rows per page</label>
              <select
                value={size}
                onChange={handlePageSizeChange}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:border-sky-500 focus:outline-none transition-colors bg-white"
                aria-label="Rows per page"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>
        </div>

        {/* MAIN SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-auto">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {loading ? (
              <div className="p-8 text-center">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
                  <div className="ml-2 text-gray-500">Loading visitors...</div>
                </div>
              </div>
            ) : visitors.length === 0 ? (
              <div className="p-8 text-center">
                <User className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <div className="text-gray-500">
                  {search
                    ? `No visitors found matching "${search}"`
                    : "No visitors found"}
                </div>
              </div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden md:block relative overflow-x-auto">
                  {/* Make thead sticky relative to this scrolling ancestor */}
                  <table className="w-full border-collapse">
                    <thead
                      className="sticky top-0 z-30 bg-white/95 backdrop-blur-[2px] shadow-sm"
                      aria-hidden={false}
                    >
                      <tr className="border-b border-gray-200 sticky top-0">
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ">
                          Visitor
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          City
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Visit Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {visitors.map((visitor, index) => (
                        <tr
                          key={visitor._id || index}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-10 w-10 bg-sky-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-sky-600">
                                  {visitor.fullName?.charAt(0).toUpperCase() ||
                                    "V"}
                                </span>
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">
                                  {visitor.fullName || "N/A"}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {visitor.city || "N/A"}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              <div className="flex items-center mb-1">
                                <Mail className="h-3 w-3 text-gray-400 mr-2" />
                                {visitor.email || "N/A"}
                              </div>
                              <div className="flex items-center">
                                <Phone className="h-3 w-3 text-gray-400 mr-2" />
                                {visitor.mobile || "N/A"}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-sm text-gray-500">
                              <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                              {visitor.createdAt
                                ? formatDate(visitor.createdAt)
                                : "N/A"}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="md:hidden">
                  {visitors.map((visitor, index) => (
                    <div
                      key={visitor._id || index}
                      className="p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="h-10 w-10 bg-sky-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-sky-600">
                            {visitor.fullName?.charAt(0).toUpperCase() || "V"}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 mb-2">
                            {visitor.fullName || "N/A"}
                          </div>
                          <div className="text-sm text-gray-600 mb-1">
                            {visitor.city || "N/A"}
                          </div>
                          <div className="flex items-center text-sm text-gray-500 mb-1">
                            <Mail className="h-3 w-3 mr-1" />
                            <span className="truncate">
                              {visitor.email || "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center text-sm text-gray-500 mb-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {visitor.mobile || "N/A"}
                          </div>
                          <div className="flex items-center text-xs text-gray-400">
                            <Calendar className="h-3 w-3 mr-1" />
                            {visitor.createdAt
                              ? formatDate(visitor.createdAt)
                              : "N/A"}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Pagination footer (same style/behavior as ManageProperty) - stays at bottom */}
        {totalPages > 1 && (
          <div className="flex-shrink-0 p-3 border-t text-sm text-gray-700 flex flex-col md:flex-row items-center justify-between gap-3 sticky bottom-0 bg-white z-10 mt-4">
            <div>
              Total: {total} | Showing {startRecord === 0 ? 0 : startRecord}-
              {endRecord} of {total}
            </div>

            <div className="flex items-center gap-1">
              <button
                className="px-2 py-1 border rounded disabled:opacity-50"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Prev
              </button>

              {/* First page shortcut if needed */}
              {visiblePages.length > 0 && visiblePages[0] > 1 && (
                <>
                  <button
                    className={`px-2 py-1 border rounded ${
                      page === 1 ? "bg-gray-200" : ""
                    }`}
                    onClick={() => setPage(1)}
                  >
                    1
                  </button>
                  <span className="px-2">…</span>
                </>
              )}

              {/* Visible pages */}
              {visiblePages.map((pNum) => (
                <button
                  key={pNum}
                  className={`px-2 py-1 border rounded ${
                    page === pNum ? "bg-gray-200" : ""
                  }`}
                  onClick={() => setPage(pNum)}
                >
                  {pNum}
                </button>
              ))}

              {/* Last page shortcut if needed */}
              {visiblePages[visiblePages.length - 1] < totalPages && (
                <>
                  <span className="px-2">…</span>
                  <button
                    className={`px-2 py-1 border rounded ${
                      page === totalPages ? "bg-gray-200" : ""
                    }`}
                    onClick={() => setPage(totalPages)}
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                className="px-2 py-1 border rounded disabled:opacity-50"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisitUser;
