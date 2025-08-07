import React from "react";
import { Box, Tabs, Tab, useTheme, useMediaQuery, Chip } from "@mui/material";
import { 
  Dashboard, 
  Business, 
  Policy, 
  Verified, 
  LocalHospital,
  Event,
  People,
  PersonAdd,
  HealthAndSafety,
  FolderShared,
  Settings 
} from "@mui/icons-material";

const DEFAULT_PALETTE = {
  NAV_BG: "#FEFCE8",
  ACCENT_COLOR: "#EAB308",
  TEXT_PRIMARY: "#1C1917",
  TEXT_SECONDARY: "#78716C",
  BORDER_COLOR: "#FEF3C7",
};

// Icon mapping for different navigation items
const ICON_MAP = {
  "dashboard": Dashboard,
  "partnered-agencies": Business,
  "setup-policy": Policy,
  "yearly-verification": Verified,
  "Partnered Hopsitals": LocalHospital,
  "Appointments": Event,
  "appointments": Event,
  "company-policies": Business,
  "patients": People,
  "agency": Business,
  "appointment": Event,
  "previous-appointments": FolderShared,
  "HealthRecords": HealthAndSafety,
  "settings": Settings,
};

const Navigation = ({ activeTab, onTabChange, user, palette }) => {
  const {
    ACCENT_COLOR = DEFAULT_PALETTE.ACCENT_COLOR,
    TEXT_PRIMARY = DEFAULT_PALETTE.TEXT_PRIMARY,
    TEXT_SECONDARY = DEFAULT_PALETTE.TEXT_SECONDARY,
    BORDER_COLOR = DEFAULT_PALETTE.BORDER_COLOR,
    NAV_BG = DEFAULT_PALETTE.NAV_BG,
  } = palette || {};

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  let navigationItems = [];
  const role = (user?.role || "").toLowerCase();

  if ((role.includes("admin") && !role.includes("hospital")) || role === "") {
    navigationItems = [
      { label: "Dashboard", value: "dashboard", badge: null },
      { label: "Partnered Agencies", value: "partnered-agencies",},
      { label: "Set Up Policy", value: "setup-policy", badge: null },
      { label: "Yearly Verification", value: "yearly-verification", },
    ];
  } else if (role.includes("insurance")) {
    navigationItems = [
      { label: "Dashboard", value: "dashboard", badge: null },
      { label: "Partnered Hospitals", value: "Partnered Hopsitals"},
      { label: "Appointments", value: "Appointments" },
      { label: "Partnered Companies", value: "company-policies", badge: null },
    ];
  } else if (role.includes("hospital")) {
    navigationItems = [
      { label: "Dashboard", value: "dashboard", badge: null },
      { label: "Appointments", value: "appointments",  },
      { label: "Patient Records", value: "patients", badge: null },
      { label: "Agencies", value: "agency", },
    ];
  } else if (role.includes("employee")) {
    navigationItems = [
      { label: "Dashboard", value: "dashboard", badge: null },
      { label: "Appointment", value: "appointment",  },
      { label: "Previous Appointments", value: "previous-appointments", badge: null },
      { label: "Health Records", value: "HealthRecords", badge: null },
    ];
  } else {
    navigationItems = [
      { label: "Dashboard", value: "dashboard", badge: null },
      { label: "Settings", value: "settings", badge: null },
    ];
  }

  const handleTabChange = (event, newValue) => {
    if (onTabChange) onTabChange(newValue);
  };

  const CustomTab = ({ item, isSelected, ...props }) => {
    const IconComponent = ICON_MAP[item.value] || Dashboard;
    
    return (
      <Tab
        {...props}
        icon={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              position: "relative",
            }}
          >
            <IconComponent
              sx={{
                fontSize: "1.3rem", // Increased from 1.1rem
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: isSelected ? "scale(1.1)" : "scale(1)",
                color: isSelected ? ACCENT_COLOR : "inherit",
              }}
            />
            <Box
              component="span"
              sx={{
                fontWeight: isSelected ? 600 : 500,
                fontSize: { xs: "0.85rem", sm: "0.95rem", md: "1rem" }, // Increased from 0.75rem, 0.85rem, 0.9rem
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {item.label}
            </Box>
            {item.badge && (
              <Chip
                label={item.badge}
                size="small"
                sx={{
                  height: 20, // Increased from 18
                  fontSize: "0.75rem", // Increased from 0.7rem
                  fontWeight: 600,
                  bgcolor: isSelected ? "rgba(255,255,255,0.9)" : ACCENT_COLOR,
                  color: isSelected ? ACCENT_COLOR : "white",
                  animation: item.badge === "!" ? "pulse 2s infinite" : "none",
                  "@keyframes pulse": {
                    "0%": { transform: "scale(1)" },
                    "50%": { transform: "scale(1.05)" },
                    "100%": { transform: "scale(1)" },
                  },
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              />
            )}
          </Box>
        }
        iconPosition="start"
        sx={{
          textTransform: "none",
          minHeight: { xs: 65, md: 70 }, // Increased from 60, 64 to accommodate larger text
          px: { xs: 1.5, md: 2.5 },
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `linear-gradient(135deg, ${ACCENT_COLOR}20, ${ACCENT_COLOR}40)`,
            opacity: 0,
            transition: "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            zIndex: 0,
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: "50%",
            width: 0,
            height: 3,
            bgcolor: ACCENT_COLOR,
            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            transform: "translateX(-50%)",
            borderRadius: "3px 3px 0 0",
            boxShadow: `0 -2px 8px ${ACCENT_COLOR}40`,
          },
          "&.Mui-selected": {
            color: TEXT_PRIMARY,
            "&::before": {
              opacity: 1,
            },
            "&::after": {
              width: "80%",
            },
          },
          "&:hover:not(.Mui-selected)": {
            color: TEXT_PRIMARY,
            "&::before": {
              opacity: 0.6,
            },
            "&::after": {
              width: "40%",
              opacity: 0.7,
            },
          },
          "& .MuiTab-iconWrapper": {
            marginBottom: 0,
            marginRight: 0,
          },
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: isSelected ? "translateY(-1px)" : "translateY(0)",
        }}
      />
    );
  };

  return (
    <Box
      sx={{
        bgcolor: NAV_BG,
        borderBottom: `1px solid ${BORDER_COLOR}`,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        width: "100%",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${ACCENT_COLOR}40, transparent)`,
        },
      }}
    >
      <Box
        sx={{
          width: "96%",
          mx: "auto",
          px: { xs: 1, sm: 2, md: 3 },
        }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isMobile ? "auto" : false}
          allowScrollButtonsMobile
          sx={{
            minHeight: { xs: 65, md: 70 }, // Increased to match tab height
            "& .MuiTabs-indicator": {
              display: "none", // We're using custom indicators
            },
            "& .MuiTabs-scrollButtons": {
              color: TEXT_SECONDARY,
              "&.Mui-disabled": {
                opacity: 0.3,
              },
              "&:hover": {
                bgcolor: `${ACCENT_COLOR}20`,
                transform: "scale(1.1)",
              },
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            },
            "& .MuiTabs-flexContainer": {
              justifyContent: isMobile ? "flex-start" : "space-evenly",
              gap: { xs: 0, md: 1 },
            },
            "& .MuiTabs-scroller": {
              overflow: "visible !important",
            },
          }}
        >
          {navigationItems.map((item) => (
            <CustomTab
              key={item.value}
              item={item}
              value={item.value}
              isSelected={activeTab === item.value}
            />
          ))}
        </Tabs>
      </Box>
      
      {/* Floating background animation */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "10%",
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ACCENT_COLOR}10, transparent)`,
          transform: "translateY(-50%)",
          animation: "float 6s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(-50%) translateX(0)" },
            "50%": { transform: "translateY(-50%) translateX(20px)" },
          },
          zIndex: -1,
        }}
      />
      
      <Box
        sx={{
          position: "absolute",
          top: "30%",
          right: "15%",
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${ACCENT_COLOR}08, transparent)`,
          animation: "float 8s ease-in-out infinite reverse",
          zIndex: -1,
        }}
      />
    </Box>
  );
};

export default Navigation;