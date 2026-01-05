import React, { useState } from "react";
import {
  Home,
  Building2,
  Users,
  FileText,
  Calendar,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

// Sample property data
const properties = [
  {
    id: 1,
    name: "Oakwood Residences",
    units: 48,
    occupancy: 92,
    maintenanceRequests: 3,
    address: "123 Oakwood Dr",
  },
  {
    id: 2,
    name: "Pine Valley Condos",
    units: 36,
    occupancy: 86,
    maintenanceRequests: 5,
    address: "456 Pine Valley Rd",
  },
  {
    id: 3,
    name: "Maple Heights",
    units: 24,
    occupancy: 100,
    maintenanceRequests: 0,
    address: "789 Maple Ave",
  },
  {
    id: 4,
    name: "Cedar Ridge Townhomes",
    units: 18,
    occupancy: 78,
    maintenanceRequests: 7,
    address: "101 Cedar Ridge Ln",
  },
];

// Sample upcoming events
const events = [
  {
    id: 1,
    title: "Board Meeting",
    date: "May 15, 2025",
    time: "7:00 PM",
    location: "Community Center",
  },
  {
    id: 2,
    title: "Pool Opening",
    date: "May 28, 2025",
    time: "10:00 AM",
    location: "Community Pool",
  },
  {
    id: 3,
    title: "Annual HOA Meeting",
    date: "June 10, 2025",
    time: "6:30 PM",
    location: "Community Center",
  },
];

function MainLayout({ isLoading }: { isLoading: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProperty, setActiveProperty] = useState(properties[0]);

  // Sidebar navigation structure with headers and content items
  const navigation = [
    {
      header: "Dashboard",
      items: [
        { name: "Overview", icon: <Home size={20} /> },
        { name: "Analytics", icon: <ChevronRight size={20} /> },
      ],
    },
    {
      header: "Properties",
      items: [
        { name: "All Properties", icon: <Building2 size={20} /> },
        { name: "Maintenance", icon: <ChevronRight size={20} /> },
        { name: "Inspections", icon: <ChevronRight size={20} /> },
      ],
    },
    {
      header: "Community",
      items: [
        { name: "Residents", icon: <Users size={20} /> },
        { name: "Documents", icon: <FileText size={20} /> },
        { name: "Events", icon: <Calendar size={20} /> },
      ],
    },
    {
      header: "Administration",
      items: [
        { name: "Settings", icon: <Settings size={20} /> },
        { name: "Notifications", icon: <Bell size={20} /> },
      ],
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-0 left-0 z-50 p-4">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md bg-white shadow-md text-gray-700"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 lg:static lg:inset-auto
      `}
      >
        <div className="flex items-center justify-center h-16 px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-700">HOA Manager</h1>
        </div>

        <div className="px-4 py-2">
          <div className="relative mt-2 mb-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
          </div>

          <nav className="space-y-6">
            {navigation.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {section.header}
                </h2>
                <div className="space-y-1">
                  {section.items.map((item, itemIdx) => (
                    <a
                      key={itemIdx}
                      href="#"
                      className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <span className="mr-3 text-gray-500 group-hover:text-blue-600">
                        {item.icon}
                      </span>
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <button className="p-1 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none">
                <Bell size={20} />
              </button>
              <div className="flex items-center">
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="User avatar"
                />
                <span className="ml-2 text-sm font-medium text-gray-700 hidden sm:inline-block">
                  John Smith
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50">
          {/* Dashboard stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-100 rounded-full p-3">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-gray-500">
                    Total Properties
                  </p>
                  <p className="text-2xl font-semibold text-gray-800">
                    {properties.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-100 rounded-full p-3">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-gray-500">
                    Total Units
                  </p>
                  <p className="text-2xl font-semibold text-gray-800">
                    {properties.reduce(
                      (sum, property) => sum + property.units,
                      0
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-yellow-100 rounded-full p-3">
                  <FileText className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-gray-500">
                    Maintenance Requests
                  </p>
                  <p className="text-2xl font-semibold text-gray-800">
                    {properties.reduce(
                      (sum, property) => sum + property.maintenanceRequests,
                      0
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-purple-100 rounded-full p-3">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-gray-500">
                    Upcoming Events
                  </p>
                  <p className="text-2xl font-semibold text-gray-800">
                    {events.length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Properties section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Properties Overview
            </h2>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {properties.map((property) => (
                  <li key={property.id}>
                    <button
                      onClick={() => setActiveProperty(property)}
                      className={`block hover:bg-gray-50 w-full text-left ${
                        activeProperty.id === property.id ? "bg-blue-50" : ""
                      }`}
                    >
                      <div className="px-4 py-4 sm:px-6">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-blue-600 truncate">
                            {property.name}
                          </p>
                          <div className="ml-2 flex-shrink-0 flex">
                            <p
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                property.occupancy > 90
                                  ? "bg-green-100 text-green-800"
                                  : property.occupancy > 80
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {property.occupancy}% Occupied
                            </p>
                          </div>
                        </div>
                        <div className="mt-2 sm:flex sm:justify-between">
                          <div className="sm:flex">
                            <p className="flex items-center text-sm text-gray-500">
                              <Building2 className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                              {property.units} Units
                            </p>
                          </div>
                          <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                            <p>
                              {property.maintenanceRequests} maintenance
                              requests
                            </p>
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Property details */}
          {activeProperty && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Property Details
              </h2>
              <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    {activeProperty.name}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500">
                    {activeProperty.address}
                  </p>
                </div>
                <div className="border-t border-gray-200">
                  <dl>
                    <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Total Units
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        {activeProperty.units}
                      </dd>
                    </div>
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Occupancy Rate
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        {activeProperty.occupancy}%
                      </dd>
                    </div>
                    <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Maintenance Requests
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        {activeProperty.maintenanceRequests}
                      </dd>
                    </div>
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Last Inspection
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        April 12, 2025
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}

          {/* Upcoming events */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Upcoming Events
            </h2>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {events.map((event) => (
                  <li key={event.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-blue-600 truncate">
                          {event.title}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {event.date}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {event.time}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{event.location}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
