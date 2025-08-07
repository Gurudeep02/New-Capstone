import React, { useState } from "react";
import Login from "./Login/Login";
import AppTitle from "./utils/AppTitle";
import Navigation from "./utils/Navigation";
import { Box, Typography } from "@mui/material";
import AdminDashboard from "./components/CompanyAdmin/Dashboard";
import PartneringAgencies from "./components/CompanyAdmin/BuildPartnership";
import EmployeeAccordion from "./components/CompanyAdmin/SetUpPolicy";
import YearlyVerification from "./components/CompanyAdmin/YearlyVerification";
import HospitalAdminDashboard from "./components/Hospital/HospDashboard";
import Appointments from "./components/Hospital/Appointments";
import PatientHealthRecords from "./components/Hospital/PatientHealthRecords";
import HospitalAgenciesDashboard from "./components/Hospital/HospitalAgency";
import { HospitalPartnershipManager } from "./components/Insurance/Hospital";
import VerifyAppointments from "./components/Insurance/AppointmentsVerify";
import CompanyPolicyPackages from "./components/Insurance/CompanyPolicies";
import InsuranceAdminDashboard from "./components/Insurance/InsuranceDashboard";
import HospitalAppointmentBooking from "./components/Employee/HospitalBooking";
import AppointmentsList from "./components/Employee/PreviousAppointments";
import EmployeeHealthRecords from "./components/Employee/HealthRecord";
import EmployeeDashboard from "./components/Employee/EmployeeDashoboard";

// Palettes (as before)
const rolePalettes = {
  admin: {
    HEADER_BG: "#FEFCE8",
    ACCENT_COLOR: "#EAB308",
    TEXT_PRIMARY: "#1C1917",
    TEXT_SECONDARY: "#78716C",
    BORDER_COLOR: "#FEF3C7",
  },
  employee: {
    HEADER_BG: "#FEFCE8",
    ACCENT_COLOR: "#EAB308",
    TEXT_PRIMARY: "#1C1917",
    TEXT_SECONDARY: "#78716C",
    BORDER_COLOR: "#FEF3C7",
  },
  "insurance agent": {
    HEADER_BG: "#E8F5E9",
    ACCENT_COLOR: "#43A047",
    TEXT_PRIMARY: "#1B5E20",
    TEXT_SECONDARY: "#4CAF50",
    BORDER_COLOR: "#A5D6A7",
  },
  "hospital admin": {
    HEADER_BG: "#FCE4EC",
    ACCENT_COLOR: "#EC407A",
    TEXT_PRIMARY: "#880E4F",
    TEXT_SECONDARY: "#F48FB1",
    BORDER_COLOR: "#F8BBD0",
  },
};

// -- Updated getTabContent accepting setActiveTab --
function getTabContent(activeTab, userRole, setActiveTab) {
  const role = userRole?.toLowerCase() || "";

  // Hospital admin
  if (role.includes("hospital admin")) {
    switch (activeTab) {
      case "dashboard":
        return <HospitalAdminDashboard setActiveTab={setActiveTab}/>;
      case "appointments":
        return <Appointments />;
      case "patients":
        return <PatientHealthRecords />;
      case "agency":
        return <HospitalAgenciesDashboard />;
      default:
        return <HospitalAdminDashboard setActiveTab={setActiveTab}/>;
    }
  }

  // Admin
  if (role.includes("admin") || role === "") {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard setActiveTab={setActiveTab} />;
      case "partnered-agencies":
        return <PartneringAgencies />;
      case "setup-policy":
        return <EmployeeAccordion />;
      case "yearly-verification":
        return <YearlyVerification />;
      default:
        return <AdminDashboard setActiveTab={setActiveTab} />;
    }
  }

  // Employee
  if (role.includes("employee") || role === "") {
    switch (activeTab) {
      case "dashboard":
        return <EmployeeDashboard setActiveTab={setActiveTab}/>;
      case "appointment":
        return <HospitalAppointmentBooking />;
      case "previous-appointments":
        return <AppointmentsList />;
      case "HealthRecords":
        return <EmployeeHealthRecords />;
      default:
        return <EmployeeDashboard setActiveTab={setActiveTab}/>;
    }
  }

  // Insurance agent
  if (role.includes("insurance")) {
    switch (activeTab) {
      case "dashboard":
        return <InsuranceAdminDashboard setActiveTab={setActiveTab}/>;
      case "Partnered Hopsitals":
        return <HospitalPartnershipManager />;
      case "Appointments":
        return <VerifyAppointments />;
      case "company-policies":
        return <CompanyPolicyPackages />;
      default:
        return <InsuranceAdminDashboard setActiveTab={setActiveTab}/>;
    }
  }

  // Default fallback
  switch (activeTab) {
    case "dashboard":
      return (
        <Box>
          <Typography variant="h4" sx={{ mb: 3 }}>Employee Dashboard</Typography>
          <Typography>
            Welcome to your employee dashboard. Access your benefits, policies, and company information.
          </Typography>
        </Box>
      );
    case "settings":
      return (
        <Box>
          <Typography variant="h4" sx={{ mb: 3 }}>Settings</Typography>
          <Typography>Configure your account settings and preferences.</Typography>
        </Box>
      );
    default:
      return (
        <Box>
          <Typography variant="h4" sx={{ mb: 3 }}>Employee Dashboard</Typography>
          <Typography>Welcome to your employee dashboard.</Typography>
        </Box>
      );
  }
}

export default function App() {
  const [user, setUser] = useState(null);
  const [palette, setPalette] = useState(rolePalettes.admin);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    const roleKey = userData.role?.toLowerCase() || "admin";
    const paletteKey = roleKey.includes("hospital") ? "hospital admin" : roleKey;
    const newPalette = rolePalettes[paletteKey] || rolePalettes.admin;
    setPalette(newPalette);
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setPalette(rolePalettes.admin);
    setActiveTab("dashboard");
  };

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
  };

  return (
    <>
      {user ? (
        <Box
          sx={{
            width: "100vw",
            bgcolor: palette.HEADER_BG,
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            justifyContent: "flex-start",
          }}
        >
          <AppTitle user={user} onLogout={handleLogout} palette={palette} />
          <Navigation
            user={user}
            palette={palette}
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />
          <Box
            sx={{
              width: "96%",
              mx: "auto",
              py: 3,
              px: { xs: 2, sm: 3, md: 4 },
            }}
          >
            {getTabContent(activeTab, user.role, setActiveTab)}
          </Box>
        </Box>
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </>
  );
}
