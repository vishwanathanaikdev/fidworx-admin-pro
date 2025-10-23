import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Save, X, Check, Users, Shield, Settings, AlertCircle, RefreshCw, CheckCircle, Eye, EyeOff } from 'lucide-react';

const RoleMenuEditor = ({ onMenuDataChange }) => {
  const [roles, setRoles] = useState([]);
  const [menus, setMenus] = useState([]);
  const [editingRole, setEditingRole] = useState(null);
  const [editingMenus, setEditingMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const API_CONFIG = {
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
    authKey: process.env.NEXT_PUBLIC_API_AUTH_KEY,
    apiKey: process.env.NEXT_PUBLIC_API_AUTH_KEY
  };

  const availableMenus = [
    { menu: "Dashboard", subMenu: [], category: "Core" },
    { menu: "Leads", subMenu: ["Manage Leads", "Assign Leads"], category: "CRM" },
    { menu: "Property", subMenu: ["Add Property", "Manage Property"], category: "Management" },
    { menu: "Users", subMenu: ["Add User", "Manage User"], category: "Administration" },
    { menu: "Visitors", subMenu: ["Add Visitors","Manage Visitors"], category: "Tracking" },
    { menu: "Profile", subMenu: [], category: "Account" },
    { menu: "Role", subMenu: [], category: "Administration" }
  ];

  const getRoleIcon = (roleName) => {
    switch (roleName.toLowerCase()) {
      case 'admin': return <Shield className="w-4 h-4 text-red-600" />;
      case 'manager': return <Users className="w-4 h-4 text-blue-600" />;
      case 'handler': return <Settings className="w-4 h-4 text-green-600" />;
      default: return <Users className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRoleBadgeColor = (roleName) => {
    switch (roleName.toLowerCase()) {
      case 'admin': return 'bg-red-100 text-red-800 border-red-200';
      case 'manager': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'handler': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const fetchRoles = async () => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/getRolesData?authkey=${API_CONFIG.authKey}`, {
      headers: { 'x-api-key': API_CONFIG.apiKey }
    });
    if (!response.ok) throw new Error('Failed to fetch roles');
    return response.json();
  };

  const fetchMenus = async () => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/coreMenuData?authkey=${API_CONFIG.authKey}`, {
      headers: { 'x-api-key': API_CONFIG.apiKey }
    });
    if (!response.ok) throw new Error('Failed to fetch menus');
    return response.json();
  };

  const updateMenus = async (menuId, updatedMenus) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/putMenuDataWithId?id=${menuId}&authkey=${API_CONFIG.authKey}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-api-key': API_CONFIG.apiKey },
      body: JSON.stringify({ menus: updatedMenus })
    });
    if (!response.ok) throw new Error('Failed to update menus');
    return response.json();
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [rolesResponse, menusResponse] = await Promise.all([fetchRoles(), fetchMenus()]);
        if (rolesResponse.success) setRoles(rolesResponse.data);
        else throw new Error(rolesResponse.message || 'Failed to process roles');
        if (menusResponse.success) setMenus(menusResponse.data);
        else throw new Error(menusResponse.message || 'Failed to process menus');
      } catch (err) {
        setError(err.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  const getRoleMenus = (menuId) => menus.find(m => m._id === menuId)?.menus || [];
  const startEditing = (role) => {
    setEditingRole(role._id);
    setEditingMenus([...getRoleMenus(role.menuId)]);
    setError(null);
    setSuccessMessage('');
  };
  const cancelEditing = () => {
    setEditingRole(null);
    setEditingMenus([]);
  };

  const toggleMenu = (menuName) => {
    const menuIndex = editingMenus.findIndex(m => m.menu === menuName);
    if (menuIndex > -1) {
      setEditingMenus(editingMenus.filter(m => m.menu !== menuName));
    } else {
      const availableMenu = availableMenus.find(m => m.menu === menuName);
      setEditingMenus([...editingMenus, { menu: menuName, subMenu: availableMenu?.subMenu || [] }]);
    }
  };

  const toggleSubMenu = (menuName, subMenuName) => {
    setEditingMenus(menus => menus.map(menu => {
      if (menu.menu === menuName) {
        const subMenu = menu.subMenu.includes(subMenuName)
          ? menu.subMenu.filter(sm => sm !== subMenuName)
          : [...menu.subMenu, subMenuName];
        return { ...menu, subMenu };
      }
      return menu;
    }));
  };

  const saveChanges = async () => {
    setSaving(true);
    setError(null);
    try {
      const role = roles.find(r => r._id === editingRole);
      if (!role) throw new Error('Role not found');
      
      const response = await updateMenus(role.menuId, editingMenus);
      if (!response.success) throw new Error(response.message || 'Failed to save changes');

      const updatedMenusData = menus.map(menu => menu._id === role.menuId ? response.data : menu);
      setMenus(updatedMenusData);
      
      const currentUserRoleName = Cookies.get('role');
      if (currentUserRoleName && currentUserRoleName.toLowerCase() === role.roleName.toLowerCase()) {
        if (onMenuDataChange) {
            onMenuDataChange(response.data);
        }
      }

      setEditingRole(null);
      setSuccessMessage(`${role.roleName} permissions updated successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const isMenuSelected = (menuName) => editingMenus.some(m => m.menu === menuName);
  const isSubMenuSelected = (menuName, subMenuName) => editingMenus.find(m => m.menu === menuName)?.subMenu.includes(subMenuName) || false;
  const hasMenuAccess = (role, menuName) => getRoleMenus(role.menuId).some(m => m.menu === menuName);
  const getSubMenuAccess = (role, menuName) => getRoleMenus(role.menuId).find(m => m.menu === menuName)?.subMenu || [];

  if (loading) return <div>Loading permissions...</div>;
  if (error && !roles.length) return <div>Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Role & Permission Management</h1>
        {successMessage && <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">{successMessage}</div>}
        {error && <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg">{error}</div>}

        <Card className="shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Module</th>
                    {roles.map(role => (
                      <th key={role._id} className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">
                        <div className="flex flex-col items-center space-y-2">
                            <span>{role.roleName}</span>
                            {editingRole === role._id ? (
                                <div className="flex space-x-1">
                                    <Button onClick={saveChanges} disabled={saving} size="sm"><Save className="w-3 h-3 mr-1"/>{saving ? '...' : 'Save'}</Button>
                                    <Button onClick={cancelEditing} variant="outline" size="sm"><X className="w-3 h-3"/></Button>
                                </div>
                            ) : (
                                <Button onClick={() => startEditing(role)} variant="outline" size="sm"><Edit className="w-3 h-3 mr-1"/>Edit</Button>
                            )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y">
                  {availableMenus.map(menu => (
                    <React.Fragment key={menu.menu}>
                      <tr>
                        <td className="px-6 py-4 font-semibold">{menu.menu}</td>
                        {roles.map(role => (
                          <td key={role._id} className="px-6 py-4 text-center">
                            {editingRole === role._id ? (
                              <input type="checkbox" checked={isMenuSelected(menu.menu)} onChange={() => toggleMenu(menu.menu)} />
                            ) : (
                              <span>{hasMenuAccess(role, menu.menu) ? <Check className="text-green-500 mx-auto"/> : <X className="text-red-500 mx-auto"/>}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                      {menu.subMenu.map(subMenu => (
                        <tr key={`${menu.menu}-${subMenu}`} className="bg-gray-50">
                          <td className="px-6 py-3 pl-12 text-sm">{subMenu}</td>
                          {roles.map(role => (
                            <td key={role._id} className="px-6 py-3 text-center">
                              {editingRole === role._id ? (
                                <input type="checkbox" checked={isSubMenuSelected(menu.menu, subMenu)} onChange={() => toggleSubMenu(menu.menu, subMenu)} disabled={!isMenuSelected(menu.menu)} />
                              ) : (
                                <span>{getSubMenuAccess(role, menu.menu).includes(subMenu) ? <Check className="text-green-500 mx-auto"/> : <X className="text-red-500 mx-auto"/>}</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
    </div>
  );
};

export default RoleMenuEditor;
