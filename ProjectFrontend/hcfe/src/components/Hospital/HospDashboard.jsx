// import React from 'react';
// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Button,
// } from '@mui/material';
// import {
//   CalendarToday,
//   Assignment,
//   Business,
// } from '@mui/icons-material';

// const palette = {
//   HEADER_BG: "#FCE4EC",
//   ACCENT_COLOR: "#EC407A",
//   TEXT_PRIMARY: "#880E4F",
//   TEXT_SECONDARY: "#F48FB1",
//   BORDER_COLOR: "#F8BBD0",
// };

// export default function HospitalAdminDashboard({ setActiveTab }) {
//   // Card definitions - all navigation, no static data
//   const quickActions = [
//     {
//       title: "View All Appointments",
//       description: "Manage and schedule patient appointments",
//       icon: <CalendarToday sx={{ fontSize: 40, color: palette.ACCENT_COLOR }} />,
//       action: () => setActiveTab("appointments"),
//       buttonLabel: "View Appointments",
//     },
//     {
//       title: "Patient Health Records",
//       description: "Access and manage patient medical records",
//       icon: <Assignment sx={{ fontSize: 40, color: palette.ACCENT_COLOR }} />,
//       action: () => setActiveTab("patients"),
//       buttonLabel: "View Records",
//     },
//     {
//       title: "Partnered Agencies",
//       description: "View and manage agency partnerships",
//       icon: <Business sx={{ fontSize: 40, color: palette.ACCENT_COLOR }} />,
//       action: () => setActiveTab("agency"),
//       buttonLabel: "View Agencies",
//     },
//   ];

//   return (
//     <Box sx={{ bgcolor: palette.HEADER_BG, minHeight: '100vh', p: 3 }}>
//       {/* Header Section */}
//       <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" sx={{ color: palette.TEXT_PRIMARY, fontWeight: 600, mb: 1 }}>
//           Hospital Admin Dashboard
//         </Typography>
//         <Typography variant="body1" sx={{ color: palette.TEXT_PRIMARY, opacity: 0.7 }}>
//           Welcome back! What would you like to manage today?
//         </Typography>
//       </Box>

//       {/* Quick Actions */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         {quickActions.map((action, idx) => (
//           <Grid item xs={12} md={4} key={idx}>
//             <Card sx={{
//               border: `2px solid ${palette.BORDER_COLOR}`,
//               borderRadius: 2,
//               '&:hover': {
//                 transform: 'translateY(-4px)',
//                 boxShadow: `0 8px 25px ${palette.ACCENT_COLOR}20`,
//                 transition: 'all 0.3s ease'
//               }
//             }}>
//               <CardContent sx={{ p: 3 }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                   {action.icon}
//                   <Box sx={{ ml: 2, flex: 1 }}>
//                     <Typography variant="h6" sx={{ color: palette.TEXT_PRIMARY, fontWeight: 600 }}>
//                       {action.title}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Typography variant="body2" sx={{ color: palette.TEXT_PRIMARY, opacity: 0.7, mb: 3 }}>
//                   {action.description}
//                 </Typography>
//                 <Button
//                   variant="contained"
//                   fullWidth
//                   sx={{
//                     bgcolor: palette.ACCENT_COLOR,
//                     color: 'white',
//                     fontWeight: 600,
//                     py: 1.5,
//                     '&:hover': {
//                       bgcolor: palette.TEXT_PRIMARY,
//                     }
//                   }}
//                   onClick={action.action}
//                 >
//                   {action.buttonLabel}
//                 </Button>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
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
  Fade,
  Grow,
  Slide,
  Zoom,
  IconButton,
  Paper,
  Divider,
} from '@mui/material';
import {
  CalendarToday,
  Assignment,
  Business,
  TrendingUp,
  Notifications,
  Dashboard,
  ArrowForward,
  Refresh,
} from '@mui/icons-material';

const palette = {
  HEADER_BG: "#FCE4EC",
  ACCENT_COLOR: "#EC407A",
  TEXT_PRIMARY: "#880E4F",
  TEXT_SECONDARY: "#F48FB1",
  BORDER_COLOR: "#F8BBD0",
  GRADIENT_START: "#FCE4EC",
  GRADIENT_END: "#F3E5F5",
};

export default function HospitalAdminDashboard({ setActiveTab = () => {} }) {
  const [loaded, setLoaded] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  // Enhanced card definitions with animations
  const quickActions = [
    {
      title: "View All Appointments",
      description: "Manage and schedule patient appointments with real-time updates",
      icon: <CalendarToday sx={{ fontSize: 40, color: palette.ACCENT_COLOR }} />,
      action: () => setActiveTab("appointments"),
      buttonLabel: "View Appointments",
      delay: 200,
    },
    {
      title: "Patient Health Records",
      description: "Access and manage comprehensive patient medical records",
      icon: <Assignment sx={{ fontSize: 40, color: palette.ACCENT_COLOR }} />,
      action: () => setActiveTab("patients"),
      buttonLabel: "View Records",
      delay: 400,
    },
    {
      title: "Partnered Agencies",
      description: "View and manage healthcare agency partnerships",
      icon: <Business sx={{ fontSize: 40, color: palette.ACCENT_COLOR }} />,
      action: () => setActiveTab("agency"),
      buttonLabel: "View Agencies",
      delay: 600,
    },
  ];

  return (
    <Box sx={{ 
      background: `linear-gradient(135deg, ${palette.GRADIENT_START} 0%, ${palette.GRADIENT_END} 100%)`,
      minHeight: '100vh', 
      p: 3,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <Box sx={{
        position: 'absolute',
        top: -50,
        right: -50,
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: `linear-gradient(45deg, ${palette.ACCENT_COLOR}10, ${palette.TEXT_SECONDARY}20)`,
        animation: 'float 6s ease-in-out infinite',
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)' }
        }
      }} />
      
      <Box sx={{
        position: 'absolute',
        bottom: -30,
        left: -30,
        width: 150,
        height: 150,
        borderRadius: '50%',
        background: `linear-gradient(45deg, ${palette.TEXT_SECONDARY}15, ${palette.ACCENT_COLOR}10)`,
        animation: 'float 4s ease-in-out infinite reverse',
      }} />

      {/* Animated Header Section */}
      <Slide direction="down" in={loaded} timeout={800}>
        <Paper elevation={0} sx={{ 
          bgcolor: 'transparent', 
          mb: 4,
          p: 3,
          borderRadius: 3,
          backdropFilter: 'blur(10px)',
          background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)`,
          border: `1px solid ${palette.BORDER_COLOR}50`
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h3" sx={{ 
                color: palette.TEXT_PRIMARY, 
                fontWeight: 700, 
                mb: 1,
                background: `linear-gradient(45deg, ${palette.TEXT_PRIMARY}, ${palette.ACCENT_COLOR})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Hospital Admin Dashboard
              </Typography>
              <Typography variant="h6" sx={{ 
                color: palette.TEXT_PRIMARY, 
                opacity: 0.7,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <Dashboard sx={{ fontSize: 20 }} />
                Welcome back! What would you like to manage today?
              </Typography>
            </Box>
            
           
          </Box>
        </Paper>
      </Slide>

      {/* Animated Quick Actions */}
      <Grid container spacing={4}>
        {quickActions.map((action, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Grow 
              in={loaded} 
              timeout={800 + action.delay}
              style={{ transformOrigin: '0 0 0' }}
            >
              <Card 
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                sx={{
                  border: `2px solid ${palette.BORDER_COLOR}`,
                  borderRadius: 4,
                  background: hoveredCard === idx 
                    ? `linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)`
                    : `linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.6) 100%)`,
                  backdropFilter: 'blur(10px)',
                  transform: hoveredCard === idx ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredCard === idx 
                    ? `0 20px 40px ${palette.ACCENT_COLOR}30, 0 0 0 1px ${palette.ACCENT_COLOR}20`
                    : `0 8px 20px ${palette.ACCENT_COLOR}15`,
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(90deg, transparent, ${palette.ACCENT_COLOR}20, transparent)`,
                    transition: 'left 0.6s ease',
                    ...(hoveredCard === idx && { left: '100%' })
                  }
                }}
              >
                <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Zoom in={loaded} timeout={1000 + action.delay}>
                      <Box sx={{
                        p: 2,
                        borderRadius: 3,
                        bgcolor: palette.ACCENT_COLOR + '15',
                        transform: hoveredCard === idx ? 'rotate(360deg) scale(1.1)' : 'rotate(0deg) scale(1)',
                        transition: 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
                      }}>
                        {action.icon}
                      </Box>
                    </Zoom>
                    <Box sx={{ ml: 3, flex: 1 }}>
                      <Typography variant="h5" sx={{ 
                        color: palette.TEXT_PRIMARY, 
                        fontWeight: 700,
                        mb: 0.5,
                        transform: hoveredCard === idx ? 'translateX(5px)' : 'translateX(0)',
                        transition: 'transform 0.3s ease'
                      }}>
                        {action.title}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ 
                    mb: 3, 
                    bgcolor: palette.ACCENT_COLOR + '30',
                    transform: hoveredCard === idx ? 'scaleX(1.1)' : 'scaleX(1)',
                    transition: 'transform 0.3s ease'
                  }} />
                  
                  <Typography variant="body1" sx={{ 
                    color: palette.TEXT_PRIMARY, 
                    opacity: 0.8, 
                    mb: 4,
                    lineHeight: 1.6,
                    transform: hoveredCard === idx ? 'translateY(-2px)' : 'translateY(0)',
                    transition: 'transform 0.3s ease'
                  }}>
                    {action.description}
                  </Typography>
                  
                  <Button
                    variant="contained"
                    fullWidth
                    endIcon={
                      <ArrowForward sx={{
                        transform: hoveredCard === idx ? 'translateX(5px)' : 'translateX(0)',
                        transition: 'transform 0.3s ease'
                      }} />
                    }
                    sx={{
                      bgcolor: palette.ACCENT_COLOR,
                      color: 'white',
                      fontWeight: 600,
                      py: 2,
                      borderRadius: 3,
                      fontSize: '1rem',
                      background: hoveredCard === idx 
                        ? `linear-gradient(135deg, ${palette.TEXT_PRIMARY} 0%, ${palette.ACCENT_COLOR} 100%)`
                        : palette.ACCENT_COLOR,
                      transform: hoveredCard === idx ? 'translateY(-2px)' : 'translateY(0)',
                      boxShadow: hoveredCard === idx 
                        ? `0 8px 20px ${palette.ACCENT_COLOR}40`
                        : `0 4px 12px ${palette.ACCENT_COLOR}30`,
                      transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                      '&:hover': {
                        bgcolor: palette.TEXT_PRIMARY,
                        transform: 'translateY(-2px) scale(1.02)',
                      }
                    }}
                    onClick={action.action}
                  >
                    {action.buttonLabel}
                  </Button>
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        ))}
      </Grid>

      {/* Animated Bottom Section */}
      <Fade in={loaded} timeout={1500}>
        <Box sx={{ 
          mt: 6, 
          textAlign: 'center',
          p: 3,
          borderRadius: 3,
          background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)`,
          backdropFilter: 'blur(10px)',
          border: `1px solid ${palette.BORDER_COLOR}30`
        }}>
          <Typography variant="body1" sx={{ 
            color: palette.TEXT_PRIMARY, 
            opacity: 0.6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1
          }}>
            <TrendingUp sx={{ fontSize: 20 }} />
            Click on any card above to navigate to the respective section
          </Typography>
        </Box>
      </Fade>
    </Box>
  );
}