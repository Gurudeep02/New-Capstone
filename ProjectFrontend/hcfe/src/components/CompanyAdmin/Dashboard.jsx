// import React from "react";
// import { Box, Grid, Card, CardContent, Typography, Button } from "@mui/material";

// const palette = {
//   HEADER_BG: "#FEFCE8",
//   ACCENT_COLOR: "#EAB308",
//   TEXT_PRIMARY: "#1C1917",
//   TEXT_SECONDARY: "#78716C",
//   BORDER_COLOR: "#FEF3C7",
// };

// export default function AdminDashboard({ setActiveTab }) {
//   const gotoAgencies = () => setActiveTab("partnered-agencies");
//   const gotoPolicy = () => setActiveTab("setup-policy");
//   const gotoReports = () => setActiveTab("yearly-verification");

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         background: palette.HEADER_BG,
//         color: palette.TEXT_PRIMARY,
//         px: 4,
//         py: 3,
//       }}
//     >
//       <Grid container spacing={4} direction="column">
//         <Grid item xs={12}>
//           <Card sx={{ border: `1.5px solid ${palette.BORDER_COLOR}`, borderRadius: 2, background: "#fff" }}>
//             <CardContent>
//               <Typography variant="h6" sx={{ color: palette.TEXT_PRIMARY, mb: 2 }}>
//                 Partnered Agencies
//               </Typography>
//               <Typography sx={{ color: palette.TEXT_SECONDARY, mb: 2 }}>
//                 View and manage all agency partners collaborating with your company.
//               </Typography>
//               <Button
//                 variant="contained"
//                 sx={{
//                   background: palette.ACCENT_COLOR,
//                   color: "#fff",
//                   "&:hover": { background: "#FFD234" },
//                   boxShadow: "none",
//                   fontWeight: 700,
//                 }}
//                 onClick={gotoAgencies}
//               >
//                 View Agencies
//               </Button>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12}>
//           <Card sx={{ border: `1.5px solid ${palette.BORDER_COLOR}`, borderRadius: 2, background: "#fff" }}>
//             <CardContent>
//               <Typography variant="h6" sx={{ color: palette.TEXT_PRIMARY, mb: 2 }}>
//                 Set Up Policy
//               </Typography>
//               <Typography sx={{ color: palette.TEXT_SECONDARY, mb: 2 }}>
//                 Create or modify corporate policies relevant to operations and compliance.
//               </Typography>
//               <Button
//                 variant="contained"
//                 sx={{
//                   background: palette.ACCENT_COLOR,
//                   color: "#fff",
//                   "&:hover": { background: "#FFD234" },
//                   boxShadow: "none",
//                   fontWeight: 700,
//                 }}
//                 onClick={gotoPolicy}
//               >
//                 Configure Policy
//               </Button>
//             </CardContent>
//           </Card>
//         </Grid>
//         <Grid item xs={12}>
//           <Card sx={{ border: `1.5px solid ${palette.BORDER_COLOR}`, borderRadius: 2, background: "#fff" }}>
//             <CardContent>
//               <Typography variant="h6" sx={{ color: palette.TEXT_PRIMARY, mb: 2 }}>
//                 Yearly Reports
//               </Typography>
//               <Typography sx={{ color: palette.TEXT_SECONDARY, mb: 2 }}>
//                 Analyze annual performance, statistics, and operations reports.
//               </Typography>
//               <Button
//                 variant="contained"
//                 sx={{
//                   background: palette.ACCENT_COLOR,
//                   color: "#fff",
//                   "&:hover": { background: "#FFD234" },
//                   boxShadow: "none",
//                   fontWeight: 700,
//                 }}
//                 onClick={gotoReports}
//               >
//                 View Reports
//               </Button>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }
import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button,
  Stack,
  IconButton,
  Fade,
  Grow
} from '@mui/material';
import {
  Business as AgencyIcon,
  Policy as PolicyIcon,
  Assessment as ReportsIcon,
  Notifications,
  ArrowForward,
  AdminPanelSettings
} from '@mui/icons-material';

// Company palette (yellow, consistent with your UI)
const palette = {
  HEADER_BG: "#FEFCE8",
  ACCENT_COLOR: "#EAB308",
  TEXT_PRIMARY: "#1C1917",
  TEXT_SECONDARY: "#78716C",
  BORDER_COLOR: "#FEF3C7",
  SUCCESS: "#22C55E",
  WARNING: "#F59E0B",
  INFO: "#3B82F6",
};

const ActionCard = ({ item, index, onHover, isHovered }) => (
  <Grow in timeout={600 + index * 200}>
    <Card 
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      sx={{
        borderRadius: 4,
        background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
        border: `2px solid ${isHovered ? palette.ACCENT_COLOR : 'transparent'}`,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-12px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: isHovered 
          ? `0 25px 50px ${palette.ACCENT_COLOR}20` 
          : '0 4px 20px rgba(0,0,0,0.08)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 6,
          background: `linear-gradient(90deg, ${palette.ACCENT_COLOR}, ${palette.SUCCESS})`,
          transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: -50,
          right: -50,
          width: 100,
          height: 100,
          background: `radial-gradient(circle, ${palette.ACCENT_COLOR}15, transparent)`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }
      }}
    >
      <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
        <Stack direction="row" alignItems="flex-start" spacing={3}>
          <Box
            sx={{
              p: 2,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${palette.ACCENT_COLOR}20, ${palette.ACCENT_COLOR}10)`,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: isHovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1) rotate(0deg)',
            }}
          >
            {React.cloneElement(item.icon, {
              sx: { 
                fontSize: 32, 
                color: palette.ACCENT_COLOR,
                filter: isHovered ? 'drop-shadow(0 4px 8px rgba(234, 179, 8, 0.3))' : 'none',
                transition: 'all 0.3s ease'
              }
            })}
          </Box>
          
          <Box sx={{ flex: 1 }}>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700, 
                color: palette.TEXT_PRIMARY, 
                mb: 1,
                transition: 'color 0.3s ease',
              }}
            >
              {item.title}
            </Typography>
            <Typography 
              sx={{ 
                color: palette.TEXT_SECONDARY, 
                mb: 3, 
                lineHeight: 1.6,
                fontSize: '0.95rem'
              }}
            >
              {item.description}
            </Typography>
            
            <Button
              variant="contained"
              onClick={item.action}
              endIcon={
                <ArrowForward 
                  sx={{ 
                    transition: 'transform 0.3s ease',
                    transform: isHovered ? 'translateX(4px)' : 'translateX(0)'
                  }} 
                />
              }
              sx={{
                background: `linear-gradient(135deg, ${palette.ACCENT_COLOR}, #FFD234)`,
                color: '#fff',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
                fontSize: '0.9rem',
                textTransform: 'none',
                boxShadow: isHovered 
                  ? `0 8px 25px ${palette.ACCENT_COLOR}40` 
                  : `0 4px 15px ${palette.ACCENT_COLOR}30`,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  background: `linear-gradient(135deg, #FFD234, ${palette.ACCENT_COLOR})`,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              {item.buttonLabel}
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  </Grow>
);

export default function AdminDashboard({ setActiveTab }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Navigation cards
  const navActions = [
    {
      title: "Partnered Agencies",
      description: "View and manage all agency partners collaborating with your company. Monitor partnerships, review contracts, and oversee collaboration performance.",
      icon: <AgencyIcon />,
      buttonLabel: "View Agencies",
      action: () => setActiveTab("partnered-agencies"),
    },
    {
      title: "Set Up Policy",
      description: "Create or modify corporate policies relevant to operations and compliance. Define guidelines, update procedures, and ensure regulatory adherence.",
      icon: <PolicyIcon />,
      buttonLabel: "Configure Policy",
      action: () => setActiveTab("setup-policy"),
    },
    {
      title: "Yearly Reports",
      description: "Analyze annual performance, statistics, and operations reports. Generate insights, track KPIs, and make data-driven strategic decisions.",
      icon: <ReportsIcon />,
      buttonLabel: "View Reports",
      action: () => setActiveTab("yearly-verification"),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `
          radial-gradient(circle at 20% 50%, ${palette.ACCENT_COLOR}08 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, ${palette.SUCCESS}05 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, ${palette.INFO}05 0%, transparent 50%),
          linear-gradient(135deg, ${palette.HEADER_BG} 0%, #ffffff 100%)
        `,
        color: palette.TEXT_PRIMARY,
        px: { xs: 2, sm: 3, md: 4 },
        py: 4,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating background elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.ACCENT_COLOR}08, transparent)`,
          animation: 'float 8s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
            '50%': { transform: 'translateY(-20px) rotate(180deg)' },
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${palette.SUCCESS}06, transparent)`,
          animation: 'float 6s ease-in-out infinite reverse',
        }}
      />

      {/* Header */}
      <Fade in={mounted} timeout={600}>
        <Box sx={{ mb: 6 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <AdminPanelSettings 
                sx={{ 
                  fontSize: 48, 
                  color: palette.ACCENT_COLOR,
                  filter: 'drop-shadow(0 4px 8px rgba(234, 179, 8, 0.3))'
                }} 
              />
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 800, 
                  color: palette.TEXT_PRIMARY,
                  background: `linear-gradient(135deg, ${palette.TEXT_PRIMARY}, ${palette.ACCENT_COLOR})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Admin Dashboard
              </Typography>
            </Stack>
            
          </Stack>
          <Typography 
            variant="body1" 
            sx={{ 
              color: palette.TEXT_SECONDARY,
              fontSize: '1.1rem',
              maxWidth: 700
            }}
          >
            Welcome to the administrative control center. Manage partnerships, configure policies, and analyze performance metrics to drive organizational success.
          </Typography>
        </Box>
      </Fade>

      {/* Main Actions */}
      <Box>
        <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: palette.TEXT_PRIMARY }}>
          Administrative Actions
        </Typography>
        <Grid container spacing={4}>
          {navActions.map((item, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <ActionCard
                item={item}
                index={index}
                onHover={setHoveredCard}
                isHovered={hoveredCard === index}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Bottom decorative element */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 4,
          background: `linear-gradient(90deg, 
            ${palette.ACCENT_COLOR}, 
            ${palette.SUCCESS}, 
            ${palette.INFO}, 
            ${palette.ACCENT_COLOR}
          )`,
          animation: 'gradientShift 8s ease-in-out infinite',
          '@keyframes gradientShift': {
            '0%, 100%': { transform: 'translateX(0%)' },
            '50%': { transform: 'translateX(-25%)' },
          },
        }}
      />
    </Box>
  );
}