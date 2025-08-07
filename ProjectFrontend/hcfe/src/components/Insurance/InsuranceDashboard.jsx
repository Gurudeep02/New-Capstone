import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Fade,
  Slide,
  Zoom,
  Grow,
  CircularProgress,
  Skeleton,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  CalendarToday,
  Assignment,
  Business,
  TrendingUp,
  Notifications,
  Refresh,
  KeyboardArrowRight,
} from '@mui/icons-material';

const palette = {
  HEADER_BG: "#E8F5E9",
  ACCENT_COLOR: "#43A047",
  TEXT_PRIMARY: "#1B5E20",
  TEXT_SECONDARY: "#4CAF50",
  BORDER_COLOR: "#A5D6A7",
  SUCCESS: "#66BB6A",
  WARNING: "#FFA726",
  INFO: "#42A5F5",
};

export default function InsuranceAdminDashboard({ setActiveTab }) {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    recentActivities: [],
    notifications: [],
    quickStats: {}
  });
  const [hoveredCard, setHoveredCard] = useState(null);

  // Simulate API calls - Replace with your actual endpoints
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        // Replace these with your actual API endpoints
        // const appointmentsResponse = await fetch('/api/appointments/summary');
        // const policiesResponse = await fetch('/api/policies/summary');
        // const hospitalsResponse = await fetch('/api/hospitals/summary');
        
        // Simulated data structure - replace with actual API responses
        setTimeout(() => {
          setDashboardData({
            recentActivities: [
              { id: 1, type: 'appointment', message: 'New appointment verification pending', time: '2 min ago' },
              { id: 2, type: 'policy', message: 'Policy package updated', time: '15 min ago' },
              { id: 3, type: 'hospital', message: 'New hospital partnership request', time: '1 hour ago' },
            ],
            notifications: [
              { id: 1, message: '5 appointments need verification', priority: 'high' },
              { id: 2, message: '2 new policy applications', priority: 'medium' },
            ],
            quickStats: {
              appointments: 45,
              policies: 23,
              hospitals: 12
            }
          });
          setLoading(false);
        }, 1500);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const quickActions = [
    {
      title: "Manage All Appointments",
      description: "Review and verify company/hospital appointments",
      icon: <CalendarToday sx={{ fontSize: 40 }} />,
      action: () => setActiveTab("Appointments"),
      buttonLabel: "View Appointments",
      color: palette.ACCENT_COLOR,
      count: dashboardData.quickStats.appointments,
      delay: 0,
    },
    {
      title: "Company Policies",
      description: "View and approve company insurance policy packages",
      icon: <Assignment sx={{ fontSize: 40 }} />,
      action: () => setActiveTab("company-policies"),
      buttonLabel: "Manage Policies",
      color: palette.INFO,
      count: dashboardData.quickStats.policies,
      delay: 200,
    },
    {
      title: "Partnered Hospitals",
      description: "View and manage hospital partnerships",
      icon: <Business sx={{ fontSize: 40 }} />,
      action: () => setActiveTab("Partnered Hopsitals"),
      buttonLabel: "View Hospitals",
      color: palette.WARNING,
      count: dashboardData.quickStats.hospitals,
      delay: 400,
    },
  ];

  const handleRefresh = () => {
    setLoading(true);
    // Trigger data refresh
    setTimeout(() => setLoading(false), 1000);
  };

  if (loading) {
    return (
      <Box sx={{ bgcolor: palette.HEADER_BG, minHeight: '100vh', p: 3 }}>
        <Skeleton variant="text" width="40%" height={60} sx={{ mb: 2 }} />
        <Skeleton variant="text" width="60%" height={30} sx={{ mb: 4 }} />
        <Grid container spacing={3}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} md={4} key={item}>
              <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: palette.HEADER_BG, minHeight: '100vh', p: 3 }}>
      {/* Animated Header Section */}
      <Slide direction="down" in={true} timeout={800}>
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box>
              <Typography 
                variant="h4" 
                sx={{ 
                  color: palette.TEXT_PRIMARY, 
                  fontWeight: 700, 
                  mb: 1,
                  background: `linear-gradient(45deg, ${palette.TEXT_PRIMARY}, ${palette.ACCENT_COLOR})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Insurance Admin Dashboard
              </Typography>
              <Typography variant="body1" sx={{ color: palette.TEXT_PRIMARY, opacity: 0.7 }}>
                Welcome back! Manage your insurance operations efficiently
              </Typography>
            </Box>

          </Box>
        </Box>
      </Slide>

      {/* Animated Quick Actions Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickActions.map((action, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Grow
              in={true}
              timeout={1000 + action.delay}
              style={{ transformOrigin: '0 0 0' }}
            >
              <Card 
                sx={{
                  border: `2px solid ${palette.BORDER_COLOR}`,
                  borderRadius: 3,
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: hoveredCard === idx ? 'translateY(-12px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredCard === idx 
                    ? `0 20px 40px ${action.color}30, 0 15px 12px ${action.color}20` 
                    : '0 4px 20px rgba(0,0,0,0.1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: `linear-gradient(90deg, ${action.color}, ${palette.ACCENT_COLOR})`,
                    transform: hoveredCard === idx ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.3s ease'
                  }
                }}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: `${action.color}15`,
                        color: action.color,
                        width: 60,
                        height: 60,
                        transition: 'all 0.3s ease',
                        transform: hoveredCard === idx ? 'rotate(10deg) scale(1.1)' : 'rotate(0deg) scale(1)'
                      }}
                    >
                      {action.icon}
                    </Avatar>
                    
                    <Box sx={{ ml: 2, flex: 1 }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          color: palette.TEXT_PRIMARY, 
                          fontWeight: 600,
                          mb: 0.5
                        }}
                      >
                        {action.title}
                      </Typography>
                      
                      {action.count !== undefined && (
                        <Fade in={true} timeout={1500 + action.delay}>
                          <Chip
                            label={`${action.count} items`}
                            size="small"
                            sx={{
                              bgcolor: `${action.color}20`,
                              color: action.color,
                              fontWeight: 600,
                              fontSize: '0.75rem'
                            }}
                            icon={<TrendingUp sx={{ fontSize: 16 }} />}
                          />
                        </Fade>
                      )}
                    </Box>
                  </Box>
                  
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: palette.TEXT_PRIMARY, 
                      opacity: 0.8, 
                      mb: 3,
                      flex: 1,
                      lineHeight: 1.6
                    }}
                  >
                    {action.description}
                  </Typography>
                  
                  <Button
                    variant="contained"
                    fullWidth
                    endIcon={
                      <KeyboardArrowRight 
                        sx={{ 
                          transition: 'transform 0.2s ease',
                          transform: hoveredCard === idx ? 'translateX(4px)' : 'translateX(0)'
                        }} 
                      />
                    }
                    sx={{
                      bgcolor: action.color,
                      color: 'white',
                      fontWeight: 600,
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: 'none',
                      fontSize: '1rem',
                      background: `linear-gradient(45deg, ${action.color}, ${palette.ACCENT_COLOR})`,
                      '&:hover': {
                        background: `linear-gradient(45deg, ${palette.TEXT_PRIMARY}, ${action.color})`,
                        transform: 'translateY(-2px)',
                        boxShadow: `0 10px 20px ${action.color}40`
                      },
                      transition: 'all 0.3s ease'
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

      {/* Recent Activities Section */}
      <Slide direction="up" in={true} timeout={1200}>
        <Card 
          sx={{ 
            borderRadius: 3,
            border: `1px solid ${palette.BORDER_COLOR}`,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
            overflow: 'hidden'
          }}
        >
         
        </Card>
      </Slide>
    </Box>
  );
}