"use client"
import React, { useState, useEffect } from 'react'
import { ArrowLeft, User, Mail, Phone, Calendar, Building, Star, RefreshCw, Save, Edit, Eye } from 'lucide-react'

const UsersDetails = ({ userId, mode, onBack }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editMode, setEditMode] = useState(mode === 'edit')
  const [editFormData, setEditFormData] = useState({})
  const [editLoading, setEditLoading] = useState(false)

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  
  // For demonstration purposes - replace with your actual API key
  // In a real Next.js app, you would use: process.env.NEXT_PUBLIC_API_AUTH_KEY
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY

  // Show message helper
  const showMessage = (type, message) => {
    if (type === 'success') {
      setSuccess(message)
      setError('')
    } else {
      setError(message)
      setSuccess('')
    }
    setTimeout(() => {
      setSuccess('')
      setError('')
    }, 5000)
  }

  // Fetch role data by roleId
  const fetchRoleData = async (roleId) => {
    try {
      const response = await fetch(`${baseUrl}/api/getRoleDataWithId?authkey=${apiKey}&RoleID=${roleId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      const result = await response.json()
      
      if (response.ok && result.success) {
        return result.data
      } else {
        console.error('Failed to fetch role:', result.message)
        return { roleName: 'Unknown' }
      }
    } catch (error) {
      console.error('Error fetching role:', error)
      return { roleName: 'Unknown' }
    }
  }

  // Fetch user details
  const fetchUserDetails = async (id) => {
    if (!id) return
    
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(`${baseUrl}/api/getMasterUsersData?page=1&size=1000`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        }
      })

      const result = await response.json()
      
      if (response.ok && result.success) {
        const usersData = result.data || []
        const userData = usersData.find(u => u._id === id)
        
        if (userData) {
          // Fetch role data if available
          let roleData = { roleName: 'No Role' }
          if (userData.roleId) {
            roleData = await fetchRoleData(userData.roleId)
          }
          
          const completeUser = { ...userData, roleData }
          setUser(completeUser)
          
          // Initialize edit form data
          setEditFormData({
            fullName: userData.userId?.fullName || '',
            email: userData.userId?.email || '',
            mobile: userData.userId?.mobile || '',
            profileImage: userData.userId?.profileImage || '',
            isActive: userData.userId?.isActive || false,
            pastCompanyName: userData.pastCompany?.name || '',
            pastCompanyLogo: userData.pastCompany?.logo || '',
            rating: userData.rating || 0,
            completedLeadsCount: userData.completedLeadsCount || 0
          })
        } else {
          setError('User not found')
        }
      } else {
        setError('Failed to fetch user details')
      }
    } catch (err) {
      console.error('Error fetching user details:', err)
      setError('Failed to fetch user details')
    } finally {
      setLoading(false)
    }
  }

  // Save user changes
  const handleSaveUser = async () => {
    setEditLoading(true)
    try {
      // Update user data (excluding email, rating, and completedLeadsCount)
      const userData = {
        fullName: editFormData.fullName,
        // email: editFormData.email, // REMOVED - email is non-editable
        mobile: editFormData.mobile,
        profileImage: editFormData.profileImage,
        isActive: editFormData.isActive
      }

      const userResponse = await fetch(`${baseUrl}/api/putUsersDataWithId`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        },
        body: JSON.stringify({
          userId: user.userId._id,
          updateData: userData
        })
      })

      // Update profile data (excluding rating and completedLeadsCount)
      const profileData = {
        pastCompany: {
          name: editFormData.pastCompanyName,
          logo: editFormData.pastCompanyLogo
        }
        // rating: parseFloat(editFormData.rating) || 0, // REMOVED - rating is non-editable
        // completedLeadsCount: parseInt(editFormData.completedLeadsCount) || 0 // REMOVED - leads count is non-editable
      }

      const profileResponse = await fetch(`${baseUrl}/api/putUsersProfileDataWithUserId`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        },
        body: JSON.stringify({
          userId: user.userId._id,
          updateData: profileData
        })
      })

      if (userResponse.ok && profileResponse.ok) {
        showMessage('success', 'User updated successfully!')
        setEditMode(false)
        // Refresh user data
        await fetchUserDetails(userId)
      } else {
        const userResult = await userResponse.json()
        const profileResult = await profileResponse.json()
        showMessage('error', userResult.message || profileResult.message || 'Failed to update user')
      }
    } catch (error) {
      console.error('Error updating user:', error)
      showMessage('error', 'Error updating user')
    } finally {
      setEditLoading(false)
    }
  }

  useEffect(() => {
    if (userId) {
      fetchUserDetails(userId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId])  

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <RefreshCw className="animate-spin mx-auto h-8 w-8 text-blue-500 mb-4" />
            <div className="text-gray-500">Loading user details...</div>
          </div>
        </div>
      </div>
    )
  }

  if (error && !user) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-4 flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Users
          </button>
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-red-500 mb-4">{error}</div>
            <button
              onClick={() => fetchUserDetails(userId)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-4 flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Users
          </button>
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-gray-500">No user selected</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Users
          </button>
          <div className="flex items-center space-x-3">
            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Edit size={16} className="mr-2" />
                Edit User
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveUser}
                  disabled={editLoading}
                  className={`flex items-center px-4 py-2 text-white rounded-lg ${
                    editLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  <Save size={16} className="mr-2" />
                  {editLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
            <button
              onClick={() => fetchUserDetails(userId)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RefreshCw size={16} className="mr-2" />
              Refresh
            </button>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
            <div className="text-red-700">{error}</div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
            <div className="text-green-700">{success}</div>
          </div>
        )}

        {/* User Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start space-x-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {editMode ? (
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    {editFormData.profileImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img 
                        src={editFormData.profileImage} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          if (e.target.nextSibling) {
                            e.target.nextSibling.style.display = 'flex'
                          }
                        }}
                      />
                    ) : null}
                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                      {editFormData.fullName ? editFormData.fullName.charAt(0).toUpperCase() : 'U'}
                    </div>
                  </div>
                ) : user.userId?.profileImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img 
                    src={user.userId.profileImage} 
                    alt="Profile" 
                    className="w-20 h-20 rounded-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      if (e.target.nextSibling) {
                        e.target.nextSibling.style.display = 'flex'
                      }
                    }}
                  />
                ) : (
                  user.userId?.fullName?.charAt(0).toUpperCase() || 'U'
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1">
              {editMode ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={editFormData.fullName}
                      onChange={(e) => setEditFormData({...editFormData, fullName: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* EMAIL - Read-only in edit mode */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email 
                        <span className="text-xs text-gray-500 ml-1">(Read-only)</span>
                      </label>
                      <div className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-600">
                        {editFormData.email || 'N/A'}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
                      <input
                        type="tel"
                        value={editFormData.mobile}
                        onChange={(e) => setEditFormData({...editFormData, mobile: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={editFormData.isActive}
                        onChange={(e) => setEditFormData({...editFormData, isActive: e.target.checked})}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Active User</span>
                    </label>
                  </div>
                </div>
              ) : (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                    {user.userId?.fullName || 'Unknown User'}
                    <span className={`ml-3 inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.userId?.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.userId?.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </h1>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Mail size={16} className="mr-2 text-blue-500" />
                      <span>{user.userId?.email || 'N/A'}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <Phone size={16} className="mr-2 text-green-500" />
                      <span>{user.userId?.mobile || 'N/A'}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <User size={16} className="mr-2 text-purple-500" />
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.roleData?.roleName === 'admin' ? 'bg-purple-100 text-purple-800' :
                        user.roleData?.roleName === 'manager' ? 'bg-blue-100 text-blue-800' :
                        user.roleData?.roleName === 'handler' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {user.roleData?.roleName || 'No Role'}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <Building size={16} className="mr-2 text-orange-500" />
                      <span>{user.pastCompany?.name || 'No company'}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center">
                      <Star size={16} className="mr-1 text-yellow-500" />
                      <span className="font-medium">{user.rating || 0}/5 Rating</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-500 rounded mr-1"></div>
                      <span className="font-medium">{user.completedLeadsCount || 0} Completed Leads</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Additional Details */}
        {editMode ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Professional Details */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Professional Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Past Company</label>
                  <input
                    type="text"
                    value={editFormData.pastCompanyName}
                    onChange={(e) => setEditFormData({...editFormData, pastCompanyName: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Logo URL</label>
                  <input
                    type="url"
                    value={editFormData.pastCompanyLogo}
                    onChange={(e) => setEditFormData({...editFormData, pastCompanyLogo: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                  <input
                    type="url"
                    value={editFormData.profileImage}
                    onChange={(e) => setEditFormData({...editFormData, profileImage: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Performance Metrics - Read-only in edit mode */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Performance Metrics 
                <span className="text-xs text-gray-500 ml-1">(Read-only)</span>
              </h2>
              <div className="space-y-4">
                {/* RATING - Read-only in edit mode */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rating (0-5)
                    <span className="text-xs text-gray-500 ml-1">(Read-only)</span>
                  </label>
                  <div className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex items-center">
                      <div className="flex mr-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={`${
                              star <= (editFormData.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-gray-600 font-medium">{editFormData.rating || 0}/5</span>
                    </div>
                  </div>
                </div>
                {/* COMPLETED LEADS - Read-only in edit mode */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Completed Leads
                    <span className="text-xs text-gray-500 ml-1">(Read-only)</span>
                  </label>
                  <div className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 font-medium text-2xl">
                    {editFormData.completedLeadsCount || 0}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Professional Details */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Professional Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Past Company</label>
                  <div className="flex items-center mt-1">
                    {user.pastCompany?.logo && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img 
                        src={user.pastCompany.logo} 
                        alt="Company Logo" 
                        className="w-6 h-6 object-contain mr-2"
                        onError={(e) => { e.target.style.display = 'none' }}
                      />
                    )}
                    <span className="text-gray-900">{user.pastCompany?.name || 'N/A'}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Role</label>
                  <span className={`mt-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.roleData?.roleName === 'admin' ? 'bg-purple-100 text-purple-800' :
                    user.roleData?.roleName === 'manager' ? 'bg-blue-100 text-blue-800' :
                    user.roleData?.roleName === 'handler' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {user.roleData?.roleName || 'No Role'}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Account Created</label>
                  <div className="mt-1 flex items-center text-gray-900">
                    <Calendar size={16} className="mr-2 text-gray-500" />
                    {formatDate(user.createdAt)}
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Performance Metrics</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Rating</label>
                  <div className="mt-1 flex items-center">
                    <div className="flex mr-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          className={`${
                            star <= (user.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-900 font-medium">{user.rating || 0}/5</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Completed Leads</label>
                  <div className="mt-1 text-gray-900 font-medium text-2xl">
                    {user.completedLeadsCount || 0}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UsersDetails