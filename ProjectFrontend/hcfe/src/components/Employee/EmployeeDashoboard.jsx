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
  Grow,
  Badge,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import {
  CalendarToday as CalendarIcon,
  History as HistoryIcon,
  LocalHospital as HealthIcon,
  Notifications,
  ArrowForward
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



export default function EmployeeDashboard({ setActiveTab }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mounted, setMounted] = useState(false);



  // Notification state
  const [notifications, setNotifications] = useState([]);
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);



  // Get employeeId from user session storage on mount
  const [employeeId, setEmployeeId] = useState("");
  useEffect(() => {
    setMounted(true);
    const user = JSON.parse(sessionStorage.getItem("user") || "{}");
    setEmployeeId(user?.id || user?._id || user?.employeeId || "");
  }, []);



  // Fetch notifications when employeeId is set
  useEffect(() => {
    if (!employeeId) return;
    fetch(`http://localhost:9096/api/notifications/employee/${employeeId}`)
      .then(res => {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then(data => {
          // Normalize _id to id string for convenience
          if (Array.isArray(data)){
            const normalized = data.map(n => ({
              ...n,
              id: n._id?.$oid || n._id || n.id
            }));
            setNotifications(normalized);
          } else {
            setNotifications([]);
          }
      })
      .catch(() => setNotifications([]));
  }, [employeeId]);



  // Mark notification as read
  const markNotificationAsRead = async (notificationId) => {
    try {
      if (!notificationId) {
        console.warn('Notification ID undefined, skipping mark as read.');
        return;
      }
      // Call backend to mark notification read
      await fetch(`http://localhost:9096/api/notifications/markread/${notificationId}`, { method: 'POST' });
      // Update local state to mark it read
      setNotifications(notifications.map(n => n.id === notificationId ? { ...n, read: true } : n));
    } catch (err) {
      console.error('Failed to mark notification as read', err);
    }
  };



  // Navigation cards
  const navActions = [
    {
      title: "Book Appointment",
      description: "Schedule a new appointment with our partnered hospitals. Choose from available specialists and convenient time slots.",
      icon: <CalendarIcon />,
      buttonLabel: "Book New Appointment",
      action: () => setActiveTab("appointment"),
    },
    {
      title: "Previous Appointments",
      description: "View your appointment history, reschedule upcoming visits, and access appointment summaries and recommendations.",
      icon: <HistoryIcon />,
      buttonLabel: "View Appointments",
      action: () => setActiveTab("previous-appointments"),
    },
    {
      title: "Health Records",
      description: "Access your complete medical history, test results, prescriptions, and download important health documents securely.",
      icon: <HealthIcon />,
      buttonLabel: "View Health Records",
      action: () => setActiveTab("HealthRecords"),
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
              Employee Dashboard
            </Typography>

            {/* Notification Icon Button with Badge */}
            <IconButton
              onClick={e => setNotifAnchorEl(e.currentTarget)}
              sx={{
                bgcolor: `${palette.ACCENT_COLOR}20`,
                color: palette.ACCENT_COLOR,
                '&:hover': {
                  bgcolor: `${palette.ACCENT_COLOR}30`,
                  transform: 'scale(1.1)',
                }
              }}
              aria-label="notifications"
            >
              <Badge badgeContent={notifications.filter(n => !n.read).length} color="error">
                <Notifications />
              </Badge>
            </IconButton>

            {/* Notification Popover */}
            <Popover
              open={Boolean(notifAnchorEl)}
              anchorEl={notifAnchorEl}
              onClose={() => setNotifAnchorEl(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{ sx: { minWidth: 350, borderRadius: 3, mt: 1 } }}
            >
              <Box sx={{ p: 2 }}>
                <Typography variant="h6">Notifications</Typography>
              </Box>
              <List dense sx={{ maxHeight: 300, overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <ListItem>
                    <ListItemText primary="No notifications available." />
                  </ListItem>
                ) : (
                  notifications.slice(0, 20).map(notif => (
                    <ListItem
                      key={notif.id}
                      button
                      selected={!notif.read}
                      onClick={() => {
                        if (!notif.read) markNotificationAsRead(notif.id);
                      }}
                    >
                      <ListItemIcon>
                        <Notifications color={notif.read ? 'disabled' : 'warning'} />
                      </ListItemIcon>
                      <ListItemText
                        primary={notif.title}
                        secondary={notif.message}
                        primaryTypographyProps={{ fontWeight: notif.read ? 'normal' : 'bold' }}
                      />
                    </ListItem>
                  ))
                )}
              </List>
            </Popover>
          </Stack>
          <Typography
            variant="body1"
            sx={{ color: palette.TEXT_SECONDARY, fontSize: '1.1rem', maxWidth: 600 }}
          >
            Welcome back! Manage your health journey with easy access to appointments, records, and wellness insights.
          </Typography>
        </Box>
      </Fade>



      {/* Main Actions */}
      <Box>
        <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: palette.TEXT_PRIMARY }}>
          Quick Actions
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
