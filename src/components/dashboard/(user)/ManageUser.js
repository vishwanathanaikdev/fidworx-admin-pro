import React, { useState, useEffect } from 'react';
import { Eye, Edit2, UserX, Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const ManageUser = ({ onViewUser, onEditUser }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [page, setPage] = useState(1);
  const [size] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [roleCache, setRoleCache] = useState({});

  // Use backend API URL from environment variable, remove trailing slash
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

  const showMessage = (type, content) => {
    setMessageType(type);
    setMessage(content);
    setTimeout(() => setMessage(''), 3000);
  };

  const fetchAllRoles = async () => {
    try {
      const response = await fetch(`${baseUrl}/api/getRolesData?authkey=${apiKey}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      if (response.ok && result.success) {
        const newRoleCache = result.data.reduce((acc, role) => {
          acc[role._id] = role;
          return acc;
        }, {});
        setRoleCache(newRoleCache);
        return newRoleCache;
      }
      return {};
    } catch (error) {
      console.error('Error fetching roles:', error);
      return {};
    }
  };

  const fetchUsers = async (currentRoles) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
        ...(search && { search })
      });

      const response = await fetch(`${baseUrl}/api/getMasterUsersData?${params}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey }
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const usersData = result.data || [];
        const usersWithRoles = usersData.map(user => {
          const roleData = currentRoles[user.roleId] || { roleName: 'No Role' };
          return { ...user, roleData };
        });

        setUsers(usersWithRoles);
        setTotal(result.total || 0);
      } else {
        showMessage('error', result.message || 'Failed to fetch users');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      showMessage('error', 'Error fetching users');
    } finally {
      setLoading(false);
      setInitializing(false);
    }
  };

  const loadData = async () => {
    const roles = await fetchAllRoles();
    await fetchUsers(roles);
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      loadData();
    }, 500);
    return () => clearTimeout(delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, page, size]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleViewUser = (user) => { if (onViewUser) onViewUser(user); };
  const handleEditUser = (user) => { if (onEditUser) onEditUser(user); };

  const handleDeactivateUser = async (user) => {
    if (!confirm(`Are you sure you want to ${user.userId?.isActive ? 'deactivate' : 'activate'} ${user.userId?.fullName}?`)) return;

    try {
      const response = await fetch(`${baseUrl}/api/putUsersDataWithId`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
        body: JSON.stringify({
          userId: user.userId._id,
          updateData: { isActive: !user.userId.isActive }
        })
      });

      if (response.ok) {
        showMessage('success', `User ${user.userId.isActive ? 'deactivated' : 'activated'} successfully`);
        fetchUsers(roleCache);
      } else {
        const result = await response.json();
        showMessage('error', result.message || 'Failed to update user status');
      }
    } catch (error) {
      console.error('Error updating user status:', error);
      showMessage('error', 'Error updating user status');
    }
  };

  // Pagination
  const totalPages = Math.max(1, Math.ceil(total / size));
  const startRecord = total === 0 ? 0 : (page - 1) * size + 1;
  const endRecord = Math.min(page * size, total);

  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) {
      range.push(i);
    }

    if (page - delta > 2) {
      rangeWithDots.push(1, '...');
    } else if (totalPages > 1) {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (page + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    if (totalPages === 1) return [1];

    return Array.from(new Set(rangeWithDots));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  if (initializing) {
    return (
      <div className="p-8 text-center">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <div className="ml-2 text-gray-500">Loading users...</div>
        </div>
      </div>
    );
  }

  return (
    // layout: full viewport, header fixed, content scrolls, footer sticky
    <div className="h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto h-full flex flex-col p-6 pb-28">
        {/* --- TOP HEADER (fixed area, not part of scrollable content) --- */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Manage Users</h1>

          {message && (
            <div className={`mb-4 p-3 rounded ${messageType === 'success' ? 'bg-green-100 text-green-700' :
              messageType === 'error' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'}`}>
              {message}
            </div>
          )}

          <div className="mb-6 flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="text-sm text-gray-600 ml-4">
              {total > 0 ? <>Showing {startRecord} to {endRecord} of {total} users</> : 'No users found'}
            </div>
          </div>
        </div>

        {/* --- SCROLLABLE REGION: only this area scrolls --- */}
        <div className="flex-1 overflow-auto">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {loading ? (
              <div className="p-8 text-center">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  <div className="ml-2 text-gray-500">Loading users...</div>
                </div>
              </div>
            ) : users.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-gray-500">{search ? 'No users found matching your search' : 'No users found'}</div>
              </div>
            ) : (
              // NOTE: this container is inside the scrolling region, so the thead will be sticky relative to it
              <div className="min-w-full">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    {/* sticky thead: top-0 relative to the scroll parent above */}
                    <thead className="bg-gray-50 sticky top-0 z-40">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-white">User</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-white">Contact</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-white">Role</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-white">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-white">Rating</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-white">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map(user => (
                        <tr key={user._id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
                                {user.userId?.profileImage ? (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={user.userId.profileImage}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                      if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                                    }}
                                  />
                                ) : null}
                                <span className={`text-sm font-medium text-blue-600 ${user.userId?.profileImage ? 'hidden' : ''}`}>
                                  {user.userId?.fullName?.charAt(0).toUpperCase() || 'U'}
                                </span>
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{user.userId?.fullName || 'N/A'}</div>
                                <div className="text-sm text-gray-500">{user.pastCompany?.name || 'No company'}</div>
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{user.userId?.email || 'N/A'}</div>
                            <div className="text-sm text-gray-500">{user.userId?.mobile || 'N/A'}</div>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              user.roleData?.roleName === 'admin' ? 'bg-purple-100 text-purple-800' :
                              user.roleData?.roleName === 'manager' ? 'bg-blue-100 text-blue-800' :
                              user.roleData?.roleName === 'handler' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {user.roleData?.roleName ? user.roleData.roleName.charAt(0).toUpperCase() + user.roleData.roleName.slice(1) : 'No Role'}
                            </span>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${user.userId?.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {user.userId?.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                            <div className="flex items-center">
                              <span className="mr-1">{user.rating || 0}/5</span>
                              <div className="flex">
                                {[1,2,3,4,5].map(star => (
                                  <svg key={star} className={`h-3 w-3 ${star <= (user.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button onClick={() => handleViewUser(user)} className="text-blue-600 hover:text-blue-900 p-1 rounded" title="View Details"><Eye size={16} /></button>
                              <button onClick={() => handleEditUser(user)} className="text-green-600 hover:text-green-900 p-1 rounded" title="Edit User"><Edit2 size={16} /></button>
                              <button onClick={() => handleDeactivateUser(user)} className={`p-1 rounded ${user.userId?.isActive ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}`} title={user.userId?.isActive ? 'Deactivate' : 'Activate'}><UserX size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- BOTTOM PAGINATION FOOTER (sticky) --- */}
        {totalPages > 1 && (
          <div className="flex-shrink-0 sticky bottom-0 z-40 bg-white border-t mt-6">
            <div className="max-w-7xl mx-auto px-3 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="text-sm text-gray-600">
                Showing {startRecord === 0 ? 0 : startRecord} to {endRecord} of {total} results
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => handlePageChange(1)} disabled={page === 1} className="p-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed" title="First Page"><ChevronsLeft size={16} /></button>
                <button onClick={() => handlePageChange(page - 1)} disabled={page === 1} className="p-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed" title="Previous Page"><ChevronLeft size={16} /></button>

                <div className="flex items-center space-x-1">
                  {getPageNumbers().map((pageNum, index) => (
                    <React.Fragment key={index}>
                      {pageNum === '...' ? (
                        <span className="px-3 py-2 text-gray-500">...</span>
                      ) : (
                        <button onClick={() => handlePageChange(pageNum)} className={`px-3 py-2 border rounded ${page === pageNum ? 'bg-blue-500 text-white border-blue-500' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                          {pageNum}
                        </button>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <button onClick={() => handlePageChange(page + 1)} disabled={page === totalPages} className="p-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed" title="Next Page"><ChevronRight size={16} /></button>
                <button onClick={() => handlePageChange(totalPages)} disabled={page === totalPages} className="p-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed" title="Last Page"><ChevronsRight size={16} /></button>
              </div>
            </div>
            <div className="md:hidden text-center text-sm text-gray-500 py-1">Page {page} of {totalPages}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUser;
