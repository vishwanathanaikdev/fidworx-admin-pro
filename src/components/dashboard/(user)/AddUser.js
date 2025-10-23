import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Upload, User, Building } from 'lucide-react';

const AddUser = () => {
  const [formData, setFormData] = useState({
    // User Data
    fullName: '',
    email: '',
    password: '',
    mobile: '',
    profileImage: '',
    isActive: true,
    isTerminated: false,
    
    // User Profile Data
    roleId: '',
    managerId: '', // Added for handler role
    pastCompanyName: '',
    pastCompanyLogo: '',
    rating: 0,
    completedLeadsCount: 0
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', content: '' });
  const [step, setStep] = useState(1); // 1 for user data, 2 for profile data
  const [roles, setRoles] = useState([]);
  const [managers, setManagers] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(false);
  const [loadingManagers, setLoadingManagers] = useState(false);

 // New code in src/components/dashboard/(user)/AddUser.js
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY; // Replace with your actual API key

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Fetch roles from API
  const fetchRoles = async () => {
    setLoadingRoles(true);
    try {
      const response = await fetch(`${baseUrl}/api/getRolesData`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        }
      });

      const result = await response.json();
      console.log('Roles fetched:', result);

      if (response.ok && result.success) {
        setRoles(result.data || []);
      } else {
        setMessage({ type: 'error', content: 'Failed to fetch roles' });
        // Fallback roles
        setRoles([
          { _id: 'temp-admin', roleName: 'admin', isVerified: true },
          { _id: 'temp-manager', roleName: 'manager', isVerified: true },
          { _id: 'temp-handler', roleName: 'handler', isVerified: true }
        ]);
      }
    } catch (error) {
      console.error('Error fetching roles:', error);
      setMessage({ type: 'error', content: 'Error fetching roles' });
      // Fallback roles
      setRoles([
        { _id: 'temp-admin', roleName: 'admin', isVerified: true },
        { _id: 'temp-manager', roleName: 'manager', isVerified: true },
        { _id: 'temp-handler', roleName: 'handler', isVerified: true }
      ]);
    } finally {
      setLoadingRoles(false);
    }
  };

  // Fetch managers (users with admin or manager roles)
  const fetchManagers = async () => {
    setLoadingManagers(true);
    try {
      // First, get admin and manager role IDs
      const adminRole = roles.find(role => role.roleName.toLowerCase() === 'admin');
      const managerRole = roles.find(role => role.roleName.toLowerCase() === 'manager');
      
      if (!adminRole && !managerRole) {
        setMessage({ type: 'error', content: 'No admin or manager roles found' });
        return;
      }

      // Fetch users with admin or manager roles
      const response = await fetch(`${baseUrl}/api/coreUsersProfileData?page=1&size=100`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        }
      });

      const result = await response.json();
      console.log('User profiles fetched:', result);

      if (response.ok && result.success) {
        const allProfiles = result.data || [];
        
        // Filter profiles that have admin or manager roles
        const managerProfiles = allProfiles.filter(profile => {
          return (adminRole && profile.roleId === adminRole._id) || 
                 (managerRole && profile.roleId === managerRole._id);
        });

        // Now fetch user details for these profiles
        const managerUsers = await Promise.all(
          managerProfiles.map(async (profile) => {
            try {
              const userResponse = await fetch(`${baseUrl}/api/getUsersDataWithId?Id=${profile.userId}`, {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                  'x-api-key': apiKey
                }
              });
              
              const userResult = await userResponse.json();
              if (userResult.success && userResult.data) {
                return {
                  _id: userResult.data._id,
                  fullName: userResult.data.fullName,
                  email: userResult.data.email,
                  role: roles.find(r => r._id === profile.roleId)?.roleName || 'Unknown'
                };
              }
              return null;
            } catch (error) {
              console.error('Error fetching user details:', error);
              return null;
            }
          })
        );

        const validManagers = managerUsers.filter(user => user !== null);
        setManagers(validManagers);
        
        if (validManagers.length === 0) {
          setMessage({ type: 'warning', content: 'No managers found. Please ensure admin/manager users exist.' });
        }
      } else {
        setMessage({ type: 'error', content: 'Failed to fetch user profiles' });
        // Fallback managers for demo
        setManagers([
          { _id: 'demo-admin-1', fullName: 'Demo Admin', email: 'admin@demo.com', role: 'admin' },
          { _id: 'demo-manager-1', fullName: 'Demo Manager', email: 'manager@demo.com', role: 'manager' }
        ]);
      }
    } catch (error) {
      console.error('Error fetching managers:', error);
      setMessage({ type: 'error', content: 'Error fetching managers' });
      // Fallback managers for demo
      setManagers([
        { _id: 'demo-admin-1', fullName: 'Demo Admin', email: 'admin@demo.com', role: 'admin' },
        { _id: 'demo-manager-1', fullName: 'Demo Manager', email: 'manager@demo.com', role: 'manager' }
      ]);
    } finally {
      setLoadingManagers(false);
    }
  };

  // Handle role change
  const handleRoleChange = async (e) => {
    const selectedRoleId = e.target.value;
    const selectedRole = roles.find(role => role._id === selectedRoleId);
    
    setFormData(prev => ({
      ...prev,
      roleId: selectedRoleId,
      managerId: '' // Reset managerId when role changes
    }));

    // If handler role is selected, fetch managers
    if (selectedRole && selectedRole.roleName.toLowerCase() === 'handler') {
      await fetchManagers();
    }
  };

  const validateUserData = () => {
    const { fullName, email, mobile } = formData;
    
    if (!fullName.trim()) {
      setMessage({ type: 'error', content: 'Full name is required' });
      return false;
    }
    
    if (!email.trim()) {
      setMessage({ type: 'error', content: 'Email is required' });
      return false;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage({ type: 'error', content: 'Please enter a valid email' });
      return false;
    }
    
    if (!mobile.trim()) {
      setMessage({ type: 'error', content: 'Mobile number is required' });
      return false;
    }
    
    if (!/^\d{10}$/.test(mobile)) {
      setMessage({ type: 'error', content: 'Please enter a valid 10-digit mobile number' });
      return false;
    }
    
    return true;
  };

  const validateProfileData = () => {
    const { roleId, managerId } = formData;
    
    if (!roleId) {
      setMessage({ type: 'error', content: 'Role selection is required' });
      return false;
    }

    // Check if selected role is handler
    const selectedRole = roles.find(role => role._id === roleId);
    if (selectedRole && selectedRole.roleName.toLowerCase() === 'handler') {
      if (!managerId) {
        setMessage({ type: 'error', content: 'Manager selection is required for handler role' });
        return false;
      }
    }
    
    return true;
  };

  const createUser = async () => {
    const userData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      mobile: formData.mobile.trim(),
      profileImage: formData.profileImage || undefined,
      isActive: formData.isActive,
      isTerminated: formData.isTerminated
    };

    try {
      const response = await fetch(`${baseUrl}/api/postUsersData`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        },
        body: JSON.stringify(userData)
      });

      const result = await response.json();
      console.log('User creation response:', result);

      if (!response.ok) {
        throw new Error(result.message || 'Failed to create user');
      }

      return result.data;
    } catch (error) {
      throw new Error(error.message || 'Network error occurred');
    }
  };

  const createUserProfile = async (userId) => {
    const profileData = {
      userId: userId.toString(),
      roleId: formData.roleId,
      rating: parseFloat(formData.rating) || 0,
      completedLeadsCount: parseInt(formData.completedLeadsCount) || 0
    };

    // Add managerId for handler role
    const selectedRole = roles.find(role => role._id === formData.roleId);
    if (selectedRole && selectedRole.roleName.toLowerCase() === 'handler' && formData.managerId) {
      profileData.managerId = formData.managerId;
    }

    // Add pastCompany only if at least one field is provided
    if (formData.pastCompanyName || formData.pastCompanyLogo) {
      profileData.pastCompany = {};
      if (formData.pastCompanyName) {
        profileData.pastCompany.name = formData.pastCompanyName.trim();
      }
      if (formData.pastCompanyLogo) {
        profileData.pastCompany.logo = formData.pastCompanyLogo.trim();
      }
    }

    console.log('Creating profile with data:', profileData);

    try {
      const response = await fetch(`${baseUrl}/api/postUsersProfileData`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        },
        body: JSON.stringify(profileData)
      });

      const result = await response.json();
      console.log('Profile creation response:', result);

      if (!response.ok) {
        throw new Error(result.message || 'Failed to create user profile');
      }

      return result.data;
    } catch (error) {
      throw new Error(error.message || 'Network error occurred');
    }
  };

  const handleNextStep = async () => {
    if (!validateUserData()) return;
    
    setStep(2);
    setMessage({ type: '', content: '' });
    
    // Fetch roles when moving to step 2
    if (roles.length === 0) {
      await fetchRoles();
    }
  };

  const handleSubmit = async () => {
    if (step === 1) {
      handleNextStep();
      return;
    }

    if (!validateProfileData()) return;

    setLoading(true);
    setMessage({ type: '', content: '' });

    try {
      // Step 1: Create user
      setMessage({ type: 'info', content: 'Creating user...' });
      const newUser = await createUser();
      
      // Step 2: Create user profile with the user ID
      setMessage({ type: 'info', content: 'Creating user profile...' });
      await createUserProfile(newUser._id);
      
      // Success
      setMessage({ 
        type: 'success', 
        content: `User "${formData.fullName}" has been successfully created with profile! User ID: ${newUser._id}` 
      });
      
      // Reset form
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          password: '',
          mobile: '',
          profileImage: '',
          isActive: true,
          isTerminated: false,
          roleId: '',
          managerId: '',
          pastCompanyName: '',
          pastCompanyLogo: '',
          rating: 0,
          completedLeadsCount: 0
        });
        setStep(1);
        setMessage({ type: '', content: '' });
        setManagers([]); // Reset managers list
      }, 3000);
      
    } catch (error) {
      setMessage({ type: 'error', content: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handlePrevious = () => {
    setStep(1);
    setMessage({ type: '', content: '' });
  };

  // Get selected role name for display
  const getSelectedRoleName = () => {
    const selectedRole = roles.find(role => role._id === formData.roleId);
    return selectedRole ? selectedRole.roleName.toLowerCase() : '';
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Add New User</h2>
        
        {/* Step Indicator */}
        <div className="flex items-center mb-4">
          <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}>
              <User size={16} />
            </div>
            <span className="ml-2 font-medium">User Info</span>
          </div>
          
          <div className={`mx-4 h-1 w-16 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          
          <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}>
              <Building size={16} />
            </div>
            <span className="ml-2 font-medium">Profile Info</span>
          </div>
        </div>
      </div>

      {/* Message Display */}
      {message.content && (
        <div className={`mb-4 p-4 rounded-lg flex items-center ${
          message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' :
          message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' :
          message.type === 'warning' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
          'bg-blue-50 text-blue-700 border border-blue-200'
        }`}>
          {message.type === 'success' ? <CheckCircle size={20} /> : 
           <AlertCircle size={20} />}
          <span className="ml-2">{message.content}</span>
        </div>
      )}

      <div className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Basic Information</h3>
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter full name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter email address"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter password"
                minLength="3"
                required
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter 10-digit mobile number"
                pattern="[0-9]{10}"
                required
              />
            </div>

            {/* Profile Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Profile Image URL (Optional)
              </label>
              <input
                type="url"
                name="profileImage"
                value={formData.profileImage}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter profile image URL"
              />
            </div>

            {/* Status Toggles */}
            <div className="flex space-x-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isActive"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="isActive" className="ml-2 text-sm font-medium text-gray-700">
                  Active User
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isTerminated"
                  id="isTerminated"
                  checked={formData.isTerminated}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
                />
                <label htmlFor="isTerminated" className="ml-2 text-sm font-medium text-gray-700">
                  Terminated
                </label>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Profile Information</h3>
            
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role * {loadingRoles && <span className="text-blue-500">(Loading roles...)</span>}
              </label>
              <select
                name="roleId"
                value={formData.roleId}
                onChange={handleRoleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={loadingRoles}
              >
                <option value="">Select a role</option>
                {roles.map((role) => (
                  <option key={role._id} value={role._id}>
                    {role.roleName.charAt(0).toUpperCase() + role.roleName.slice(1)}
                    {!role.isVerified && ' (Unverified)'}
                  </option>
                ))}
              </select>
              {roles.length === 0 && !loadingRoles && (
                <p className="text-sm text-red-600 mt-1">
                  No roles available. Please contact administrator.
                </p>
              )}
            </div>

            {/* Manager Selection - Only show for handler role */}
            {getSelectedRoleName() === 'handler' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assign Manager * {loadingManagers && <span className="text-blue-500">(Loading managers...)</span>}
                </label>
                <select
                  name="managerId"
                  value={formData.managerId}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  disabled={loadingManagers}
                >
                  <option value="">Select a manager</option>
                  {managers.map((manager) => (
                    <option key={manager._id} value={manager._id}>
                      {manager.fullName} ({manager.role}) - {manager.email}
                    </option>
                  ))}
                </select>
                {managers.length === 0 && !loadingManagers && (
                  <p className="text-sm text-red-600 mt-1">
                    No managers available. Please ensure admin/manager users exist.
                  </p>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Handlers must be assigned to a manager (admin or manager role)
                </p>
              </div>
            )}

            {/* Past Company Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Past Company Name (Optional)
              </label>
              <input
                type="text"
                name="pastCompanyName"
                value={formData.pastCompanyName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter past company name"
              />
            </div>

            {/* Past Company Logo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Past Company Logo URL (Optional)
              </label>
              <input
                type="url"
                name="pastCompanyLogo"
                value={formData.pastCompanyLogo}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter company logo URL"
              />
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rating (0-5)
              </label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                min="0"
                max="5"
                step="0.1"
                placeholder="Enter rating"
              />
            </div>

            {/* Completed Leads Count */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Completed Leads Count
              </label>
              <input
                type="number"
                name="completedLeadsCount"
                value={formData.completedLeadsCount}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                min="0"
                placeholder="Enter completed leads count"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between pt-4">
          {step === 2 && (
            <button
              type="button"
              onClick={handlePrevious}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-gray-500"
            >
              Previous
            </button>
          )}
          
          <div className={step === 1 ? 'ml-auto' : ''}>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className={`px-6 py-2 text-white rounded-lg focus:ring-2 focus:ring-blue-500 ${
                loading
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loading ? 'Processing...' : step === 1 ? 'Next' : 'Create User'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddUser;