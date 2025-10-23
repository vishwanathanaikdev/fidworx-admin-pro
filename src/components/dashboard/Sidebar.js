// src/components/dashboard/Sidebar.js
"use client";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import {
  LayoutDashboard,
  Users,
  Building,
  FileText,
  User as UserIcon,
  Shield as RoleIcon,
  ChevronDown,
  UserCog,
  UserPlus,
} from "lucide-react";

// Use backend API URL from environment variable, remove trailing slash
const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const apiKey = process.env.NEXT_PUBLIC_API_AUTH_KEY;

const menuIcons = {
  Dashboard: <LayoutDashboard className="h-5 w-5 mr-3" />,
  Leads: <FileText className="h-5 w-5 mr-3" />,
  Users: <UserCog className="h-5 w-5 mr-3" />,
  Property: <Building className="h-5 w-5 mr-3" />,
  Visitors: <UserPlus className="h-5 w-5 mr-3" />,
  Role: <RoleIcon className="h-5 w-5 mr-3" />,
  Profile: <UserIcon className="h-5 w-5 mr-3" />,
};

// This is now a controlled component that receives menuData as a prop
export default function Sidebar({ onMenuClick, activeView, menuData }) {
  const [userProfile, setUserProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      setLoadingProfile(true);
      try {
        const userId = Cookies.get("userId");
        if (userId) {
          const profileRes = await fetch(
            `${baseUrl}/api/getUsersDataWithId?Id=${userId}`,
            {
              headers: { "x-api-key": apiKey },
            }
          );
          const profileData = await profileRes.json();
          if (profileRes.ok && profileData.success) {
            setUserProfile(profileData.data);
          }
        }
      } catch (error) {
        console.error("Error loading user profile:", error);
      } finally {
        setLoadingProfile(false);
      }
    };
    loadProfile();
  }, []);

  const toViewKey = (str) => str.replace(/\s+/g, "");

  // Directly use the menuData prop. The component will re-render when this prop changes.
  const regularMenus = menuData?.menus?.filter((menuItem) => menuItem.menu !== "Profile") || [];
  const profileMenu = menuData?.menus?.find((menuItem) => menuItem.menu === "Profile");

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col relative shadow-2xl">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <h1 className="text-5xl font-bold text-center text-white">
          FidCo
        </h1>
      </div>

      <nav className="flex-1 py-4 px-4 flex flex-col">
        <div className="flex-1 space-y-1">
          <Accordion type="single" collapsible className="w-full space-y-1">
            {regularMenus.map((menuItem) => {
              const viewKey = toViewKey(menuItem.menu);
              const hasSubMenu = menuItem.subMenu && menuItem.subMenu.length > 0;

              if (!hasSubMenu) {
                const isActive = activeView === viewKey;
                return (
                  <div key={viewKey} className="w-full">
                    <button
                      onClick={() => onMenuClick(viewKey)}
                      className={`flex items-center w-full text-left p-3 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out transform ${
                        isActive
                          ? "bg-blue-600 text-white shadow-lg scale-105"
                          : "text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md hover:scale-102"
                      }`}
                    >
                      {menuIcons[menuItem.menu] || <LayoutDashboard className="h-5 w-5 mr-3" />}
                      <span className="font-medium">{menuItem.menu}</span>
                    </button>
                  </div>
                );
              }

              return (
                <AccordionItem
                  key={menuItem.menu}
                  value={menuItem.menu}
                  className="border-none"
                >
                  <AccordionTrigger className="p-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white hover:no-underline [&[data-state=open]]:bg-gray-800 [&[data-state=open]]:text-white transition-all duration-200 ease-in-out">
                    <div className="flex items-center">
                      {menuIcons[menuItem.menu] || <LayoutDashboard className="h-5 w-5 mr-3" />}
                      <span className="font-medium">{menuItem.menu}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pl-4 pb-2">
                    <div className="border-l-2 border-gray-700 ml-3">
                      <ul className="space-y-1 py-2 pl-4">
                        {menuItem.subMenu.map((subItem) => {
                          const subViewKey = toViewKey(subItem);
                          const isActive = activeView === subViewKey;
                          return (
                            <li key={subItem}>
                              <button
                                onClick={() => onMenuClick(subViewKey)}
                                className={`w-full text-left block p-2.5 rounded-md text-sm transition-all duration-200 ease-in-out transform ${
                                  isActive
                                    ? "bg-blue-600 text-white shadow-md scale-105"
                                    : "text-gray-400 hover:bg-gray-600 hover:text-white hover:scale-102"
                                }`}
                              >
                                <span className="font-medium">{subItem}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>

        {profileMenu && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            {(() => {
              const viewKey = toViewKey(profileMenu.menu);
              const isActive = activeView === viewKey;
              return (
                <div key={viewKey} className="w-full">
                  <button
                    onClick={() => onMenuClick(viewKey)}
                    className={`flex items-center w-full text-left p-3 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out transform ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg scale-105"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white hover:shadow-md hover:scale-102"
                    }`}
                  >
                    <div className="relative mr-3">
                      {userProfile?.profileImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={userProfile.profileImage}
                          alt="Profile"
                          className="h-6 w-6 rounded-full object-cover"
                        />
                      ) : loadingProfile ? (
                        <div className="h-6 w-6 bg-gray-600 rounded-full animate-pulse"></div>
                      ) : (
                        <div className="h-6 w-6 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                          {userProfile?.fullName?.charAt(0)?.toUpperCase() || <UserIcon className="h-4 w-4" />}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium">{profileMenu.menu}</span>
                      {userProfile?.fullName && (
                        <span className="text-xs text-gray-400 truncate max-w-32">
                          {userProfile.fullName}
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              );
            })()}
          </div>
        )}
      </nav>
      <div className="p-4 mt-auto text-center text-xs text-gray-500">
        Version 1.0.0
      </div>
    </aside>
  );
}
