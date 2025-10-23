"use client";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import Navbar from "../../components/dashboard/Navbar";
import Sidebar from "../../components/dashboard/Sidebar";
import DashboardOverview from "./dashboard/page";
import ManageUser from "@/components/dashboard/(user)/ManageUser";
import AddProperty from "@/components/dashboard/(property)/AddProperty";
import PropertyManagement from "@/components/dashboard/(property)/PropertyManagement";
import VisitUser from "@/components/dashboard/(visitor)/VisitUser";
import AddUser from "@/components/dashboard/(user)/AddUser";
import ManageLeads from "@/components/dashboard/(leads)/ManageLeads";
import AssignLeads from "@/components/dashboard/(leads)/AssignLeads";
import Profile from "@/components/dashboard/Profile";
import RoleMenuEditor from "@/components/dashboard/RoleManage";
import AddVisitors from "@/components/dashboard/(visitor)/AddVisitors";
import UsersManagementContainer from "@/components/dashboard/(user)/UsersManagementContainer";
import withAuth from "@/components/auth/withAuth";

const ContentRenderer = ({ activeView, onMenuDataChange }) => {
  if (!activeView) {
    return <div className="flex items-center justify-center h-full">Loading...</div>;
  }
  switch (activeView) {
    case "Dashboard": return <DashboardOverview />;
    case "AddUser": return <AddUser />;
    case "ManageUser": return <UsersManagementContainer onMenuDataChange={onMenuDataChange} />;
    case "AddProperty": return <AddProperty />;
    case "ManageProperty": return <PropertyManagement />;
    case "ManageVisitors": return <VisitUser />;
    case "AddVisitors": return <AddVisitors />;
    case "ManageLeads": return <ManageLeads />;
    case "AssignLeads": return <AssignLeads />;
    case "Profile": return <Profile />;
    case "Role": return <RoleMenuEditor onMenuDataChange={onMenuDataChange} />;
    default:
      // Fallback to a safe and common view like Profile.
      return <ManageLeads />;
  }
};

function DashboardLayout() {
  const [activeView, setActiveView] = useState(null); // Initialize with null
  const [menuData, setMenuData] = useState(null);

  useEffect(() => {
    const storedMenuData = Cookies.get("menuData");
    if (storedMenuData) {
      try {
        const parsedMenuData = JSON.parse(storedMenuData);
        setMenuData(parsedMenuData);

        // Set the initial view from the first available menu item
        if (parsedMenuData?.menus?.length > 0) {
          const firstMenuItem = parsedMenuData.menus[0];
          const viewKey = firstMenuItem.menu.replace(/\s+/g, "");
          setActiveView(viewKey);
        } else {
          // If the user has no menu items, default to their profile
          setActiveView("ManageLeads");
        }
      } catch (error) {
        console.error("Failed to parse menu data from cookies", error);
        // If cookies are corrupted, fallback to a safe view
        setActiveView("ManageLeads");
      }
    } else {
      // While withAuth handles redirection, have a safe default.
      setActiveView("ManageLeads");
    }
  }, []);

  const handleMenuClick = (view) => setActiveView(view);

  const handleMenuDataChange = (newMenuData) => {
    setMenuData(newMenuData);
    Cookies.set("menuData", JSON.stringify(newMenuData), { expires: 1 });
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onMenuClick={handleMenuClick} activeView={activeView} menuData={menuData} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
          <ContentRenderer activeView={activeView} onMenuDataChange={handleMenuDataChange} />
        </main>
      </div>
    </div>
  );
}

export default withAuth(DashboardLayout);