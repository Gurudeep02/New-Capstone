// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Typography,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Stack,
//   Button,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Card,
//   CardContent,
//   Tabs,
//   Tab,
//   Grid,
//   Paper,
//   Chip,
//   Avatar,
//   Container,
//   Fade,
//   Slide,
//   Zoom,
//   Grow,
//   Collapse,
//   LinearProgress,
//   IconButton,
//   Tooltip,
//   Badge,
//   Skeleton,
//   Divider,
//   ButtonGroup,
//   CardHeader,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Backdrop,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   SwipeableDrawer,
//   SpeedDial,
//   SpeedDialAction,
//   SpeedDialIcon,
// } from "@mui/material";
// import {
//   ExpandMore as ExpandMoreIcon,
//   CheckCircle as CheckCircleIcon,
//   Cancel as CancelIcon,
//   Person as PersonIcon,
//   Business as BusinessIcon,
//   Event as EventIcon,
//   LocalHospital as LocalHospitalIcon,
//   Refresh as RefreshIcon,
//   Timeline as TimelineIcon,
//   Info as InfoIcon,
//   Phone as PhoneIcon,
//   Email as EmailIcon,
//   Work as WorkIcon,
//   AttachMoney as MoneyIcon,
//   DateRange as DateRangeIcon,
//   FilterList as FilterIcon,
//   Search as SearchIcon,
//   Visibility as VisibilityIcon,
//   Edit as EditIcon,
//   Download as DownloadIcon,
//   Print as PrintIcon,
//   Share as ShareIcon,
//   BookmarkBorder as BookmarkIcon,
//   Favorite as FavoriteIcon,
//   Star as StarIcon,
//   TrendingUp as TrendingUpIcon,
//   Schedule as ScheduleIcon,
//   LocationOn as LocationIcon,
//   Notifications as NotificationsIcon,
//   Settings as SettingsIcon,
//   Close as CloseIcon,
//   KeyboardArrowUp as KeyboardArrowUpIcon,
// } from "@mui/icons-material";
// import { USER_ENDPOINTS } from "../../mocks/API";

// const API_BASE = USER_ENDPOINTS.INSURANCE;

// const STATUS_OPTIONS = [
//   "PENDING",
//   "VERIFIED",
//   "REJECTED",
//   "BOOKED",
//   "CANCELLED",
//   "ALL",
// ];

// const STATUS_COLORS = {
//   PENDING: { bg: "#fff3cd", color: "#856404", border: "#ffeaa7" },
//   VERIFIED: { bg: "#d4edda", color: "#155724", border: "#a3d977" },
//   REJECTED: { bg: "#f8d7da", color: "#721c24", border: "#f5c6cb" },
//   BOOKED: { bg: "#d1ecf1", color: "#0c5460", border: "#bee5eb" },
//   CANCELLED: { bg: "#e2e3e5", color: "#383d41", border: "#d6d8db" },
// };

// const STATUS_ICONS = {
//   PENDING: <TimelineIcon />,
//   VERIFIED: <CheckCircleIcon />,
//   REJECTED: <CancelIcon />,
//   BOOKED: <EventIcon />,
//   CANCELLED: <CancelIcon />,
//   ALL: <InfoIcon />
// };

// export default function VerifyAppointments() {
//   const [appointments, setAppointments] = useState([]);
//   const [expandedId, setExpandedId] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [successMsg, setSuccessMsg] = useState(null);
//   const [activeStatusTab, setActiveStatusTab] = useState("PENDING");
//   const [refreshing, setRefreshing] = useState(false);
//   const [tabLoading, setTabLoading] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
//   const [selectedAppointment, setSelectedAppointment] = useState(null);
//   const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
//   const [actionDialogOpen, setActionDialogOpen] = useState(false);
//   const [actionType, setActionType] = useState("");
//   const [actionReason, setActionReason] = useState("");
//   const [animationTrigger, setAnimationTrigger] = useState(0);
//   const [hoveredCard, setHoveredCard] = useState(null);
//   const [bookmarkedAppointments, setBookmarkedAppointments] = useState(new Set());

//   // Caches
//   const [employeeCache, setEmployeeCache] = useState({});
//   const [packageCache, setPackageCache] = useState({});
//   const [employeePackageCache, setEmployeePackageCache] = useState({});

//   // User & agencyId from sessionStorage
//   const userJSON = sessionStorage.getItem("user");
//   const user = userJSON ? JSON.parse(userJSON) : null;
//   const agencyId = user?.companyId || null;
//   const currentYear = new Date().getFullYear();

//   // Fetch appointments by status
//   const fetchAppointmentsByStatus = async (status) => {
//     if (!agencyId) {
//       setAppointments([]);
//       setError("Agency ID not found in session.");
//       return;
//     }
//     setLoading(true);
//     setTabLoading(true);
//     setError(null);
//     try {
//       const url =
//         status === "ALL"
//           ? `${API_BASE}/allAppointments/byAgencyIdAndYear/${agencyId}/${currentYear}`
//           : `${API_BASE}/allAppointments/byAgencyIdAndYearAndStatus/${agencyId}/${currentYear}/${status}`;

//       const { data } = await axios.get(url);

//       if (Array.isArray(data) && data.length > 0) {
//         setAppointments(data);
//         setError(null);
//         setAnimationTrigger(prev => prev + 1);
//       } else {
//         setAppointments([]);
//         setError("No appointments found for this status.");
//       }
//     } catch (err) {
//       setAppointments([]);
//       setError("Failed to load appointments. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//       setTabLoading(false);
//     }
//   };

//   // Fetch employee details by ID and cache
//   const fetchEmployeeById = async (employeeId) => {
//     if (!employeeId) return null;
//     if (employeeCache[employeeId]) return employeeCache[employeeId];
//     try {
//       const { data } = await axios.get(
//         `${USER_ENDPOINTS.EMPLOYEE}/getEmployeeById/${employeeId}`
//       );
//       setEmployeeCache((prev) => ({ ...prev, [employeeId]: data }));
//       return data;
//     } catch (err) {
//       console.error("Error fetching employee:", err);
//       return null;
//     }
//   };

//   // Fetch package details by ID and cache (appointment package)
//   const fetchPackageById = async (packageId) => {
//     if (!packageId) return null;
//     if (packageCache[packageId]) return packageCache[packageId];
//     try {
//       const { data } = await axios.get(
//         `${USER_ENDPOINTS.INSURANCE}/getPackageById/${packageId}`
//       );
//       setPackageCache((prev) => ({ ...prev, [packageId]: data }));
//       return data;
//     } catch (err) {
//       console.error("Error fetching package:", err);
//       return null;
//     }
//   };

//   // Fetch employee package by policyId + packageId and cache (employee package)
//   const fetchPackageByPolicy = async (policyId, packageId) => {
//     if (!policyId || !packageId) return null;
//     const key = `${policyId}_${packageId}`;
//     if (employeePackageCache[key]) return employeePackageCache[key];
//     try {
//       const { data } = await axios.get(
//         `${USER_ENDPOINTS.INSURANCE}/getPackagesByPolicyId/${policyId}/${packageId}`
//       );
//       setEmployeePackageCache((prev) => ({ ...prev, [key]: data }));
//       return data;
//     } catch (err) {
//       console.error("Error fetching employee package:", err);
//       return null;
//     }
//   };

//   // When appointments change, prefetch employee and package info concurrently
//   useEffect(() => {
//     if (!appointments.length) return;

//     const fetches = [];

//     appointments.forEach((appt) => {
//       if (appt.employeeId && !employeeCache[appt.employeeId]) {
//         fetches.push(fetchEmployeeById(appt.employeeId));
//       }
//       if (appt.packageId && !packageCache[appt.packageId]) {
//         fetches.push(fetchPackageById(appt.packageId));
//       }
//     });

//     Promise.all(fetches).catch((err) => {
//       console.error("Error fetching employee or package data:", err);
//     });

//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [appointments]);

//   // When employeeCache updates, fetch employee package info (policyId + packageId)
//   useEffect(() => {
//     if (!appointments.length) return;

//     const fetches = [];

//     appointments.forEach((appt) => {
//       const employee = employeeCache[appt.employeeId];
//       if (employee?.policies && Array.isArray(employee.policies) && employee.policies.length > 0) {
//         const firstPolicy = employee.policies[0];
//         if (firstPolicy.policyId && firstPolicy.packageId) {
//           const key = `${firstPolicy.policyId}_${firstPolicy.packageId}`;
//           if (!employeePackageCache[key]) {
//             fetches.push(fetchPackageByPolicy(firstPolicy.policyId, firstPolicy.packageId));
//           }
//         }
//       }
//     });

//     if (fetches.length) {
//       Promise.all(fetches).catch((err) => {
//         console.error("Error fetching employee package data:", err);
//       });
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [employeeCache]);

//   useEffect(() => {
//     fetchAppointmentsByStatus(activeStatusTab);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [activeStatusTab, agencyId]);

//   // Accordion expand/collapse with enhanced animation
//   const handleAccordionChange = (panel) => (_, isExpanded) => {
//     setExpandedId(isExpanded ? panel : false);
//   };

//   // Refresh data with enhanced feedback
//   const handleRefresh = async () => {
//     setRefreshing(true);
//     setAnimationTrigger(prev => prev + 1);
//     await fetchAppointmentsByStatus(activeStatusTab);
//     setRefreshing(false);
//   };

//   // Enhanced update appointment status with dialog
//   const handleActionClick = (appointmentId, action) => {
//     setSelectedAppointment(appointmentId);
//     setActionType(action);
//     setActionDialogOpen(true);
//   };

//   const confirmAction = async () => {
//     if (!selectedAppointment || !actionType) return;
    
//     setActionDialogOpen(false);
//     setLoading(true);
    
//     try {
//       const payload = { 
//         newStatus: actionType, 
//         updatedBy: user.username, 
//         reason: actionReason || `${actionType.toLowerCase()} by system` 
//       };
      
//       await axios.put(`${USER_ENDPOINTS.HOSPITAL}/appointments/${selectedAppointment}/status`, payload);
      
//       setSuccessMsg(`Appointment ${selectedAppointment} marked as ${actionType}.`);
//       await fetchAppointmentsByStatus(activeStatusTab);
      
//       setAnimationTrigger(prev => prev + 1);
//     } catch (err) {
//       setError(`Failed to update appointment status: ${err?.message || ""}`);
//       console.error(err);
//     } finally {
//       setLoading(false);
//       setActionReason("");
//       setSelectedAppointment(null);
//       setActionType("");
//     }
//   };

//   // Bookmark functionality
//   const toggleBookmark = (appointmentId) => {
//     setBookmarkedAppointments(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(appointmentId)) {
//         newSet.delete(appointmentId);
//       } else {
//         newSet.add(appointmentId);
//       }
//       return newSet;
//     });
//   };

//   // Filter appointments based on search
//   const filteredAppointments = appointments.filter(appointment => {
//     const employee = employeeCache[appointment.employeeId];
//     const searchLower = searchQuery.toLowerCase();
    
//     return (
//       appointment.appointmentId.toString().includes(searchLower) ||
//       (employee?.name || "").toLowerCase().includes(searchLower) ||
//       (employee?.email || "").toLowerCase().includes(searchLower) ||
//       appointment.status.toLowerCase().includes(searchLower)
//     );
//   });

//   // Helper to render status history array with enhanced animations
//   const renderStatusHistory = (statusHistory) => {
//     if (!statusHistory) return (
//       <Fade in={true} timeout={800}>
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             p: 3, 
//             textAlign: 'center', 
//             bgcolor: 'grey.50',
//             borderRadius: 3,
//           }}
//         >
//           <TimelineIcon sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
//           <Typography color="text.secondary">No status history available</Typography>
//         </Paper>
//       </Fade>
//     );
    
//     let parsed = [];
//     if (typeof statusHistory === "string") {
//       try {
//         parsed = JSON.parse(statusHistory);
//       } catch {
//         return <Typography variant="body2">{statusHistory}</Typography>;
//       }
//     } else if (Array.isArray(statusHistory)) {
//       parsed = statusHistory;
//     } else {
//       return <Typography color="text.secondary">No status history available</Typography>;
//     }

//     if (!parsed.length) return (
//       <Fade in={true} timeout={800}>
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             p: 3, 
//             textAlign: 'center', 
//             bgcolor: 'grey.50',
//             borderRadius: 3,
//           }}
//         >
//           <TimelineIcon sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
//           <Typography color="text.secondary">No status history available</Typography>
//         </Paper>
//       </Fade>
//     );

//     return (
//       <Stack spacing={2}>
//         {parsed.map((entry, idx) => (
//           <Grow
//             key={idx}
//             in={true}
//             timeout={400 + idx * 150}
//           >
//             <Card 
//               variant="outlined" 
//               sx={{ 
//                 bgcolor: "grey.50",
//                 borderRadius: 3,
//                 transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                 cursor: 'pointer',
//                 '&:hover': {
//                   transform: 'translateY(-8px) scale(1.02)',
//                   boxShadow: '0 12px 20px rgba(0,0,0,0.1)',
//                   bgcolor: 'white',
//                 },
//               }}
//             >
//               <CardContent sx={{ py: 2 }}>
//                 <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
//                   <Zoom in={true} timeout={600 + idx * 100}>
//                     <Badge 
//                       badgeContent={<StarIcon sx={{ fontSize: 12 }} />}
//                       color="primary"
//                       invisible={idx !== 0}
//                     >
//                       <Chip
//                         label={entry.status}
//                         size="small"
//                         icon={STATUS_ICONS[entry.status]}
//                         sx={{
//                           bgcolor: STATUS_COLORS[entry.status]?.bg || "grey.200",
//                           color: STATUS_COLORS[entry.status]?.color || "text.primary",
//                           fontWeight: "bold",
//                           borderRadius: 3,
//                           transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                           '&:hover': {
//                             transform: 'scale(1.15) rotate(3deg)',
//                             boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
//                           }
//                         }}
//                       />
//                     </Badge>
//                   </Zoom>
//                   <Slide direction="left" in={true} timeout={800 + idx * 100}>
//                     <Box>
//                       <Typography variant="body2" color="text.secondary">
//                         by {entry.updatedBy}
//                       </Typography>
//                       <Typography variant="caption" color="text.secondary">
//                         {entry.timestamp ? new Date(entry.timestamp).toLocaleString() : "-"}
//                       </Typography>
//                     </Box>
//                   </Slide>
//                 </Stack>
//                 {entry.reason && (
//                   <Fade in={true} timeout={1000 + idx * 100}>
//                     <Paper 
//                       elevation={0}
//                       sx={{ 
//                         p: 1.5, 
//                         bgcolor: 'primary.50', 
//                         borderRadius: 2,
//                         border: '1px solid',
//                         borderColor: 'primary.100',
//                       }}
//                     >
//                       <Typography variant="body2">
//                         <strong>Reason:</strong> {entry.reason}
//                       </Typography>
//                     </Paper>
//                   </Fade>
//                 )}
//               </CardContent>
//             </Card>
//           </Grow>
//         ))}
//       </Stack>
//     );
//   };

//   // Enhanced employee details renderer
//   const renderEmployeeDetails = (employee) => {
//     if (!employee) {
//       return (
//         <Fade in={true} timeout={600}>
//           <Paper 
//             variant="outlined" 
//             sx={{ 
//               p: 4, 
//               textAlign: "center", 
//               bgcolor: "grey.50",
//               borderRadius: 4,
//               transition: 'all 0.4s ease-in-out',
//               '&:hover': {
//                 bgcolor: "grey.100",
//                 transform: 'scale(1.02)',
//               }
//             }}
//           >
//             <Zoom in={true} timeout={800}>
//               <Box sx={{ position: 'relative', display: 'inline-block' }}>
//                 <PersonIcon sx={{ fontSize: 64, color: "grey.400", mb: 2 }} />
//                 <CircularProgress 
//                   size={24} 
//                   sx={{ 
//                     position: 'absolute', 
//                     top: 20, 
//                     right: -10,
//                     color: 'primary.main' 
//                   }} 
//                 />
//               </Box>
//             </Zoom>
//             <Typography variant="h6" color="text.secondary" gutterBottom>
//               Loading employee information...
//             </Typography>
//             <Stack spacing={1} sx={{ mt: 2 }}>
//               <Skeleton variant="text" width="60%" height={30} sx={{ mx: 'auto' }} />
//               <Skeleton variant="text" width="40%" height={20} sx={{ mx: 'auto' }} />
//             </Stack>
//           </Paper>
//         </Fade>
//       );
//     }

//     const firstPolicy = employee.policies && employee.policies.length > 0 ? employee.policies[0] : null;
//     const keyForEmpPkg = firstPolicy?.policyId && firstPolicy?.packageId
//       ? `${firstPolicy.policyId}_${firstPolicy.packageId}`
//       : null;
//     const employeePackage = keyForEmpPkg ? employeePackageCache[keyForEmpPkg] : null;

//     return (
//       <Fade in={true} timeout={600}>
//         <Card 
//           variant="outlined" 
//           sx={{ 
//             mb: 3,
//             borderRadius: 4,
//             overflow: 'hidden',
//             background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.03) 0%, rgba(25, 118, 210, 0.08) 100%)',
//             transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
//             '&:hover': {
//               transform: 'translateY(-12px)',
//               boxShadow: '0 20px 40px rgba(25, 118, 210, 0.15)',
//             }
//           }}
//         >
//           <Box sx={{ p: 0.5, background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)' }} />
          
//           <CardContent sx={{ p: 3 }}>
//             <Slide direction="right" in={true} timeout={500}>
//               <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 4 }}>
//                 <Zoom in={true} timeout={700}>
//                   <Badge
//                     badgeContent={<FavoriteIcon sx={{ fontSize: 16, color: 'white' }} />}
//                     color="secondary"
//                     overlap="circular"
//                   >
//                     <Avatar 
//                       sx={{ 
//                         bgcolor: "primary.main", 
//                         width: 72, 
//                         height: 72,
//                         transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                         '&:hover': {
//                           transform: 'rotate(360deg) scale(1.2)',
//                           bgcolor: 'secondary.main',
//                         }
//                       }}
//                     >
//                       <PersonIcon sx={{ fontSize: 32 }} />
//                     </Avatar>
//                   </Badge>
//                 </Zoom>
//                 <Box sx={{ flex: 1 }}>
//                   <Typography variant="h4" gutterBottom sx={{ 
//                     fontWeight: 'bold',
//                     background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
//                     backgroundClip: 'text',
//                     WebkitBackgroundClip: 'text',
//                     WebkitTextFillColor: 'transparent',
//                   }}>
//                     {employee.name || "Unknown Employee"}
//                   </Typography>
//                   <Stack direction="row" spacing={2} alignItems="center">
//                     <Chip 
//                       label={employee.department || "No Department"} 
//                       color="primary" 
//                       variant="outlined"
//                       size="small"
//                       sx={{ 
//                         borderRadius: 3,
//                         transition: 'all 0.3s',
//                         '&:hover': {
//                           transform: 'scale(1.1)',
//                           bgcolor: 'primary.50',
//                         }
//                       }}
//                     />
//                     <Chip 
//                       label={employee.employmentType || "N/A"} 
//                       color="secondary" 
//                       variant="outlined"
//                       size="small"
//                       sx={{ borderRadius: 3 }}
//                     />
//                   </Stack>
//                 </Box>
//               </Stack>
//             </Slide>

//             <Grid container spacing={3}>
//               <Grid item xs={12} md={6}>
//                 <Grow in={true} timeout={800}>
//                   <Stack spacing={3}>
//                     <Card sx={{
//                       p: 3,
//                       borderRadius: 4,
//                       background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(25, 118, 210, 0.1) 100%)',
//                       border: '2px solid',
//                       borderColor: 'primary.100',
//                       transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                       '&:hover': {
//                         transform: 'scale(1.05) rotate(1deg)',
//                         borderColor: 'primary.main',
//                         boxShadow: '0 8px 25px rgba(25, 118, 210, 0.2)',
//                       }
//                     }}>
//                       <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
//                         <Zoom in={true} timeout={1000}>
//                           <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                             <InfoIcon />
//                           </Avatar>
//                         </Zoom>
//                         <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
//                           Contact Information
//                         </Typography>
//                       </Stack>
                      
//                       <List sx={{ py: 0 }}>
//                         <ListItem sx={{ px: 0, py: 1 }}>
//                           <ListItemIcon>
//                             <EmailIcon color="primary" />
//                           </ListItemIcon>
//                           <ListItemText 
//                             primary={employee.email || "Not provided"}
//                             secondary="Email Address"
//                           />
//                         </ListItem>
//                         <Divider variant="inset" component="li" />
//                         <ListItem sx={{ px: 0, py: 1 }}>
//                           <ListItemIcon>
//                             <PhoneIcon color="primary" />
//                           </ListItemIcon>
//                           <ListItemText 
//                             primary={employee.phoneNumber || "Not provided"}
//                             secondary="Phone Number"
//                           />
//                         </ListItem>
//                       </List>
//                     </Card>
                    
//                     <Card sx={{
//                       p: 3,
//                       borderRadius: 4,
//                       background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(76, 175, 80, 0.1) 100%)',
//                       border: '2px solid',
//                       borderColor: 'success.100',
//                       transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                       '&:hover': {
//                         transform: 'scale(1.05) rotate(-1deg)',
//                         borderColor: 'success.main',
//                         boxShadow: '0 8px 25px rgba(76, 175, 80, 0.2)',
//                       }
//                     }}>
//                       <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
//                         <Zoom in={true} timeout={1200}>
//                           <Avatar sx={{ bgcolor: 'success.main', width: 40, height: 40 }}>
//                             <WorkIcon />
//                           </Avatar>
//                         </Zoom>
//                         <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold' }}>
//                           Employment Details
//                         </Typography>
//                       </Stack>
                      
//                       <Stack spacing={2}>
//                         <Box sx={{ 
//                           p: 2, 
//                           bgcolor: 'white', 
//                           borderRadius: 2,
//                           transition: 'all 0.3s',
//                           '&:hover': {
//                             transform: 'translateX(10px)',
//                             bgcolor: 'success.50',
//                           }
//                         }}>
//                           <Typography variant="body2" color="text.secondary">Experience</Typography>
//                           <Typography variant="h6" color="success.main">
//                             {employee.experience || "Not specified"}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ 
//                           p: 2, 
//                           bgcolor: 'white', 
//                           borderRadius: 2,
//                           transition: 'all 0.3s',
//                           '&:hover': {
//                             transform: 'translateX(10px)',
//                             bgcolor: 'success.50',
//                           }
//                         }}>
//                           <Typography variant="body2" color="text.secondary">Company ID</Typography>
//                           <Typography variant="body1">
//                             {employee.companyId || "Not available"}
//                           </Typography>
//                         </Box>
//                       </Stack>
//                     </Card>
//                   </Stack>
//                 </Grow>
//               </Grid>

             
//             </Grid>

//             {/* Employee's Policy Information */}
//             {firstPolicy && (
//               <Slide direction="up" in={true} timeout={1000}>
//                 <Box sx={{ mt: 4 }}>
//                   <Card sx={{
//                     borderRadius: 4,
//                     overflow: 'hidden',
//                     background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.05) 0%, rgba(156, 39, 176, 0.1) 100%)',
//                     border: '2px solid',
//                     borderColor: 'secondary.100',
//                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                     '&:hover': {
//                       borderColor: 'secondary.main',
//                       transform: 'translateY(-8px)',
//                       boxShadow: '0 16px 32px rgba(156, 39, 176, 0.2)',
//                     }
//                   }}>
//                     <CardHeader
//                       avatar={
//                         <Zoom in={true} timeout={1200}>
//                           <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48 }}>
//                             <BusinessIcon />
//                           </Avatar>
//                         </Zoom>
//                       }
//                       title={
//                         <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
//                           Employee Policy Details
//                         </Typography>
//                       }
//                       action={
//                         <Zoom in={true} timeout={1400}>
//                           <IconButton sx={{ 
//                             color: 'secondary.main',
//                             transition: 'all 0.3s',
//                             '&:hover': {
//                               transform: 'rotate(180deg)',
//                               bgcolor: 'secondary.50',
//                             }
//                           }}>
//                             <VisibilityIcon />
//                           </IconButton>
//                         </Zoom>
//                       }
//                       sx={{ pb: 1 }}
//                     />
                    
//                     <CardContent sx={{ pt: 0 }}>
//                       <Grid container spacing={3}>
//                         <Grid item xs={12} sm={6}>
//                           <Grow in={true} timeout={1000}>
//                             <Paper 
//                               elevation={2}
//                               sx={{ 
//                                 p: 2, 
//                                 bgcolor: 'white',
//                                 borderRadius: 3,
//                                 transition: 'all 0.3s',
//                                 '&:hover': {
//                                   transform: 'scale(1.05)',
//                                   bgcolor: 'secondary.50',
//                                 }
//                               }}
//                             >
//                               <Typography variant="body2" color="text.secondary" gutterBottom>
//                                 Policy ID
//                               </Typography>
//                               <Typography variant="h6" color="secondary.main" sx={{ fontWeight: 'bold' }}>
//                                 {firstPolicy.policyId}
//                               </Typography>
//                             </Paper>
//                           </Grow>
//                         </Grid>
//                         <Grid item xs={12} sm={6}>
//                           <Grow in={true} timeout={1200}>
//                             <Paper 
//                               elevation={2}
//                               sx={{ 
//                                 p: 2, 
//                                 bgcolor: 'white',
//                                 borderRadius: 3,
//                                 transition: 'all 0.3s',
//                                 '&:hover': {
//                                   transform: 'scale(1.05)',
//                                   bgcolor: 'secondary.50',
//                                 }
//                               }}
//                             >
//                               <Typography variant="body2" color="text.secondary" gutterBottom>
//                                 Package ID
//                               </Typography>
//                               <Typography variant="h6" color="secondary.main" sx={{ fontWeight: 'bold' }}>
//                                 {firstPolicy.packageId}
//                               </Typography>
//                             </Paper>
//                           </Grow>
//                         </Grid>
//                         <Grid item xs={12} sm={6}>
//                           <Grow in={true} timeout={1400}>
//                             <Paper 
//                               elevation={2}
//                               sx={{ 
//                                 p: 2, 
//                                 bgcolor: 'white',
//                                 borderRadius: 3,
//                                 transition: 'all 0.3s',
//                                 '&:hover': {
//                                   transform: 'scale(1.05)',
//                                   bgcolor: 'success.50',
//                                 }
//                               }}
//                             >
//                               <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
//                                 <DateRangeIcon fontSize="small" color="success" />
//                                 <Typography variant="body2" color="text.secondary">
//                                   Policy Start Date
//                                 </Typography>
//                               </Stack>
//                               <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
//                                 {firstPolicy.policyStartDate 
//                                   ? new Date(firstPolicy.policyStartDate).toLocaleDateString() 
//                                   : "Not specified"}
//                               </Typography>
//                             </Paper>
//                           </Grow>
//                         </Grid>
//                         <Grid item xs={12} sm={6}>
//                           <Grow in={true} timeout={1600}>
//                             <Paper 
//                               elevation={2}
//                               sx={{ 
//                                 p: 2, 
//                                 bgcolor: 'white',
//                                 borderRadius: 3,
//                                 transition: 'all 0.3s',
//                                 '&:hover': {
//                                   transform: 'scale(1.05)',
//                                   bgcolor: 'error.50',
//                                 }
//                               }}
//                             >
//                               <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
//                                 <DateRangeIcon fontSize="small" color="error" />
//                                 <Typography variant="body2" color="text.secondary">
//                                   Policy End Date
//                                 </Typography>
//                               </Stack>
//                               <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
//                                 {firstPolicy.policyEndDate 
//                                   ? new Date(firstPolicy.policyEndDate).toLocaleDateString() 
//                                   : "Not specified"}
//                               </Typography>
//                             </Paper>
//                           </Grow>
//                         </Grid>
//                       </Grid>
//                     </CardContent>
//                   </Card>
//                 </Box>
//               </Slide>
//             )}

//             {/* Employee's Package info */}
//             {employeePackage ? (
//               <Fade in={true} timeout={1200}>
//                 <Box sx={{ mt: 4 }}>
//                   {renderPackageInfo("Employee's Policy Package", employeePackage)}
//                 </Box>
//               </Fade>
//             ) : firstPolicy ? (
//               <Fade in={true} timeout={1000}>
//                 <Card sx={{ 
//                   mt: 4, 
//                   p: 4, 
//                   textAlign: "center",
//                   borderRadius: 4,
//                   background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 193, 7, 0.2) 100%)',
//                   border: '2px dashed',
//                   borderColor: 'warning.main',
//                 }}>
//                   <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
//                     <CircularProgress 
//                       size={48} 
//                       sx={{ 
//                         color: 'warning.main',
//                         animation: 'spin 2s linear infinite',
//                         '@keyframes spin': {
//                           '0%': { transform: 'rotate(0deg)' },
//                           '100%': { transform: 'rotate(360deg)' },
//                         }
//                       }} 
//                     />
//                     <LocalHospitalIcon 
//                       sx={{ 
//                         position: 'absolute',
//                         top: '50%',
//                         left: '50%',
//                         transform: 'translate(-50%, -50%)',
//                         color: 'warning.main',
//                         fontSize: 24,
//                       }} 
//                     />
//                   </Box>
//                   <Typography variant="h6" color="warning.main" gutterBottom>
//                     Loading Employee Package Details
//                   </Typography>
//                   <LinearProgress 
//                     sx={{ 
//                       mt: 2, 
//                       borderRadius: 2,
//                       height: 6,
//                       bgcolor: 'warning.100',
//                       '& .MuiLinearProgress-bar': {
//                         bgcolor: 'warning.main',
//                       }
//                     }} 
//                   />
//                 </Card>
//               </Fade>
//             ) : (
//               <Zoom in={true} timeout={800}>
//                 <Alert 
//                   severity="info" 
//                   sx={{ 
//                     mt: 4,
//                     borderRadius: 4,
//                     border: '2px solid',
//                     borderColor: 'info.200',
//                     '& .MuiAlert-icon': {
//                       fontSize: 32,
//                     }
//                   }}
//                   icon={<InfoIcon />}
//                 >
//                   <Typography variant="h6" gutterBottom>
//                     No Policy Information
//                   </Typography>
//                   <Typography variant="body2">
//                     No policy information is available for this employee at the moment.
//                   </Typography>
//                 </Alert>
//               </Zoom>
//             )}
//           </CardContent>
//         </Card>
//       </Fade>
//     );
//   };

//   // Enhanced package info renderer
//   const renderPackageInfo = (label, pkg) => {
//     if (!pkg) {
//       return (
//         <Zoom in={true} timeout={600}>
//           <Alert 
//             severity="warning"
//             sx={{
//               borderRadius: 4,
//               border: '2px solid',
//               borderColor: 'warning.200',
//               '& .MuiAlert-icon': {
//                 fontSize: 32,
//               }
//             }}
//             icon={<LocalHospitalIcon />}
//           >
//             <Typography variant="h6" gutterBottom>
//               Package Information Unavailable
//             </Typography>
//             <Typography variant="body2">
//               No {label.toLowerCase()} information is currently available.
//             </Typography>
//           </Alert>
//         </Zoom>
//       );
//     }
    
//     return (
//       <Card sx={{
//         borderRadius: 4,
//         overflow: 'hidden',
//         background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(76, 175, 80, 0.1) 100%)',
//         border: '2px solid',
//         borderColor: 'success.100',
//         transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//         '&:hover': {
//           borderColor: 'success.main',
//           transform: 'scale(1.02)',
//           boxShadow: '0 12px 30px rgba(76, 175, 80, 0.2)',
//         }
//       }}>
//         <CardHeader
//           avatar={
//             <Zoom in={true} timeout={700}>
//               <Avatar sx={{ bgcolor: 'success.main', width: 48, height: 48 }}>
//                 <LocalHospitalIcon />
//               </Avatar>
//             </Zoom>
//           }
//           title={
//             <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'success.main' }}>
//               {label}
//             </Typography>
//           }
//           action={
//             <Zoom in={true} timeout={900}>
//               <Chip 
//                 label="Active" 
//                 color="success"
//                 sx={{ 
//                   borderRadius: 3,
//                   animation: 'glow 2s ease-in-out infinite alternate',
//                   '@keyframes glow': {
//                     '0%': { boxShadow: '0 0 5px rgba(76, 175, 80, 0.5)' },
//                     '100%': { boxShadow: '0 0 20px rgba(76, 175, 80, 0.8)' },
//                   }
//                 }}
//               />
//             </Zoom>
//           }
//           sx={{ pb: 1 }}
//         />
        
//         <CardContent sx={{ pt: 0 }}>
//           <Slide direction="left" in={true} timeout={700}>
//             <Box sx={{ mb: 3 }}>
//               <Typography variant="h5" gutterBottom sx={{ 
//                 fontWeight: 'bold',
//                 background: 'linear-gradient(45deg, #4caf50, #8bc34a)',
//                 backgroundClip: 'text',
//                 WebkitBackgroundClip: 'text',
//                 WebkitTextFillColor: 'transparent',
//               }}>
//                 {pkg.name || "Unnamed Package"}
//               </Typography>
//               <Paper 
//                 elevation={0}
//                 sx={{ 
//                   p: 2, 
//                   bgcolor: 'success.50', 
//                   borderRadius: 3,
//                   border: '1px solid',
//                   borderColor: 'success.200',
//                 }}
//               >
//                 <Typography variant="body1" color="text.secondary">
//                   {pkg.description || "No description available"}
//                 </Typography>
//               </Paper>
//             </Box>
//           </Slide>
          
//           {pkg.coverage && (
//             <Zoom in={true} timeout={800}>
//               <Box sx={{ mb: 3, textAlign: 'center' }}>
//                 <Paper 
//                   elevation={4}
//                   sx={{ 
//                     p: 3,
//                     borderRadius: 4,
//                     background: 'linear-gradient(45deg, #4caf50, #66bb6a)',
//                     color: 'white',
//                     transition: 'all 0.4s',
//                     '&:hover': {
//                       transform: 'scale(1.1) rotate(-2deg)',
//                       boxShadow: '0 12px 30px rgba(76, 175, 80, 0.4)',
//                     }
//                   }}
//                 >
//                   <LocalHospitalIcon sx={{ fontSize: 32, mb: 1 }} />
//                   <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
//                     {pkg.coverage}
//                   </Typography>
//                   <Typography variant="body2" sx={{ opacity: 0.9 }}>
//                     Coverage Amount
//                   </Typography>
//                 </Paper>
//               </Box>
//             </Zoom>
//           )}
          
//           {pkg.benefits && Array.isArray(pkg.benefits) && pkg.benefits.length > 0 && (
//             <Box>
//               <Typography variant="h6" gutterBottom sx={{ 
//                 display: 'flex', 
//                 alignItems: 'center', 
//                 gap: 1,
//                 color: 'success.main',
//                 fontWeight: 'bold',
//               }}>
//                 <StarIcon />
//                 Benefits & Features
//               </Typography>
//               <Grid container spacing={2}>
//                 {pkg.benefits.map((benefit, idx) => (
//                   <Grid item xs={12} sm={6} md={4} key={idx}>
//                     <Grow in={true} timeout={400 + idx * 150}>
//                       <Card
//                         elevation={2}
//                         sx={{
//                           p: 2,
//                           borderRadius: 3,
//                           bgcolor: 'white',
//                           border: '2px solid',
//                           borderColor: 'success.100',
//                           transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                           cursor: 'pointer',
//                           '&:hover': {
//                             transform: 'translateY(-8px) rotate(1deg)',
//                             borderColor: 'success.main',
//                             bgcolor: 'success.50',
//                             boxShadow: '0 8px 20px rgba(76, 175, 80, 0.3)',
//                           }
//                         }}
//                       >
//                         <Stack direction="row" alignItems="center" spacing={2}>
//                           <Avatar sx={{ bgcolor: 'success.main', width: 32, height: 32 }}>
//                             <CheckCircleIcon sx={{ fontSize: 20 }} />
//                           </Avatar>
//                           <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
//                             {benefit}
//                           </Typography>
//                         </Stack>
//                       </Card>
//                     </Grow>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Box>
//           )}
//         </CardContent>
//       </Card>
//     );
//   };

//   // Enhanced action buttons
//   const renderActionButtons = (appointment) => {
//     if (activeStatusTab !== "PENDING") return null;

//     return (
//       <Slide direction="left" in={true} timeout={700}>
//         <ButtonGroup 
//           variant="contained" 
//           sx={{ 
//             borderRadius: 3,
//             overflow: 'hidden',
//             boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
//           }}
//         >
//           <Tooltip title="Verify Appointment">
//             <Button
//               color="success"
//               startIcon={<CheckCircleIcon />}
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleActionClick(appointment.appointmentId, "VERIFIED");
//               }}
//               sx={{ 
//                 px: 3,
//                 transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                 '&:hover': {
//                   transform: 'translateY(-3px)',
//                   boxShadow: '0 6px 20px rgba(76, 175, 80, 0.4)',
//                 }
//               }}
//             >
//               Verify
//             </Button>
//           </Tooltip>
//           <Tooltip title="Reject Appointment">
//             <Button
//               color="error"
//               startIcon={<CancelIcon />}
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleActionClick(appointment.appointmentId, "REJECTED");
//               }}
//               sx={{ 
//                 px: 3,
//                 transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                 '&:hover': {
//                   transform: 'translateY(-3px)',
//                   boxShadow: '0 6px 20px rgba(244, 67, 54, 0.4)',
//                 }
//               }}
//             >
//               Reject
//             </Button>
//           </Tooltip>
//         </ButtonGroup>
//       </Slide>
//     );
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 4, position: 'relative' }}>
//       {/* Enhanced Header */}
//       <Slide direction="down" in={true} timeout={800}>
//         <Paper 
//           elevation={8} 
//           sx={{ 
//             p: 4, 
//             mb: 4, 
//             borderRadius: 6,
//             background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0.2) 50%, rgba(25, 118, 210, 0.1) 100%)',
//             border: '2px solid',
//             borderColor: 'primary.100',
//             position: 'relative',
//             overflow: 'hidden',
//             '&::before': {
//               content: '""',
//               position: 'absolute',
//               top: 0,
//               left: 0,
//               right: 0,
//               height: 4,
//               background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6, #90caf9)',
//             },
//             transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
//             '&:hover': {
//               transform: 'translateY(-8px)',
//               boxShadow: '0 25px 50px rgba(25, 118, 210, 0.3)',
//             }
//           }}
//         >
//           <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 2 }}>
//             <Zoom in={true} timeout={1000}>
//               <Badge
//                 badgeContent={appointments.length}
//                 color="secondary"
//                 max={999}
//                 sx={{
//                   '& .MuiBadge-badge': {
//                     fontSize: '0.75rem',
//                     fontWeight: 'bold',
//                     animation: 'bounce 2s ease-in-out infinite',
//                     '@keyframes bounce': {
//                       '0%, 20%, 53%, 80%, 100%': { transform: 'translate3d(0,0,0)' },
//                       '40%, 43%': { transform: 'translate3d(0,-10px,0)' },
//                       '70%': { transform: 'translate3d(0,-5px,0)' },
//                       '90%': { transform: 'translate3d(0,-2px,0)' },
//                     }
//                   }
//                 }}
//               >
//                 <Avatar sx={{ 
//                   bgcolor: "primary.main", 
//                   width: 64, 
//                   height: 64,
//                   transition: 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                   '&:hover': {
//                     transform: 'rotate(720deg) scale(1.2)',
//                     bgcolor: 'secondary.main',
//                   }
//                 }}>
//                   <EventIcon sx={{ fontSize: 32 }} />
//                 </Avatar>
//               </Badge>
//             </Zoom>
            
//             <Box sx={{ flex: 1 }}>
//               <Typography variant="h3" sx={{ 
//                 fontWeight: 'bold',
//                 background: 'linear-gradient(45deg, #1976d2, #42a5f5, #64b5f6)',
//                 backgroundClip: 'text',
//                 WebkitBackgroundClip: 'text',
//                 WebkitTextFillColor: 'transparent',
//                 mb: 1,
//               }}>
//                 Appointments Verification Center
//               </Typography>
              
//               <Stack direction="row" spacing={3} alignItems="center">
//                 <Chip 
//                   label={`Agency: ${agencyId ?? "N/A"}`}
//                   color="primary"
//                   variant="outlined"
//                   sx={{ 
//                     borderRadius: 3,
//                     fontWeight: 'bold',
//                     transition: 'all 0.3s',
//                     '&:hover': {
//                       transform: 'scale(1.1)',
//                       bgcolor: 'primary.50',
//                     }
//                   }}
//                 />
//                 <Chip 
//                   label={`Year: ${currentYear}`}
//                   color="secondary"
//                   variant="outlined"
//                   sx={{ 
//                     borderRadius: 3,
//                     fontWeight: 'bold',
//                     transition: 'all 0.3s',
//                     '&:hover': {
//                       transform: 'scale(1.1)',
//                       bgcolor: 'secondary.50',
//                     }
//                   }}
//                 />
//                 <Chip 
//                   label={`Status: ${activeStatusTab}`}
//                   color="info"
//                   sx={{ 
//                     borderRadius: 3,
//                     fontWeight: 'bold',
//                     animation: 'pulse 2s ease-in-out infinite',
//                   }}
//                 />
//               </Stack>
//             </Box>
            
//             <Stack direction="row" spacing={2}>
//               <Tooltip title="Search Appointments">
//                 <IconButton 
//                   onClick={() => setFilterDrawerOpen(true)}
//                   sx={{
//                     bgcolor: 'primary.50',
//                     transition: 'all 0.3s',
//                     '&:hover': {
//                       transform: 'rotate(90deg) scale(1.2)',
//                       bgcolor: 'primary.100',
//                     }
//                   }}
//                 >
//                   <SearchIcon />
//                 </IconButton>
//               </Tooltip>
              
//               <Tooltip title="Refresh Data">
//                 <IconButton 
//                   onClick={handleRefresh} 
//                   disabled={refreshing}
//                   sx={{
//                     bgcolor: 'success.50',
//                     transition: 'all 0.3s',
//                     '&:hover': {
//                       transform: 'rotate(360deg) scale(1.2)',
//                       bgcolor: 'success.100',
//                     }
//                   }}
//                 >
//                   <RefreshIcon sx={{ 
//                     animation: refreshing ? 'spin 1s linear infinite' : 'none',
//                     '@keyframes spin': {
//                       '0%': { transform: 'rotate(0deg)' },
//                       '100%': { transform: 'rotate(360deg)' },
//                     }
//                   }} />
//                 </IconButton>
//               </Tooltip>
//             </Stack>
//           </Stack>
//         </Paper>
//       </Slide>

//       {/* Enhanced Status Tabs */}
//       <Fade in={true} timeout={1000}>
//         <Paper 
//           elevation={6} 
//           sx={{ 
//             mb: 4,
//             overflow: 'hidden',
//             borderRadius: 4,
//             background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
//             backdropFilter: 'blur(10px)',
//           }}
//         >
//           <Collapse in={tabLoading} timeout={300}>
//             <LinearProgress 
//               sx={{ 
//                 height: 4,
//                 '& .MuiLinearProgress-bar': {
//                   background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)',
//                 }
//               }} 
//             />
//           </Collapse>
          
//           <Tabs
//             value={activeStatusTab}
//             onChange={(_, newValue) => {
//               setActiveStatusTab(newValue);
//               setError(null);
//               setSuccessMsg(null);
//               setExpandedId(false);
//               setAnimationTrigger(prev => prev + 1);
//             }}
//             variant="scrollable"
//             scrollButtons="auto"
//             sx={{
//               "& .MuiTab-root": {
//                 minHeight: 80,
//                 textTransform: "none",
//                 fontWeight: "bold",
//                 borderRadius: '12px 12px 0 0',
//                 margin: '0 4px',
//                 transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                 '&:hover': {
//                   transform: 'translateY(-8px)',
//                   bgcolor: 'action.hover',
//                   boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
//                 },
//                 '&.Mui-selected': {
//                   transform: 'scale(1.1) translateY(-4px)',
//                   bgcolor: 'primary.50',
//                   color: 'primary.main',
//                   boxShadow: '0 8px 25px rgba(25, 118, 210, 0.3)',
//                 }
//               },
//             }}
//           >
//             {STATUS_OPTIONS.map((status, index) => (
//               <Tab
//                 key={status}
//                 label={
//                   <Zoom in={true} timeout={400 + index * 100}>
//                     <Stack alignItems="center" spacing={1}>
//                       <Badge 
//                         badgeContent={
//                           <Avatar sx={{ width: 24, height: 24, bgcolor: 'transparent' }}>
//                             {STATUS_ICONS[status]}
//                           </Avatar>
//                         }
//                         color="primary"
//                         sx={{
//                           '& .MuiBadge-badge': {
//                             bgcolor: 'transparent',
//                             color: 'inherit',
//                           }
//                         }}
//                       >
//                         <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                           {status}
//                         </Typography>
//                       </Badge>
                      
//                       <Chip
//                         label={`${status === activeStatusTab ? filteredAppointments.length : 0} items`}
//                         size="small"
//                         color={status === activeStatusTab ? "primary" : "default"}
//                         sx={{ 
//                           borderRadius: 3,
//                           fontSize: '0.75rem',
//                           transition: 'all 0.3s',
//                           '&:hover': {
//                             transform: 'scale(1.2)',
//                           }
//                         }}
//                       />
//                     </Stack>
//                   </Zoom>
//                 }
//                 value={status}
//               />
//             ))}
//           </Tabs>
//         </Paper>
//       </Fade>

//       {/* Enhanced Loading Indicator */}
//       {loading && (
//         <Backdrop open={loading} sx={{ zIndex: 1300, bgcolor: 'rgba(0,0,0,0.7)' }}>
//           <Stack alignItems="center" spacing={4}>
//             <Box sx={{ position: 'relative' }}>
//               <CircularProgress 
//                 size={80} 
//                 thickness={4}
//                 sx={{ 
//                   color: 'primary.main',
//                   animation: 'pulse 2s ease-in-out infinite',
//                 }} 
//               />
//               <CircularProgress 
//                 size={100} 
//                 thickness={2}
//                 variant="determinate" 
//                 value={75}
//                 sx={{ 
//                   color: 'secondary.main',
//                   position: 'absolute',
//                   top: -10,
//                   left: -10,
//                   animation: 'rotate 3s linear infinite',
//                   '@keyframes rotate': {
//                     '0%': { transform: 'rotate(0deg)' },
//                     '100%': { transform: 'rotate(360deg)' },
//                   }
//                 }} 
//               />
//               <Avatar
//                 sx={{
//                   position: 'absolute',
//                   top: '50%',
//                   left: '50%',
//                   transform: 'translate(-50%, -50%)',
//                   bgcolor: 'primary.main',
//                   width: 48,
//                   height: 48,
//                 }}
//               >
//                 <EventIcon />
//               </Avatar>
//             </Box>
            
//             <Paper 
//               elevation={4}
//               sx={{ 
//                 p: 3, 
//                 borderRadius: 4,
//                 bgcolor: 'rgba(255,255,255,0.9)',
//                 backdropFilter: 'blur(10px)',
//               }}
//             >
//               <Typography variant="h5" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
//                 Loading Appointments
//               </Typography>
//               <Typography variant="body1" color="text.secondary">
//                 Please wait while we fetch your appointment data...
//               </Typography>
//               <LinearProgress 
//                 sx={{ 
//                   mt: 2, 
//                   borderRadius: 2,
//                   height: 6,
//                   '& .MuiLinearProgress-bar': {
//                     background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)',
//                   }
//                 }} 
//               />
//             </Paper>
//           </Stack>
//         </Backdrop>
//       )}

//       {/* Error Message */}
//       {error && (
//         <Slide direction="left" in={!!error} timeout={500}>
//           <Alert 
//             severity="error" 
//             sx={{ 
//               mb: 3,
//               borderRadius: 4,
//               border: '2px solid',
//               borderColor: 'error.200',
//               bgcolor: 'error.50',
//               transition: 'all 0.3s',
//               '&:hover': {
//                 transform: 'scale(1.02)',
//                 boxShadow: '0 8px 20px rgba(244, 67, 54, 0.2)',
//               },
//               '& .MuiAlert-icon': {
//                 fontSize: 32,
//               }
//             }}
//             action={
//               <IconButton 
//                 onClick={() => setError(null)}
//                 sx={{ 
//                   transition: 'all 0.3s',
//                   '&:hover': {
//                     transform: 'rotate(90deg)',
//                   }
//                 }}
//               >
//                 <CloseIcon />
//               </IconButton>
//             }
//           >
//             <Typography variant="h6" gutterBottom>Error Loading Data</Typography>
//             <Typography variant="body2">{error}</Typography>
//           </Alert>
//         </Slide>
//       )}

//       {/* No Appointments */}
//       {!loading && !error && filteredAppointments.length === 0 && (
//         <Zoom in={true} timeout={800}>
//           <Card sx={{ 
//             p: 8, 
//             textAlign: "center",
//             borderRadius: 6,
//             background: 'linear-gradient(135deg, rgba(158, 158, 158, 0.1) 0%, rgba(158, 158, 158, 0.2) 100%)',
//             border: '2px dashed',
//             borderColor: 'grey.300',
//             transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
//             '&:hover': {
//               transform: 'translateY(-12px)',
//               boxShadow: '0 20px 40px rgba(158, 158, 158, 0.3)',
//               borderColor: 'grey.400',
//             }
//           }}>
//             <Box sx={{ mb: 4 }}>
//               <Zoom in={true} timeout={1000}>
//                 <Avatar sx={{ 
//                   width: 120, 
//                   height: 120, 
//                   bgcolor: 'grey.100',
//                   mx: 'auto',
//                   mb: 3,
//                   transition: 'all 0.5s',
//                   '&:hover': {
//                     transform: 'rotate(360deg) scale(1.1)',
//                     bgcolor: 'grey.200',
//                   }
//                 }}>
//                   <EventIcon sx={{ fontSize: 64, color: "grey.400" }} />
//                 </Avatar>
//               </Zoom>
              
//               <Typography variant="h3" color="text.secondary" gutterBottom sx={{ fontWeight: 'bold' }}>
//                 No Appointments Found
//               </Typography>
//               <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
//                 There are no appointments with <strong>{activeStatusTab.toLowerCase()}</strong> status.
//               </Typography>
              
//               <Stack direction="row" spacing={2} justifyContent="center">
//                 <Button 
//                   variant="outlined" 
//                   startIcon={<RefreshIcon />}
//                   onClick={handleRefresh}
//                   sx={{ 
//                     borderRadius: 3,
//                     px: 4,
//                     py: 1.5,
//                     transition: 'all 0.3s',
//                     '&:hover': {
//                       transform: 'translateY(-3px)',
//                       boxShadow: '0 6px 15px rgba(25, 118, 210, 0.3)',
//                     }
//                   }}
//                 >
//                   Refresh Data
//                 </Button>
//                 <Button 
//                   variant="contained" 
//                   startIcon={<FilterIcon />}
//                   onClick={() => setFilterDrawerOpen(true)}
//                   sx={{ 
//                     borderRadius: 3,
//                     px: 4,
//                     py: 1.5,
//                     transition: 'all 0.3s',
//                     '&:hover': {
//                       transform: 'translateY(-3px)',
//                       boxShadow: '0 6px 15px rgba(25, 118, 210, 0.4)',
//                     }
//                   }}
//                 >
//                   Try Different Filter
//                 </Button>
//               </Stack>
//             </Box>
//           </Card>
//         </Zoom>
//       )}

//       {/* Enhanced Appointments List */}
//       {!loading && !error && filteredAppointments.length > 0 && (
//         <Stack spacing={3}>
//           {filteredAppointments.map((appointment, index) => {
//             const employee = employeeCache[appointment.employeeId] || null;
//             const appointmentPackage = packageCache[appointment.packageId] || null;
//             const statusColor = STATUS_COLORS[appointment.status] || STATUS_COLORS.PENDING;
//             const isBookmarked = bookmarkedAppointments.has(appointment.appointmentId);
//             const isHovered = hoveredCard === appointment.appointmentId;

//             return (
//               <Grow
//                 key={`${appointment.appointmentId}-${animationTrigger}`}
//                 in={true}
//                 timeout={300 + index * 100}
//               >
//                 <Card
//                   sx={{
//                     borderRadius: 4,
//                     overflow: "hidden",
//                     transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
//                     cursor: 'pointer',
//                     background: isHovered 
//                       ? 'linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(25, 118, 210, 0.1) 100%)'
//                       : 'white',
//                     border: '2px solid',
//                     borderColor: isHovered ? 'primary.200' : 'grey.200',
//                     '&:hover': {
//                       transform: 'translateX(12px) translateY(-8px)',
//                       boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
//                       borderColor: 'primary.main',
//                     },
//                   }}
//                   onMouseEnter={() => setHoveredCard(appointment.appointmentId)}
//                   onMouseLeave={() => setHoveredCard(null)}
//                 >
//                   {/* Status Color Bar */}
//                   <Box sx={{ 
//                     height: 6, 
//                     bgcolor: statusColor.color,
//                     background: `linear-gradient(90deg, ${statusColor.color}, ${statusColor.bg})`,
//                   }} />
                  
//                   <Accordion
//                     expanded={expandedId === appointment.appointmentId}
//                     onChange={handleAccordionChange(appointment.appointmentId)}
//                     sx={{
//                       boxShadow: 'none',
//                       "&:before": { display: "none" },
//                       bgcolor: 'transparent',
//                     }}
//                   >
//                     <AccordionSummary
//                       expandIcon={
//                         <Zoom in={true} timeout={500}>
//                           <IconButton sx={{
//                             transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                             '&:hover': {
//                               transform: 'scale(1.3) rotate(180deg)',
//                               bgcolor: 'primary.50',
//                             }
//                           }}>
//                             <ExpandMoreIcon />
//                           </IconButton>
//                         </Zoom>
//                       }
//                       sx={{
//                         minHeight: 100,
//                         transition: 'all 0.3s',
//                         "& .MuiAccordionSummary-content": {
//                           margin: "20px 0",
//                         },
//                       }}
//                     >
//                       <Grid container spacing={3} alignItems="center">
//                         <Grid item xs={12} sm={3}>
//                           <Slide direction="right" in={true} timeout={400 + index * 50}>
//                             <Stack direction="row" alignItems="center" spacing={2}>
//                               <Badge
//                                 badgeContent={isBookmarked ? <BookmarkIcon sx={{ fontSize: 16 }} /> : null}
//                                 color="secondary"
//                                 sx={{
//                                   '& .MuiBadge-badge': {
//                                     bgcolor: 'transparent',
//                                     color: 'secondary.main',
//                                   }
//                                 }}
//                               >
//                                 <Avatar sx={{ 
//                                   bgcolor: 'primary.main',
//                                   width: 48,
//                                   height: 48,
//                                   transition: 'all 0.3s',
//                                   '&:hover': {
//                                     transform: 'rotate(15deg) scale(1.1)',
//                                   }
//                                 }}>
//                                   <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                                     {appointment.appointmentId.toString().slice(-2)}
//                                   </Typography>
//                                 </Avatar>
//                               </Badge>
                              
//                               <Box>
//                                 <Typography variant="h6" color="primary" sx={{
//                                   fontWeight: 'bold',
//                                   transition: 'all 0.2s',
//                                   '&:hover': {
//                                     transform: 'scale(1.05)',
//                                   }
//                                 }}>
//                                   #{appointment.appointmentId}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary">
//                                   {employee?.name || (
//                                     <Stack direction="row" alignItems="center" spacing={1}>
//                                       <CircularProgress size={16} />
//                                       <span>Loading...</span>
//                                     </Stack>
//                                   )}
//                                 </Typography>
//                               </Box>
//                             </Stack>
//                           </Slide>
//                         </Grid>
                        
//                         <Grid item xs={12} sm={3}>
//                           <Slide direction="up" in={true} timeout={500 + index * 50}>
//                             <Paper 
//                               elevation={isHovered ? 4 : 1}
//                               sx={{ 
//                                 p: 2,
//                                 borderRadius: 3,
//                                 bgcolor: isHovered ? 'primary.50' : 'grey.50',
//                                 transition: 'all 0.3s',
//                                 '&:hover': {
//                                   transform: 'scale(1.05)',
//                                 }
//                               }}
//                             >
//                               <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
//                                 <DateRangeIcon fontSize="small" color="primary" />
//                                 <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'medium' }}>
//                                   Booking Date
//                                 </Typography>
//                               </Stack>
//                               <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                                 {appointment.bookingDate
//                                   ? new Date(appointment.bookingDate).toLocaleDateString()
//                                   : "N/A"}
//                               </Typography>
//                             </Paper>
//                           </Slide>
//                         </Grid>
                        
//                         <Grid item xs={12} sm={3}>
//                           <Zoom in={true} timeout={600 + index * 50}>
//                             <Paper 
//                               elevation={isHovered ? 6 : 2}
//                               sx={{ 
//                                 p: 2,
//                                 borderRadius: 3,
//                                 bgcolor: statusColor.bg,
//                                 border: '2px solid',
//                                 borderColor: statusColor.border,
//                                 transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//                                 '&:hover': {
//                                   transform: 'scale(1.1) rotate(3deg)',
//                                   boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
//                                 }
//                               }}
//                             >
//                               <Stack direction="row" alignItems="center" spacing={1}>
//                                 <Avatar sx={{ 
//                                   bgcolor: statusColor.color, 
//                                   width: 32, 
//                                   height: 32,
//                                   color: 'white',
//                                 }}>
//                                   {STATUS_ICONS[appointment.status]}
//                                 </Avatar>
//                                 <Typography 
//                                   variant="h6" 
//                                   sx={{ 
//                                     color: statusColor.color,
//                                     fontWeight: 'bold',
//                                   }}
//                                 >
//                                   {appointment.status}
//                                 </Typography>
//                               </Stack>
//                             </Paper>
//                           </Zoom>
//                         </Grid>
                        
//                         <Grid item xs={12} sm={3}>
//                           <Stack direction="row" spacing={1} justifyContent="flex-end" alignItems="center">
//                             <Tooltip title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}>
//                               <IconButton
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   toggleBookmark(appointment.appointmentId);
//                                 }}
//                                 sx={{
//                                   color: isBookmarked ? 'secondary.main' : 'grey.400',
//                                   transition: 'all 0.3s',
//                                   '&:hover': {
//                                     transform: 'scale(1.3)',
//                                     color: 'secondary.main',
//                                   }
//                                 }}
//                               >
//                                 {isBookmarked ? <BookmarkIcon /> : <BookmarkIcon />}
//                               </IconButton>
//                             </Tooltip>
//                             {renderActionButtons(appointment)}
//                           </Stack>
//                         </Grid>
//                       </Grid>
//                     </AccordionSummary>

//                     <AccordionDetails sx={{ p: 4, bgcolor: 'grey.25' }}>
//                       <Fade in={expandedId === appointment.appointmentId} timeout={500}>
//                         <Box>
//                           {/* Employee Details */}
//                           {renderEmployeeDetails(employee)}

//                           {/* Appointment Package */}
//                           {appointment.packageId && (
//                             <Slide direction="up" in={true} timeout={800}>
//                               <Box sx={{ mb: 4 }}>
//                                 {renderPackageInfo("Appointment Package", appointmentPackage)}
//                               </Box>
//                             </Slide>
//                           )}

//                           {/* Status History */}
//                           <Slide direction="left" in={true} timeout={1000}>
//                             <Card sx={{
//                               borderRadius: 4,
//                               background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.05) 0%, rgba(255, 193, 7, 0.1) 100%)',
//                               border: '2px solid',
//                               borderColor: 'warning.100',
//                               transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                               '&:hover': {
//                                 transform: 'translateY(-8px)',
//                                 boxShadow: '0 16px 32px rgba(255, 193, 7, 0.2)',
//                                 borderColor: 'warning.300',
//                               }
//                             }}>
//                               <CardHeader
//                                 avatar={
//                                   <Zoom in={true} timeout={1200}>
//                                     <Avatar sx={{ bgcolor: 'warning.main', width: 48, height: 48 }}>
//                                       <TimelineIcon />
//                                     </Avatar>
//                                   </Zoom>
//                                 }
//                                 title={
//                                   <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
//                                     Status History & Timeline
//                                   </Typography>
//                                 }
//                                 action={
//                                   <Chip 
//                                     label="Live Updates" 
//                                     color="warning"
//                                     sx={{ 
//                                       animation: 'glow 2s ease-in-out infinite alternate',
//                                       '@keyframes glow': {
//                                         '0%': { boxShadow: '0 0 5px rgba(255, 193, 7, 0.5)' },
//                                         '100%': { boxShadow: '0 0 20px rgba(255, 193, 7, 0.8)' },
//                                       }
//                                     }}
//                                   />
//                                 }
//                               />
//                               <CardContent sx={{ pt: 0 }}>
//                                 {renderStatusHistory(appointment.statusHistory)}
//                               </CardContent>
//                             </Card>
//                           </Slide>
//                         </Box>
//                       </Fade>
//                     </AccordionDetails>
//                   </Accordion>
//                 </Card>
//               </Grow>
//             );
//           })}
//         </Stack>
//       )}

//       {/* Enhanced Search/Filter Drawer */}
//       <SwipeableDrawer
//         anchor="right"
//         open={filterDrawerOpen}
//         onClose={() => setFilterDrawerOpen(false)}
//         onOpen={() => setFilterDrawerOpen(true)}
//         sx={{
//           '& .MuiDrawer-paper': {
//             width: 400,
//             p: 3,
//             background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
//             backdropFilter: 'blur(10px)',
//           }
//         }}
//       >
//         <Stack spacing={3}>
//           <Stack direction="row" alignItems="center" justifyContent="space-between">
//             <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
//               Search & Filter
//             </Typography>
//             <IconButton 
//               onClick={() => setFilterDrawerOpen(false)}
//               sx={{
//                 transition: 'all 0.3s',
//                 '&:hover': {
//                   transform: 'rotate(90deg)',
//                   bgcolor: 'error.50',
//                 }
//               }}
//             >
//               <CloseIcon />
//             </IconButton>
//           </Stack>
          
//           <Divider />
          
//           <TextField
//             fullWidth
//             label="Search Appointments"
//             variant="outlined"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             InputProps={{
//               startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
//             }}
//             sx={{
//               '& .MuiOutlinedInput-root': {
//                 borderRadius: 3,
//                 transition: 'all 0.3s',
//                 '&:hover': {
//                   transform: 'scale(1.02)',
//                 },
//                 '&.Mui-focused': {
//                   transform: 'scale(1.02)',
//                   boxShadow: '0 4px 15px rgba(25, 118, 210, 0.2)',
//                 }
//               }
//             }}
//             placeholder="Search by ID, employee name, email, or status..."
//           />
          
//           <Paper 
//             elevation={2}
//             sx={{ 
//               p: 3, 
//               borderRadius: 3,
//               bgcolor: 'primary.50',
//               border: '1px solid',
//               borderColor: 'primary.100',
//             }}
//           >
//             <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', fontWeight: 'bold' }}>
//               Quick Stats
//             </Typography>
//             <Grid container spacing={2}>
//               <Grid item xs={6}>
//                 <Paper elevation={1} sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                   <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
//                     {filteredAppointments.length}
//                   </Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     Results Found
//                   </Typography>
//                 </Paper>
//               </Grid>
//               <Grid item xs={6}>
//                 <Paper elevation={1} sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                   <Typography variant="h4" color="secondary" sx={{ fontWeight: 'bold' }}>
//                     {appointments.length}
//                   </Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     Total Items
//                   </Typography>
//                 </Paper>
//               </Grid>
//             </Grid>
//           </Paper>
          
//           <Button
//             fullWidth
//             variant="contained"
//             size="large"
//             onClick={() => {
//               setSearchQuery("");
//               setFilterDrawerOpen(false);
//             }}
//             sx={{
//               borderRadius: 3,
//               py: 1.5,
//               transition: 'all 0.3s',
//               '&:hover': {
//                 transform: 'translateY(-3px)',
//                 boxShadow: '0 8px 20px rgba(25, 118, 210, 0.4)',
//               }
//             }}
//           >
//             Clear All Filters
//           </Button>
//         </Stack>
//       </SwipeableDrawer>

//       {/* Action Confirmation Dialog */}
//       <Dialog
//         open={actionDialogOpen}
//         onClose={() => setActionDialogOpen(false)}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{
//           sx: {
//             borderRadius: 4,
//             background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
//             backdropFilter: 'blur(10px)',
//           }
//         }}
//       >
//         <DialogTitle sx={{ pb: 1 }}>
//           <Stack direction="row" alignItems="center" spacing={2}>
//             <Avatar sx={{ 
//               bgcolor: actionType === 'VERIFIED' ? 'success.main' : 'error.main',
//               width: 48,
//               height: 48,
//             }}>
//               {actionType === 'VERIFIED' ? <CheckCircleIcon /> : <CancelIcon />}
//             </Avatar>
//             <Box>
//               <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
//                 Confirm {actionType === 'VERIFIED' ? 'Verification' : 'Rejection'}
//               </Typography>
//               <Typography variant="body2" color="text.secondary">
//                 Appointment #{selectedAppointment}
//               </Typography>
//             </Box>
//           </Stack>
//         </DialogTitle>
        
//         <DialogContent>
//           <TextField
//             fullWidth
//             multiline
//             rows={4}
//             label="Reason (Optional)"
//             variant="outlined"
//             value={actionReason}
//             onChange={(e) => setActionReason(e.target.value)}
//             placeholder={`Enter reason for ${actionType.toLowerCase()}...`}
//             sx={{
//               mt: 2,
//               '& .MuiOutlinedInput-root': {
//                 borderRadius: 3,
//               }
//             }}
//           />
//         </DialogContent>
        
//         <DialogActions sx={{ p: 3, pt: 0 }}>
//           <Button 
//             onClick={() => setActionDialogOpen(false)}
//             variant="outlined"
//             sx={{ 
//               borderRadius: 3,
//               px: 3,
//               transition: 'all 0.3s',
//               '&:hover': {
//                 transform: 'translateY(-2px)',
//               }
//             }}
//           >
//             Cancel
//           </Button>
//           <Button 
//             onClick={confirmAction}
//             variant="contained"
//             color={actionType === 'VERIFIED' ? 'success' : 'error'}
//             sx={{ 
//               borderRadius: 3,
//               px: 4,
//               transition: 'all 0.3s',
//               '&:hover': {
//                 transform: 'translateY(-2px)',
//                 boxShadow: 4,
//               }
//             }}
//           >
//             Confirm {actionType === 'VERIFIED' ? 'Verification' : 'Rejection'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Enhanced Success Snackbar */}
//       <Snackbar 
//         open={!!successMsg} 
//         autoHideDuration={5000} 
//         onClose={() => setSuccessMsg(null)}
//         TransitionComponent={Slide}
//         TransitionProps={{ direction: 'up' }}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert 
//           severity="success" 
//           variant="filled"
//           onClose={() => setSuccessMsg(null)}
//           sx={{
//             borderRadius: 3,
//             minWidth: 300,
//             animation: 'bounce 0.6s ease-in-out',
//             '@keyframes bounce': {
//               '0%, 20%, 53%, 80%, 100%': { transform: 'translate3d(0,0,0)' },
//               '40%, 43%': { transform: 'translate3d(0,-10px,0)' },
//               '70%': { transform: 'translate3d(0,-5px,0)' },
//               '90%': { transform: 'translate3d(0,-2px,0)' },
//             }
//           }}
//           icon={
//             <Avatar sx={{ bgcolor: 'success.light', width: 32, height: 32 }}>
//               <CheckCircleIcon />
//             </Avatar>
//           }
//         >
//           <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
//             Success!
//           </Typography>
//           <Typography variant="body2">
//             {successMsg}
//           </Typography>
//         </Alert>
//       </Snackbar>

//       {/* Floating Speed Dial for Quick Actions */}
//       <SpeedDial
//         ariaLabel="Quick Actions"
//         sx={{ 
//           position: 'fixed', 
//           bottom: 24, 
//           right: 24,
//           '& .MuiFab-primary': {
//             bgcolor: 'primary.main',
//             '&:hover': {
//               bgcolor: 'primary.dark',
//               transform: 'scale(1.1)',
//             }
//           }
//         }}
//         icon={<SpeedDialIcon />}
//       >
//         <SpeedDialAction
//           icon={<RefreshIcon />}
//           tooltipTitle="Refresh"
//           onClick={handleRefresh}
//           sx={{
//             '&:hover': {
//               transform: 'scale(1.1)',
//             }
//           }}
//         />
//         <SpeedDialAction
//           icon={<SearchIcon />}
//           tooltipTitle="Search"
//           onClick={() => setFilterDrawerOpen(true)}
//           sx={{
//             '&:hover': {
//               transform: 'scale(1.1)',
//             }
//           }}
//         />
//         <SpeedDialAction
//           icon={<PrintIcon />}
//           tooltipTitle="Print"
//           onClick={() => window.print()}
//           sx={{
//             '&:hover': {
//               transform: 'scale(1.1)',
//             }
//           }}
//         />
//         <SpeedDialAction
//           icon={<ShareIcon />}
//           tooltipTitle="Share"
//           onClick={() => {
//             if (navigator.share) {
//               navigator.share({
//                 title: 'Appointments Verification',
//                 text: `${filteredAppointments.length} appointments found`,
//                 url: window.location.href,
//               });
//             }
//           }}
//           sx={{
//             '&:hover': {
//               transform: 'scale(1.1)',
//             }
//           }}
//         />
//       </SpeedDial>

//       {/* Scroll to Top Button */}
//       <Zoom in={true}>
//         <IconButton
//           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           sx={{
//             position: 'fixed',
//             bottom: 24,
//             left: 24,
//             bgcolor: 'secondary.main',
//             color: 'white',
//             width: 56,
//             height: 56,
//             transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
//             '&:hover': {
//               bgcolor: 'secondary.dark',
//               transform: 'scale(1.2) rotate(360deg)',
//             }
//           }}
//         >
//           <KeyboardArrowUpIcon />
//         </IconButton>
//       </Zoom>
//     </Container>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  CircularProgress,
  Snackbar,
  Alert,
  Stack,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Tabs,
  Tab,
  Grid,
  Paper,
  Chip,
  Avatar,
  Container,
  Fade,
  Slide,
  Zoom,
  Grow,
  Collapse,
  LinearProgress,
  IconButton,
  Tooltip,
  Badge,
  Skeleton,
  Divider,
  ButtonGroup,
  CardHeader,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Backdrop,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  SwipeableDrawer,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  AlertTitle,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Event as EventIcon,
  LocalHospital as LocalHospitalIcon,
  Refresh as RefreshIcon,
  Timeline as TimelineIcon,
  Info as InfoIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Work as WorkIcon,
  AttachMoney as MoneyIcon,
  DateRange as DateRangeIcon,
  FilterList as FilterIcon,
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  BookmarkBorder as BookmarkIcon,
  Favorite as FavoriteIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  LocationOn as LocationIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  NetworkCheck as NetworkCheckIcon,
  Storage as StorageIcon,
  Security as SecurityIcon,
  HelpOutline as HelpIcon,
  BugReport as BugReportIcon,
  CloudOff as CloudOffIcon,
  WifiOff as WifiOffIcon,
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

const API_BASE = USER_ENDPOINTS.INSURANCE;

const STATUS_OPTIONS = [
  "PENDING",
  "VERIFIED",
  "REJECTED",
  "CANCELLED",
  "ALL",
];

const STATUS_COLORS = {
  PENDING: { bg: "#fff3cd", color: "#856404", border: "#ffeaa7" },
  VERIFIED: { bg: "#d4edda", color: "#155724", border: "#a3d977" },
  REJECTED: { bg: "#f8d7da", color: "#721c24", border: "#f5c6cb" },
  CANCELLED: { bg: "#e2e3e5", color: "#383d41", border: "#d6d8db" },
};

const STATUS_ICONS = {
  PENDING: <TimelineIcon />,
  VERIFIED: <CheckCircleIcon />,
  REJECTED: <CancelIcon />,
  CANCELLED: <CancelIcon />,
  ALL: <InfoIcon />
};

// Enhanced Error Types and Handling
const ERROR_TYPES = {
  NETWORK: 'NETWORK_ERROR',
  SERVER: 'SERVER_ERROR',
  CLIENT: 'CLIENT_ERROR',
  AUTHENTICATION: 'AUTH_ERROR',
  PERMISSION: 'PERMISSION_ERROR',
  DATA: 'DATA_ERROR',
  VALIDATION: 'VALIDATION_ERROR',
  TIMEOUT: 'TIMEOUT_ERROR',
  UNKNOWN: 'UNKNOWN_ERROR'
};

const ERROR_MESSAGES = {
  [ERROR_TYPES.NETWORK]: {
    title: "Connection Problem",
    message: "Please check your internet connection and try again.",
    icon: <WifiOffIcon />,
    color: "warning",
    actions: ["retry", "checkConnection"]
  },
  [ERROR_TYPES.SERVER]: {
    title: "Server Error",
    message: "Our servers are experiencing issues. Please try again in a few moments.",
    icon: <StorageIcon />,
    color: "error",
    actions: ["retry", "contactSupport"]
  },
  [ERROR_TYPES.CLIENT]: {
    title: "Request Error",
    message: "There was a problem with your request. Please try again.",
    icon: <ErrorIcon />,
    color: "error",
    actions: ["retry", "refresh"]
  },
  [ERROR_TYPES.AUTHENTICATION]: {
    title: "Authentication Required",
    message: "Please log in again to continue.",
    icon: <SecurityIcon />,
    color: "warning",
    actions: ["login", "refresh"]
  },
  [ERROR_TYPES.PERMISSION]: {
    title: "Access Denied",
    message: "You don't have permission to access this resource.",
    icon: <SecurityIcon />,
    color: "error",
    actions: ["contactAdmin"]
  },
  [ERROR_TYPES.DATA]: {
    title: "Data Processing Error",
    message: "There was an issue processing the data. Please try again.",
    icon: <BugReportIcon />,
    color: "error",
    actions: ["retry", "refresh"]
  },
  [ERROR_TYPES.VALIDATION]: {
    title: "Invalid Data",
    message: "Please check your input and try again.",
    icon: <WarningIcon />,
    color: "warning",
    actions: ["retry"]
  },
  [ERROR_TYPES.TIMEOUT]: {
    title: "Request Timeout",
    message: "The request took too long. Please try again.",
    icon: <CloudOffIcon />,
    color: "warning",
    actions: ["retry", "checkConnection"]
  },
  [ERROR_TYPES.UNKNOWN]: {
    title: "Unexpected Error",
    message: "Something went wrong. Please try again or contact support.",
    icon: <HelpIcon />,
    color: "error",
    actions: ["retry", "contactSupport"]
  }
};

const getErrorType = (error) => {
  if (!error) return ERROR_TYPES.UNKNOWN;
  
  if (error.code === 'NETWORK_ERROR' || error.message?.includes('Network Error')) {
    return ERROR_TYPES.NETWORK;
  }
  
  if (error.response) {
    const status = error.response.status;
    if (status >= 500) return ERROR_TYPES.SERVER;
    if (status === 401) return ERROR_TYPES.AUTHENTICATION;
    if (status === 403) return ERROR_TYPES.PERMISSION;
    if (status >= 400) return ERROR_TYPES.CLIENT;
  }
  
  if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
    return ERROR_TYPES.TIMEOUT;
  }
  
  if (error.name === 'ValidationError' || error.message?.includes('validation')) {
    return ERROR_TYPES.VALIDATION;
  }
  
  return ERROR_TYPES.UNKNOWN;
};

export default function VerifyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [expandedId, setExpandedId] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [errorType, setErrorType] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [activeStatusTab, setActiveStatusTab] = useState("PENDING");
  const [refreshing, setRefreshing] = useState(false);
  const [tabLoading, setTabLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState("");
  const [actionReason, setActionReason] = useState("");
  const [animationTrigger, setAnimationTrigger] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [bookmarkedAppointments, setBookmarkedAppointments] = useState(new Set());
  const [retryCount, setRetryCount] = useState(0);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [errorDialogOpen, setErrorDialogOpen] = useState(false);

  // Caches with error states
  const [employeeCache, setEmployeeCache] = useState({});
  const [packageCache, setPackageCache] = useState({});
  const [employeePackageCache, setEmployeePackageCache] = useState({});
  const [cacheErrors, setCacheErrors] = useState({});

  // User & agencyId from sessionStorage with error handling
  const getUserFromSession = () => {
    try {
      const userJSON = sessionStorage.getItem("user");
      if (!userJSON) {
        throw new Error("User session not found");
      }
      return JSON.parse(userJSON);
    } catch (error) {
      handleError(error, "Failed to retrieve user session");
      return null;
    }
  };

  const user = getUserFromSession();
  const agencyId = user?.companyId || null;
  const currentYear = new Date().getFullYear();

  // Enhanced error handler
  const handleError = (error, context = "", showDialog = false) => {
    console.error(`Error in ${context}:`, error);
    
    const errorType = getErrorType(error);
    const errorInfo = ERROR_MESSAGES[errorType];
    
    let errorMessage = errorInfo.message;
    
    // Add context if provided
    if (context) {
      errorMessage = `${context}: ${errorMessage}`;
    }
    
    // Add specific error details if available
    // if (error.response?.data?.message) {
    //   errorMessage += ` (${error.response.data.message})`;
    // } else if (error.message && !errorMessage.includes(error.message)) {
    //   errorMessage += ` (${error.message})`;
    // }

    // setError(errorMessage);
    // setErrorType(errorType);
    
    // if (showDialog) {
    //   setErrorDialogOpen(true);
    // }
  };

  // Network status monitoring
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Enhanced fetch appointments with comprehensive error handling
  const fetchAppointmentsByStatus = async (status, isRetry = false) => {
    if (!agencyId) {
      handleError(
        new Error("Agency ID not found"), 
        "Session validation failed"
      );
      setAppointments([]);
      return;
    }

    if (!isOnline) {
      handleError(
        new Error("No internet connection"), 
        "Network connectivity check failed"
      );
      return;
    }

    setLoading(true);
    setTabLoading(true);
    setError(null);
    setErrorType(null);

    try {
      const url = status === "ALL"
        ? `${API_BASE}/allAppointments/byAgencyIdAndYear/${agencyId}/${currentYear}`
        : `${API_BASE}/allAppointments/byAgencyIdAndYearAndStatus/${agencyId}/${currentYear}/${status}`;

      const { data } = await axios.get(url, {
        timeout: 30000, // 30 second timeout
        headers: {
          'Content-Type': 'application/json',
          'Authorization': user?.token ? `Bearer ${user.token}` : undefined
        }
      });

      if (!data) {
        throw new Error("No data received from server");
      }

      if (Array.isArray(data)) {
        if (data.length === 0) {
          setAppointments([]);
          setError(null);
          // Show informational message instead of error for empty results
        } else {
          setAppointments(data);
          setError(null);
          setRetryCount(0); // Reset retry count on success
          setAnimationTrigger(prev => prev + 1);
        }
      } else {
        throw new Error("Invalid data format received");
      }
    } catch (err) {
      setAppointments([]);
      
      if (isRetry && retryCount < 3) {
        setRetryCount(prev => prev + 1);
        setTimeout(() => {
          fetchAppointmentsByStatus(status, true);
        }, 2000 * retryCount); // Exponential backoff
      } else {
        handleError(err, "Loading appointments", true);
      }
    } finally {
      setLoading(false);
      setTabLoading(false);
    }
  };

  // Enhanced fetch employee with error handling
  const fetchEmployeeById = async (employeeId) => {
    if (!employeeId) return null;
    if (employeeCache[employeeId]) return employeeCache[employeeId];
    if (cacheErrors[`employee_${employeeId}`]) return null; // Don't retry failed requests immediately

    try {
      const { data } = await axios.get(
        `${USER_ENDPOINTS.EMPLOYEE}/getEmployeeById/${employeeId}`,
        { 
          timeout: 15000,
          headers: {
            'Authorization': user?.token ? `Bearer ${user.token}` : undefined
          }
        }
      );
      
      if (!data) {
        throw new Error(`Employee data not found for ID: ${employeeId}`);
      }
      
      setEmployeeCache((prev) => ({ ...prev, [employeeId]: data }));
      // Clear any previous errors for this employee
      setCacheErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`employee_${employeeId}`];
        return newErrors;
      });
      return data;
    } catch (err) {
      setCacheErrors(prev => ({ 
        ...prev, 
        [`employee_${employeeId}`]: {
          error: err,
          timestamp: Date.now(),
          message: `Failed to load employee ${employeeId}`
        }
      }));
      console.error(`Error fetching employee ${employeeId}:`, err);
      return null;
    }
  };

  // Enhanced fetch package with error handling
  const fetchPackageById = async (packageId) => {
    if (!packageId) return null;
    if (packageCache[packageId]) return packageCache[packageId];
    if (cacheErrors[`package_${packageId}`]) return null;

    try {
      const { data } = await axios.get(
        `${USER_ENDPOINTS.INSURANCE}/getPackageById/${packageId}`,
        { 
          timeout: 15000,
          headers: {
            'Authorization': user?.token ? `Bearer ${user.token}` : undefined
          }
        }
      );
      
      if (!data) {
        throw new Error(`Package data not found for ID: ${packageId}`);
      }
      
      setPackageCache((prev) => ({ ...prev, [packageId]: data }));
      setCacheErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`package_${packageId}`];
        return newErrors;
      });
      return data;
    } catch (err) {
      setCacheErrors(prev => ({ 
        ...prev, 
        [`package_${packageId}`]: {
          error: err,
          timestamp: Date.now(),
          message: `Failed to load package ${packageId}`
        }
      }));
      console.error(`Error fetching package ${packageId}:`, err);
      return null;
    }
  };

  // Enhanced fetch employee package with error handling
  const fetchPackageByPolicy = async (policyId, packageId) => {
    if (!policyId || !packageId) return null;
    const key = `${policyId}_${packageId}`;
    if (employeePackageCache[key]) return employeePackageCache[key];
    if (cacheErrors[`empPackage_${key}`]) return null;

    try {
      const { data } = await axios.get(
        `${USER_ENDPOINTS.INSURANCE}/getPackagesByPolicyId/${policyId}/${packageId}`,
        { 
          timeout: 15000,
          headers: {
            'Authorization': user?.token ? `Bearer ${user.token}` : undefined
          }
        }
      );
      
      if (!data) {
        throw new Error(`Employee package not found for policy ${policyId} and package ${packageId}`);
      }
      
      setEmployeePackageCache((prev) => ({ ...prev, [key]: data }));
      setCacheErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`empPackage_${key}`];
        return newErrors;
      });
      return data;
    } catch (err) {
      setCacheErrors(prev => ({ 
        ...prev, 
        [`empPackage_${key}`]: {
          error: err,
          timestamp: Date.now(),
          message: `Failed to load employee package for policy ${policyId}`
        }
      }));
      console.error(`Error fetching employee package ${key}:`, err);
      return null;
    }
  };

  // Enhanced prefetch data with error handling
  useEffect(() => {
    if (!appointments.length) return;

    const fetchPromises = [];

    appointments.forEach((appt) => {
      if (appt.employeeId && !employeeCache[appt.employeeId] && !cacheErrors[`employee_${appt.employeeId}`]) {
        fetchPromises.push(fetchEmployeeById(appt.employeeId));
      }
      if (appt.packageId && !packageCache[appt.packageId] && !cacheErrors[`package_${appt.packageId}`]) {
        fetchPromises.push(fetchPackageById(appt.packageId));
      }
    });

    if (fetchPromises.length > 0) {
      Promise.allSettled(fetchPromises).then(results => {
        const failed = results.filter(result => result.status === 'rejected').length;
        if (failed > 0) {
          console.warn(`${failed} cache requests failed out of ${fetchPromises.length}`);
        }
      });
    }
  }, [appointments, employeeCache, packageCache, cacheErrors]);

  // Enhanced employee package fetching
  useEffect(() => {
    if (!appointments.length) return;

    const fetchPromises = [];

    appointments.forEach((appt) => {
      const employee = employeeCache[appt.employeeId];
      if (employee?.policies && Array.isArray(employee.policies) && employee.policies.length > 0) {
        const firstPolicy = employee.policies[0];
        if (firstPolicy.policyId && firstPolicy.packageId) {
          const key = `${firstPolicy.policyId}_${firstPolicy.packageId}`;
          if (!employeePackageCache[key] && !cacheErrors[`empPackage_${key}`]) {
            fetchPromises.push(fetchPackageByPolicy(firstPolicy.policyId, firstPolicy.packageId));
          }
        }
      }
    });

    if (fetchPromises.length > 0) {
      Promise.allSettled(fetchPromises).then(results => {
        const failed = results.filter(result => result.status === 'rejected').length;
        if (failed > 0) {
          console.warn(`${failed} employee package requests failed out of ${fetchPromises.length}`);
        }
      });
    }
  }, [employeeCache, employeePackageCache, appointments, cacheErrors]);

  useEffect(() => {
    fetchAppointmentsByStatus(activeStatusTab);
  }, [activeStatusTab, agencyId]);

  // Accordion expand/collapse
  const handleAccordionChange = (panel) => (_, isExpanded) => {
    setExpandedId(isExpanded ? panel : false);
  };

  // Enhanced refresh with error handling
  const handleRefresh = async () => {
    setRefreshing(true);
    setError(null);
    setErrorType(null);
    setRetryCount(0);
    setAnimationTrigger(prev => prev + 1);
    
    try {
      await fetchAppointmentsByStatus(activeStatusTab);
    } catch (err) {
      handleError(err, "Refreshing data");
    } finally {
      setRefreshing(false);
    }
  };

  // Enhanced update appointment status with error handling
  const handleActionClick = (appointmentId, action) => {
    setSelectedAppointment(appointmentId);
    setActionType(action);
    setActionDialogOpen(true);
  };

  const confirmAction = async () => {
    if (!selectedAppointment || !actionType) {
      handleError(new Error("Missing appointment or action type"), "Action validation");
      return;
    }
    
    setActionDialogOpen(false);
    setLoading(true);
    
    try {
      const payload = { 
        newStatus: actionType, 
        updatedBy: user?.username || 'Unknown User', 
        reason: actionReason || `${actionType.toLowerCase()} by system` 
      };
      
      await axios.put(
        `${USER_ENDPOINTS.HOSPITAL}/appointments/${selectedAppointment}/status`, 
        payload,
        {
          timeout: 15000,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': user?.token ? `Bearer ${user.token}` : undefined
          }
        }
      );
      
      setSuccessMsg(`Appointment #${selectedAppointment} successfully marked as ${actionType}.`);
      await fetchAppointmentsByStatus(activeStatusTab);
      setAnimationTrigger(prev => prev + 1);
    } catch (err) {
      handleError(err, `Updating appointment status to ${actionType}`, true);
    } finally {
      setLoading(false);
      setActionReason("");
      setSelectedAppointment(null);
      setActionType("");
    }
  };

  // Bookmark functionality
  const toggleBookmark = (appointmentId) => {
    try {
      setBookmarkedAppointments(prev => {
        const newSet = new Set(prev);
        if (newSet.has(appointmentId)) {
          newSet.delete(appointmentId);
        } else {
          newSet.add(appointmentId);
        }
        return newSet;
      });
    } catch (err) {
      handleError(err, "Managing bookmarks");
    }
  };

  // Enhanced filter appointments with error handling
  const filteredAppointments = (() => {
    try {
      return appointments.filter(appointment => {
        const employee = employeeCache[appointment.employeeId];
        const searchLower = searchQuery.toLowerCase();
        
        return (
          appointment.appointmentId.toString().includes(searchLower) ||
          (employee?.name || "").toLowerCase().includes(searchLower) ||
          (employee?.email || "").toLowerCase().includes(searchLower) ||
          appointment.status.toLowerCase().includes(searchLower)
        );
      });
    } catch (err) {
      handleError(err, "Filtering appointments");
      return appointments; // Return unfiltered list on error
    }
  })();

  // Enhanced error display component
  const renderError = () => {
    if (!error || !errorType) return null;

    const errorConfig = ERROR_MESSAGES[errorType];
    
    return (
      <Slide direction="left" in={!!error} timeout={500}>
        <Alert 
          severity={errorConfig.color} 
          sx={{ 
            mb: 3,
            borderRadius: 4,
            border: '2px solid',
            borderColor: `${errorConfig.color}.200`,
            bgcolor: `${errorConfig.color}.50`,
            transition: 'all 0.3s',
            '&:hover': {
              transform: 'scale(1.02)',
              boxShadow: `0 8px 20px rgba(244, 67, 54, 0.2)`,
            },
          }}
          icon={
            <Avatar sx={{ bgcolor: `${errorConfig.color}.main`, width: 40, height: 40, color: 'white' }}>
              {errorConfig.icon}
            </Avatar>
          }
          action={
            <Stack direction="row" spacing={1}>
              {errorConfig.actions.includes('retry') && (
                <Tooltip title="Try Again">
                  <IconButton 
                    onClick={handleRefresh}
                    disabled={refreshing}
                    sx={{ 
                      color: `${errorConfig.color}.main`,
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'rotate(180deg)',
                        bgcolor: `${errorConfig.color}.100`,
                      }
                    }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              )}
              {errorConfig.actions.includes('checkConnection') && !isOnline && (
                <Tooltip title="Check Network">
                  <IconButton 
                    sx={{ 
                      color: `${errorConfig.color}.main`,
                      animation: 'pulse 2s infinite',
                    }}
                  >
                    <NetworkCheckIcon />
                  </IconButton>
                </Tooltip>
              )}
              <Tooltip title="Dismiss">
                <IconButton 
                  onClick={() => {
                    setError(null);
                    setErrorType(null);
                  }}
                  sx={{ 
                    color: `${errorConfig.color}.main`,
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'rotate(90deg)',
                    }
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          }
        >
          <AlertTitle sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
            {errorConfig.title}
          </AlertTitle>
          <Typography variant="body2" sx={{ mt: 1 }}>
            {error}
          </Typography>
          {retryCount > 0 && (
            <Typography variant="caption" sx={{ mt: 1, display: 'block', opacity: 0.8 }}>
              Retry attempt: {retryCount}/3
            </Typography>
          )}
          {!isOnline && (
            <Box sx={{ mt: 2, p: 1.5, bgcolor: 'warning.100', borderRadius: 2 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <WifiOffIcon fontSize="small" />
                <Typography variant="body2" color="warning.dark">
                  You appear to be offline. Please check your internet connection.
                </Typography>
              </Stack>
            </Box>
          )}
        </Alert>
      </Slide>
    );
  };

  // Enhanced error dialog
  const renderErrorDialog = () => (
    <Dialog
      open={errorDialogOpen}
      onClose={() => setErrorDialogOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
          backdropFilter: 'blur(10px)',
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar sx={{ 
            bgcolor: errorType ? ERROR_MESSAGES[errorType].color + '.main' : 'error.main',
            width: 56,
            height: 56,
          }}>
            {errorType ? ERROR_MESSAGES[errorType].icon : <ErrorIcon />}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'error.main' }}>
              {errorType ? ERROR_MESSAGES[errorType].title : 'Error Occurred'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              We encountered an issue while processing your request
            </Typography>
          </Box>
          <IconButton onClick={() => setErrorDialogOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>
      
      <DialogContent>
        <Paper elevation={1} sx={{ p: 3, bgcolor: 'grey.50', borderRadius: 3, mb: 3 }}>
          <Typography variant="body1" color="text.primary" gutterBottom>
            <strong>Error Details:</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {error}
          </Typography>
        </Paper>
        
        <Stack spacing={2}>
          <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
            What you can do:
          </Typography>
          
          {errorType && ERROR_MESSAGES[errorType].actions.includes('retry') && (
            <Paper elevation={1} sx={{ p: 2, borderRadius: 3 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: 'info.main', width: 40, height: 40 }}>
                  <RefreshIcon />
                </Avatar>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                    Try Again
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Click the retry button to attempt the operation again
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          )}
          
          {errorType && ERROR_MESSAGES[errorType].actions.includes('checkConnection') && (
            <Paper elevation={1} sx={{ p: 2, borderRadius: 3 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: 'warning.main', width: 40, height: 40 }}>
                  <NetworkCheckIcon />
                </Avatar>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                    Check Your Connection
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ensure you have a stable internet connection and try again
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          )}
          
          {errorType && ERROR_MESSAGES[errorType].actions.includes('contactSupport') && (
            <Paper elevation={1} sx={{ p: 2, borderRadius: 3 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: 'secondary.main', width: 40, height: 40 }}>
                  <HelpIcon />
                </Avatar>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                    Contact Support
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    If the problem persists, please contact technical support
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          )}
        </Stack>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button 
          onClick={() => setErrorDialogOpen(false)}
          variant="outlined"
          sx={{ borderRadius: 3, px: 3 }}
        >
          Close
        </Button>
        {errorType && ERROR_MESSAGES[errorType].actions.includes('retry') && (
          <Button 
            onClick={() => {
              setErrorDialogOpen(false);
              handleRefresh();
            }}
            variant="contained"
            startIcon={<RefreshIcon />}
            sx={{ borderRadius: 3, px: 4 }}
          >
            Try Again
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );

  // Helper to render status history with error handling
  const renderStatusHistory = (statusHistory) => {
    try {
      if (!statusHistory) return (
        <Fade in={true} timeout={800}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              textAlign: 'center', 
              bgcolor: 'grey.50',
              borderRadius: 3,
            }}
          >
            <TimelineIcon sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
            <Typography color="text.secondary">No status history available</Typography>
          </Paper>
        </Fade>
      );
      
      let parsed = [];
      if (typeof statusHistory === "string") {
        try {
          parsed = JSON.parse(statusHistory);
        } catch (parseError) {
          console.warn("Failed to parse status history:", parseError);
          return (
            <Alert severity="warning" sx={{ borderRadius: 3 }}>
              <AlertTitle>Status History Format Issue</AlertTitle>
              Unable to display status history due to data format issues.
            </Alert>
          );
        }
      } else if (Array.isArray(statusHistory)) {
        parsed = statusHistory;
      } else {
        return <Typography color="text.secondary">No status history available</Typography>;
      }

      if (!parsed.length) return (
        <Fade in={true} timeout={800}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              textAlign: 'center', 
              bgcolor: 'grey.50',
              borderRadius: 3,
            }}
          >
            <TimelineIcon sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
            <Typography color="text.secondary">No status history available</Typography>
          </Paper>
        </Fade>
      );

      return (
        <Stack spacing={2}>
          {parsed.map((entry, idx) => (
            <Grow
              key={idx}
              in={true}
              timeout={400 + idx * 150}
            >
              <Card 
                variant="outlined" 
                sx={{ 
                  bgcolor: "grey.50",
                  borderRadius: 3,
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: '0 12px 20px rgba(0,0,0,0.1)',
                    bgcolor: 'white',
                  },
                }}
              >
                <CardContent sx={{ py: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                    <Zoom in={true} timeout={600 + idx * 100}>
                      <Badge 
                        badgeContent={<StarIcon sx={{ fontSize: 12 }} />}
                        color="primary"
                        invisible={idx !== 0}
                      >
                        <Chip
                          label={entry.status || 'Unknown'}
                          size="small"
                          icon={STATUS_ICONS[entry.status] || <InfoIcon />}
                          sx={{
                            bgcolor: STATUS_COLORS[entry.status]?.bg || "grey.200",
                            color: STATUS_COLORS[entry.status]?.color || "text.primary",
                            fontWeight: "bold",
                            borderRadius: 3,
                            transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            '&:hover': {
                              transform: 'scale(1.15) rotate(3deg)',
                              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                            }
                          }}
                        />
                      </Badge>
                    </Zoom>
                    <Slide direction="left" in={true} timeout={800 + idx * 100}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          by {entry.updatedBy || 'Unknown User'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {entry.timestamp ? new Date(entry.timestamp).toLocaleString() : "-"}
                        </Typography>
                      </Box>
                    </Slide>
                  </Stack>
                  {entry.reason && (
                    <Fade in={true} timeout={1000 + idx * 100}>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 1.5, 
                          bgcolor: 'primary.50', 
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'primary.100',
                        }}
                      >
                        <Typography variant="body2">
                          <strong>Reason:</strong> {entry.reason}
                        </Typography>
                      </Paper>
                    </Fade>
                  )}
                </CardContent>
              </Card>
            </Grow>
          ))}
        </Stack>
      );
    } catch (err) {
      console.error("Error rendering status history:", err);
      return (
        <Alert severity="error" sx={{ borderRadius: 3 }}>
          <AlertTitle>Display Error</AlertTitle>
          Unable to display status history. Please try refreshing the page.
        </Alert>
      );
    }
  };

  // Enhanced employee details renderer with error handling
  const renderEmployeeDetails = (employee, employeeId) => {
    // Check for cache errors
    const employeeError = cacheErrors[`employee_${employeeId}`];
    
    if (employeeError) {
      return (
        <Alert 
          severity="error" 
          sx={{ 
            mb: 3,
            borderRadius: 4,
            border: '2px solid',
            borderColor: 'error.200',
          }}
          action={
            <Button 
              size="small" 
              onClick={() => {
                // Clear error and retry
                setCacheErrors(prev => {
                  const newErrors = { ...prev };
                  delete newErrors[`employee_${employeeId}`];
                  return newErrors;
                });
                fetchEmployeeById(employeeId);
              }}
            >
              Retry
            </Button>
          }
        >
          <AlertTitle>Employee Information Error</AlertTitle>
          {employeeError.message}
        </Alert>
      );
    }
    
    if (!employee) {
      return (
        <Fade in={true} timeout={600}>
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 4, 
              textAlign: "center", 
              bgcolor: "grey.50",
              borderRadius: 4,
              transition: 'all 0.4s ease-in-out',
              '&:hover': {
                bgcolor: "grey.100",
                transform: 'scale(1.02)',
              }
            }}
          >
            <Zoom in={true} timeout={800}>
              <Box sx={{ position: 'relative', display: 'inline-block' }}>
                <PersonIcon sx={{ fontSize: 64, color: "grey.400", mb: 2 }} />
                <CircularProgress 
                  size={24} 
                  sx={{ 
                    position: 'absolute', 
                    top: 20, 
                    right: -10,
                    color: 'primary.main' 
                  }} 
                />
              </Box>
            </Zoom>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Loading employee information...
            </Typography>
            <Stack spacing={1} sx={{ mt: 2 }}>
              <Skeleton variant="text" width="60%" height={30} sx={{ mx: 'auto' }} />
              <Skeleton variant="text" width="40%" height={20} sx={{ mx: 'auto' }} />
            </Stack>
          </Paper>
        </Fade>
      );
    }

    try {
      const firstPolicy = employee.policies && employee.policies.length > 0 ? employee.policies[0] : null;
      const keyForEmpPkg = firstPolicy?.policyId && firstPolicy?.packageId
        ? `${firstPolicy.policyId}_${firstPolicy.packageId}`
        : null;
      const employeePackage = keyForEmpPkg ? employeePackageCache[keyForEmpPkg] : null;
      const employeePackageError = keyForEmpPkg ? cacheErrors[`empPackage_${keyForEmpPkg}`] : null;

      return (
        <Fade in={true} timeout={600}>
          <Card 
            variant="outlined" 
            sx={{ 
              mb: 3,
              borderRadius: 4,
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.03) 0%, rgba(25, 118, 210, 0.08) 100%)',
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-12px)',
                boxShadow: '0 20px 40px rgba(25, 118, 210, 0.15)',
              }
            }}
          >
            <Box sx={{ p: 0.5, background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)' }} />
            
            <CardContent sx={{ p: 3 }}>
              <Slide direction="right" in={true} timeout={500}>
                <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 4 }}>
                  <Zoom in={true} timeout={700}>
                    <Badge
                      badgeContent={<FavoriteIcon sx={{ fontSize: 16, color: 'white' }} />}
                      color="secondary"
                      overlap="circular"
                    >
                      <Avatar 
                        sx={{ 
                          bgcolor: "primary.main", 
                          width: 72, 
                          height: 72,
                          transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                          '&:hover': {
                            transform: 'rotate(360deg) scale(1.2)',
                            bgcolor: 'secondary.main',
                          }
                        }}
                      >
                        <PersonIcon sx={{ fontSize: 32 }} />
                      </Avatar>
                    </Badge>
                  </Zoom>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" gutterBottom sx={{ 
                      fontWeight: 'bold',
                      background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      {employee.name || "Unknown Employee"}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Chip 
                        label={employee.department || "No Department"} 
                        color="primary" 
                        variant="outlined"
                        size="small"
                        sx={{ 
                          borderRadius: 3,
                          transition: 'all 0.3s',
                          '&:hover': {
                            transform: 'scale(1.1)',
                            bgcolor: 'primary.50',
                          }
                        }}
                      />
                      <Chip 
                        label={employee.employmentType || "N/A"} 
                        color="secondary" 
                        variant="outlined"
                        size="small"
                        sx={{ borderRadius: 3 }}
                      />
                    </Stack>
                  </Box>
                </Stack>
              </Slide>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Grow in={true} timeout={800}>
                    <Stack spacing={3}>
                      <Card sx={{
                        p: 3,
                        borderRadius: 4,
                        background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(25, 118, 210, 0.1) 100%)',
                        border: '2px solid',
                        borderColor: 'primary.100',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          transform: 'scale(1.05) rotate(1deg)',
                          borderColor: 'primary.main',
                          boxShadow: '0 8px 25px rgba(25, 118, 210, 0.2)',
                        }
                      }}>
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                          <Zoom in={true} timeout={1000}>
                            <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                              <InfoIcon />
                            </Avatar>
                          </Zoom>
                          <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                            Contact Information
                          </Typography>
                        </Stack>
                        
                        <List sx={{ py: 0 }}>
                          <ListItem sx={{ px: 0, py: 1 }}>
                            <ListItemIcon>
                              <EmailIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText 
                              primary={employee.email || "Not provided"}
                              secondary="Email Address"
                            />
                          </ListItem>
                          <Divider variant="inset" component="li" />
                          <ListItem sx={{ px: 0, py: 1 }}>
                            <ListItemIcon>
                              <PhoneIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText 
                              primary={employee.phoneNumber || "Not provided"}
                              secondary="Phone Number"
                            />
                          </ListItem>
                        </List>
                      </Card>
                      
                      <Card sx={{
                        p: 3,
                        borderRadius: 4,
                        background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(76, 175, 80, 0.1) 100%)',
                        border: '2px solid',
                        borderColor: 'success.100',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          transform: 'scale(1.05) rotate(-1deg)',
                          borderColor: 'success.main',
                          boxShadow: '0 8px 25px rgba(76, 175, 80, 0.2)',
                        }
                      }}>
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                          <Zoom in={true} timeout={1200}>
                            <Avatar sx={{ bgcolor: 'success.main', width: 40, height: 40 }}>
                              <WorkIcon />
                            </Avatar>
                          </Zoom>
                          <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold' }}>
                            Employment Details
                          </Typography>
                        </Stack>
                        
                        <Stack spacing={2}>
                          <Box sx={{ 
                            p: 2, 
                            bgcolor: 'white', 
                            borderRadius: 2,
                            transition: 'all 0.3s',
                            '&:hover': {
                              transform: 'translateX(10px)',
                              bgcolor: 'success.50',
                            }
                          }}>
                            <Typography variant="body2" color="text.secondary">Experience</Typography>
                            <Typography variant="h6" color="success.main">
                              {employee.experience || "Not specified"}
                            </Typography>
                          </Box>
                          <Box sx={{ 
                            p: 2, 
                            bgcolor: 'white', 
                            borderRadius: 2,
                            transition: 'all 0.3s',
                            '&:hover': {
                              transform: 'translateX(10px)',
                              bgcolor: 'success.50',
                            }
                          }}>
                            <Typography variant="body2" color="text.secondary">Company ID</Typography>
                            <Typography variant="body1">
                              {employee.companyId || "Not available"}
                            </Typography>
                          </Box>
                        </Stack>
                      </Card>
                    </Stack>
                  </Grow>
                </Grid>
              </Grid>

              {/* Employee's Policy Information with error handling */}
              {firstPolicy && (
                <Slide direction="up" in={true} timeout={1000}>
                  <Box sx={{ mt: 4 }}>
                    <Card sx={{
                      borderRadius: 4,
                      overflow: 'hidden',
                      background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.05) 0%, rgba(156, 39, 176, 0.1) 100%)',
                      border: '2px solid',
                      borderColor: 'secondary.100',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        borderColor: 'secondary.main',
                        transform: 'translateY(-8px)',
                        boxShadow: '0 16px 32px rgba(156, 39, 176, 0.2)',
                      }
                    }}>
                      <CardHeader
                        avatar={
                          <Zoom in={true} timeout={1200}>
                            <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48 }}>
                              <BusinessIcon />
                            </Avatar>
                          </Zoom>
                        }
                        title={
                          <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                            Employee Policy Details
                          </Typography>
                        }
                        action={
                          <Zoom in={true} timeout={1400}>
                            <IconButton sx={{ 
                              color: 'secondary.main',
                              transition: 'all 0.3s',
                              '&:hover': {
                                transform: 'rotate(180deg)',
                                bgcolor: 'secondary.50',
                              }
                            }}>
                              <VisibilityIcon />
                            </IconButton>
                          </Zoom>
                        }
                        sx={{ pb: 1 }}
                      />
                      
                      <CardContent sx={{ pt: 0 }}>
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Grow in={true} timeout={1000}>
                              <Paper 
                                elevation={2}
                                sx={{ 
                                  p: 2, 
                                  bgcolor: 'white',
                                  borderRadius: 3,
                                  transition: 'all 0.3s',
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                    bgcolor: 'secondary.50',
                                  }
                                }}
                              >
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                  Policy ID
                                </Typography>
                                <Typography variant="h6" color="secondary.main" sx={{ fontWeight: 'bold' }}>
                                  {firstPolicy.policyId}
                                </Typography>
                              </Paper>
                            </Grow>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Grow in={true} timeout={1200}>
                              <Paper 
                                elevation={2}
                                sx={{ 
                                  p: 2, 
                                  bgcolor: 'white',
                                  borderRadius: 3,
                                  transition: 'all 0.3s',
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                    bgcolor: 'secondary.50',
                                  }
                                }}
                              >
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                  Package ID
                                </Typography>
                                <Typography variant="h6" color="secondary.main" sx={{ fontWeight: 'bold' }}>
                                  {firstPolicy.packageId}
                                </Typography>
                              </Paper>
                            </Grow>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Grow in={true} timeout={1400}>
                              <Paper 
                                elevation={2}
                                sx={{ 
                                  p: 2, 
                                  bgcolor: 'white',
                                  borderRadius: 3,
                                  transition: 'all 0.3s',
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                    bgcolor: 'success.50',
                                  }
                                }}
                              >
                                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                                  <DateRangeIcon fontSize="small" color="success" />
                                  <Typography variant="body2" color="text.secondary">
                                    Policy Start Date
                                  </Typography>
                                </Stack>
                                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                  {firstPolicy.policyStartDate 
                                    ? new Date(firstPolicy.policyStartDate).toLocaleDateString() 
                                    : "Not specified"}
                                </Typography>
                              </Paper>
                            </Grow>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Grow in={true} timeout={1600}>
                              <Paper 
                                elevation={2}
                                sx={{ 
                                  p: 2, 
                                  bgcolor: 'white',
                                  borderRadius: 3,
                                  transition: 'all 0.3s',
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                    bgcolor: 'error.50',
                                  }
                                }}
                              >
                                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                                  <DateRangeIcon fontSize="small" color="error" />
                                  <Typography variant="body2" color="text.secondary">
                                    Policy End Date
                                  </Typography>
                                </Stack>
                                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                  {firstPolicy.policyEndDate 
                                    ? new Date(firstPolicy.policyEndDate).toLocaleDateString() 
                                    : "Not specified"}
                                </Typography>
                              </Paper>
                            </Grow>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Box>
                </Slide>
              )}

              {/* Employee's Package info with error handling */}
              {employeePackageError ? (
                <Alert 
                  severity="error" 
                  sx={{ mt: 4, borderRadius: 4 }}
                  action={
                    <Button 
                      size="small" 
                      onClick={() => {
                        setCacheErrors(prev => {
                          const newErrors = { ...prev };
                          delete newErrors[`empPackage_${keyForEmpPkg}`];
                          return newErrors;
                        });
                        if (firstPolicy) {
                          fetchPackageByPolicy(firstPolicy.policyId, firstPolicy.packageId);
                        }
                      }}
                    >
                      Retry
                    </Button>
                  }
                >
                  <AlertTitle>Employee Package Error</AlertTitle>
                  {employeePackageError.message}
                </Alert>
              ) : employeePackage ? (
                <Fade in={true} timeout={1200}>
                  <Box sx={{ mt: 4 }}>
                    {renderPackageInfo("Employee's Policy Package", employeePackage)}
                  </Box>
                </Fade>
              ) : firstPolicy ? (
                <Fade in={true} timeout={1000}>
                  <Card sx={{ 
                    mt: 4, 
                    p: 4, 
                    textAlign: "center",
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 193, 7, 0.2) 100%)',
                    border: '2px dashed',
                    borderColor: 'warning.main',
                  }}>
                    <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                      <CircularProgress 
                        size={48} 
                        sx={{ 
                          color: 'warning.main',
                          animation: 'spin 2s linear infinite',
                        }} 
                      />
                      <LocalHospitalIcon 
                        sx={{ 
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          color: 'warning.main',
                          fontSize: 24,
                        }} 
                      />
                    </Box>
                    <Typography variant="h6" color="warning.main" gutterBottom>
                      Loading Employee Package Details
                    </Typography>
                    <LinearProgress 
                      sx={{ 
                        mt: 2, 
                        borderRadius: 2,
                        height: 6,
                        bgcolor: 'warning.100',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: 'warning.main',
                        }
                      }} 
                    />
                  </Card>
                </Fade>
              ) : (
                <Zoom in={true} timeout={800}>
                  <Alert 
                    severity="info" 
                    sx={{ 
                      mt: 4,
                      borderRadius: 4,
                      border: '2px solid',
                      borderColor: 'info.200',
                    }}
                    icon={<InfoIcon />}
                  >
                    <AlertTitle>No Policy Information</AlertTitle>
                    No policy information is available for this employee at the moment.
                  </Alert>
                </Zoom>
              )}
            </CardContent>
          </Card>
        </Fade>
      );
    } catch (err) {
      console.error("Error rendering employee details:", err);
      return (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 4 }}>
          <AlertTitle>Display Error</AlertTitle>
          Unable to display employee information. Please try refreshing the page.
          <Button 
            size="small" 
            onClick={() => window.location.reload()}
            sx={{ mt: 1 }}
          >
            Refresh Page
          </Button>
        </Alert>
      );
    }
  };

  // Enhanced package info renderer with error handling
  const renderPackageInfo = (label, pkg, packageId) => {
    // Check for package errors
    const packageError = packageId ? cacheErrors[`package_${packageId}`] : null;
    
    if (packageError) {
      return (
        <Alert 
          severity="error" 
          sx={{ borderRadius: 4 }}
          action={
            <Button 
              size="small" 
              onClick={() => {
                setCacheErrors(prev => {
                  const newErrors = { ...prev };
                  delete newErrors[`package_${packageId}`];
                  return newErrors;
                });
                fetchPackageById(packageId);
              }}
            >
              Retry
            </Button>
          }
        >
          <AlertTitle>Package Information Error</AlertTitle>
          {packageError.message}
        </Alert>
      );
    }
    
    if (!pkg) {
      return (
        <Zoom in={true} timeout={600}>
          <Alert 
            severity="warning"
            sx={{
              borderRadius: 4,
              border: '2px solid',
              borderColor: 'warning.200',
            }}
            icon={<LocalHospitalIcon />}
          >
            <AlertTitle>Package Information Unavailable</AlertTitle>
            No {label.toLowerCase()} information is currently available.
          </Alert>
        </Zoom>
      );
    }

    try {
      return (
        <Card sx={{
          borderRadius: 4,
          overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(76, 175, 80, 0.1) 100%)',
          border: '2px solid',
          borderColor: 'success.100',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            borderColor: 'success.main',
            transform: 'scale(1.02)',
            boxShadow: '0 12px 30px rgba(76, 175, 80, 0.2)',
          }
        }}>
          <CardHeader
            avatar={
              <Zoom in={true} timeout={700}>
                <Avatar sx={{ bgcolor: 'success.main', width: 48, height: 48 }}>
                  <LocalHospitalIcon />
                </Avatar>
              </Zoom>
            }
            title={
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                {label}
              </Typography>
            }
            action={
              <Zoom in={true} timeout={900}>
                <Chip 
                  label="Active" 
                  color="success"
                  sx={{ 
                    borderRadius: 3,
                    animation: 'glow 2s ease-in-out infinite alternate',
                    '@keyframes glow': {
                      '0%': { boxShadow: '0 0 5px rgba(76, 175, 80, 0.5)' },
                      '100%': { boxShadow: '0 0 20px rgba(76, 175, 80, 0.8)' },
                    }
                  }}
                />
              </Zoom>
            }
            sx={{ pb: 1 }}
          />
          
          <CardContent sx={{ pt: 0 }}>
            <Slide direction="left" in={true} timeout={700}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" gutterBottom sx={{ 
                  fontWeight: 'bold',
                  background: 'linear-gradient(45deg, #4caf50, #8bc34a)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {pkg.name || "Unnamed Package"}
                </Typography>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 2, 
                    bgcolor: 'success.50', 
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'success.200',
                  }}
                >
                  <Typography variant="body1" color="text.secondary">
                    {pkg.description || "No description available"}
                  </Typography>
                </Paper>
              </Box>
            </Slide>
            
            {pkg.coverage && (
              <Zoom in={true} timeout={800}>
                <Box sx={{ mb: 3, textAlign: 'center' }}>
                  <Paper 
                    elevation={4}
                    sx={{ 
                      p: 3,
                      borderRadius: 4,
                      background: 'linear-gradient(45deg, #4caf50, #66bb6a)',
                      color: 'white',
                      transition: 'all 0.4s',
                      '&:hover': {
                        transform: 'scale(1.1) rotate(-2deg)',
                        boxShadow: '0 12px 30px rgba(76, 175, 80, 0.4)',
                      }
                    }}
                  >
                    <LocalHospitalIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      {pkg.coverage}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Coverage Amount
                    </Typography>
                  </Paper>
                </Box>
              </Zoom>
            )}
            
            {pkg.benefits && Array.isArray(pkg.benefits) && pkg.benefits.length > 0 && (
              <Box>
                <Typography variant="h6" gutterBottom sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1,
                  color: 'success.main',
                  fontWeight: 'bold',
                }}>
                  <StarIcon />
                  Benefits & Features
                </Typography>
                <Grid container spacing={2}>
                  {pkg.benefits.map((benefit, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                      <Grow in={true} timeout={400 + idx * 150}>
                        <Card
                          elevation={2}
                          sx={{
                            p: 2,
                            borderRadius: 3,
                            bgcolor: 'white',
                            border: '2px solid',
                            borderColor: 'success.100',
                            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            cursor: 'pointer',
                            '&:hover': {
                              transform: 'translateY(-8px) rotate(1deg)',
                              borderColor: 'success.main',
                              bgcolor: 'success.50',
                              boxShadow: '0 8px 20px rgba(76, 175, 80, 0.3)',
                            }
                          }}
                        >
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar sx={{ bgcolor: 'success.main', width: 32, height: 32 }}>
                              <CheckCircleIcon sx={{ fontSize: 20 }} />
                            </Avatar>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                              {benefit}
                            </Typography>
                          </Stack>
                        </Card>
                      </Grow>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </CardContent>
        </Card>
      );
    } catch (err) {
      console.error("Error rendering package info:", err);
      return (
        <Alert severity="error" sx={{ borderRadius: 4 }}>
          <AlertTitle>Package Display Error</AlertTitle>
          Unable to display package information. Please try refreshing the page.
        </Alert>
      );
    }
  };

  // Enhanced action buttons with error handling
  const renderActionButtons = (appointment) => {
    if (activeStatusTab !== "PENDING") return null;

    return (
      <Slide direction="left" in={true} timeout={700}>
        <ButtonGroup 
          variant="contained" 
          sx={{ 
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          }}
        >
          <Tooltip title="Verify Appointment">
            <Button
              color="success"
              startIcon={<CheckCircleIcon />}
              onClick={(e) => {
                e.stopPropagation();
                try {
                  handleActionClick(appointment.appointmentId, "VERIFIED");
                } catch (err) {
                  handleError(err, "Preparing verification action");
                }
              }}
              sx={{ 
                px: 3,
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 6px 20px rgba(76, 175, 80, 0.4)',
                }
              }}
            >
              Verify
            </Button>
          </Tooltip>
          <Tooltip title="Reject Appointment">
            <Button
              color="error"
              startIcon={<CancelIcon />}
              onClick={(e) => {
                e.stopPropagation();
                try {
                  handleActionClick(appointment.appointmentId, "REJECTED");
                } catch (err) {
                  handleError(err, "Preparing rejection action");
                }
              }}
              sx={{ 
                px: 3,
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 6px 20px rgba(244, 67, 54, 0.4)',
                }
              }}
            >
              Reject
            </Button>
          </Tooltip>
        </ButtonGroup>
      </Slide>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4, position: 'relative' }}>
      {/* Network Status Indicator */}
      {!isOnline && (
        <Slide direction="down" in={!isOnline} timeout={500}>
          <Alert 
            severity="error" 
            sx={{ 
              mb: 2, 
              borderRadius: 4,
              position: 'sticky',
              top: 0,
              zIndex: 1100,
              backdropFilter: 'blur(10px)',
            }}
            icon={<WifiOffIcon />}
          >
            <AlertTitle>You're Offline</AlertTitle>
            Please check your internet connection. Some features may not work properly.
          </Alert>
        </Slide>
      )}

      {/* Enhanced Header */}
      <Slide direction="down" in={true} timeout={800}>
        <Paper 
          elevation={8} 
          sx={{ 
            p: 4, 
            mb: 4, 
            borderRadius: 6,
            background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0.2) 50%, rgba(25, 118, 210, 0.1) 100%)',
            border: '2px solid',
            borderColor: 'primary.100',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6, #90caf9)',
            },
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: '0 25px 50px rgba(25, 118, 210, 0.3)',
            }
          }}
        >
          <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 2 }}>
            <Zoom in={true} timeout={1000}>
              <Badge
                badgeContent={appointments.length}
                color="secondary"
                max={999}
                sx={{
                  '& .MuiBadge-badge': {
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    animation: 'bounce 2s ease-in-out infinite',
                  }
                }}
              >
                <Avatar sx={{ 
                  bgcolor: "primary.main", 
                  width: 64, 
                  height: 64,
                  transition: 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                  '&:hover': {
                    transform: 'rotate(720deg) scale(1.2)',
                    bgcolor: 'secondary.main',
                  }
                }}>
                  <EventIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Badge>
            </Zoom>
            
            <Box sx={{ flex: 1 }}>
              <Typography variant="h3" sx={{ 
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #1976d2, #42a5f5, #64b5f6)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}>
                Appointments Verification Center
              </Typography>
              
              <Stack direction="row" spacing={3} alignItems="center">
                <Chip 
                  label={`Agency: ${agencyId ?? "N/A"}`}
                  color="primary"
                  variant="outlined"
                  sx={{ 
                    borderRadius: 3,
                    fontWeight: 'bold',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      bgcolor: 'primary.50',
                    }
                  }}
                />
                <Chip 
                  label={`Year: ${currentYear}`}
                  color="secondary"
                  variant="outlined"
                  sx={{ 
                    borderRadius: 3,
                    fontWeight: 'bold',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      bgcolor: 'secondary.50',
                    }
                  }}
                />
                <Chip 
                  label={`Status: ${activeStatusTab}`}
                  color="info"
                  sx={{ 
                    borderRadius: 3,
                    fontWeight: 'bold',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
                {/* Connection Status Chip */}
                <Chip 
                  label={isOnline ? "Online" : "Offline"}
                  color={isOnline ? "success" : "error"}
                  icon={isOnline ? <NetworkCheckIcon /> : <WifiOffIcon />}
                  size="small"
                  sx={{ borderRadius: 3 }}
                />
              </Stack>
            </Box>
            
            <Stack direction="row" spacing={2}>
              <Tooltip title="Search Appointments">
                <IconButton 
                  onClick={() => setFilterDrawerOpen(true)}
                  sx={{
                    bgcolor: 'primary.50',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'rotate(90deg) scale(1.2)',
                      bgcolor: 'primary.100',
                    }
                  }}
                >
                  <SearchIcon />
                </IconButton>
              </Tooltip>
              
              <Tooltip title="Refresh Data">
                <IconButton 
                  onClick={handleRefresh} 
                  disabled={refreshing || !isOnline}
                  sx={{
                    bgcolor: 'success.50',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'rotate(360deg) scale(1.2)',
                      bgcolor: 'success.100',
                    },
                    '&:disabled': {
                      bgcolor: 'grey.200',
                      color: 'grey.500',
                    }
                  }}
                >
                  <RefreshIcon sx={{ 
                    animation: refreshing ? 'spin 1s linear infinite' : 'none',
                  }} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>
      </Slide>

      {/* Enhanced Status Tabs */}
      <Fade in={true} timeout={1000}>
        <Paper 
          elevation={6} 
          sx={{ 
            mb: 4,
            overflow: 'hidden',
            borderRadius: 4,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Collapse in={tabLoading} timeout={300}>
            <LinearProgress 
              sx={{ 
                height: 4,
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)',
                }
              }} 
            />
          </Collapse>
          
          <Tabs
            value={activeStatusTab}
            onChange={(_, newValue) => {
              try {
                setActiveStatusTab(newValue);
                setError(null);
                setErrorType(null);
                setSuccessMsg(null);
                setExpandedId(false);
                setAnimationTrigger(prev => prev + 1);
              } catch (err) {
                handleError(err, "Changing status tab");
              }
            }}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTab-root": {
                minHeight: 80,
                textTransform: "none",
                fontWeight: "bold",
                borderRadius: '12px 12px 0 0',
                margin: '0 4px',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  bgcolor: 'action.hover',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                },
                '&.Mui-selected': {
                  transform: 'scale(1.1) translateY(-4px)',
                  bgcolor: 'primary.50',
                  color: 'primary.main',
                  boxShadow: '0 8px 25px rgba(25, 118, 210, 0.3)',
                }
              },
            }}
          >
            {STATUS_OPTIONS.map((status, index) => (
              <Tab
                key={status}
                label={
                  <Zoom in={true} timeout={400 + index * 100}>
                    <Stack alignItems="center" spacing={1}>
                      <Badge 
                        badgeContent={
                          <Avatar sx={{ width: 24, height: 24, bgcolor: 'transparent' }}>
                            {STATUS_ICONS[status]}
                          </Avatar>
                        }
                        color="primary"
                        sx={{
                          '& .MuiBadge-badge': {
                            bgcolor: 'transparent',
                            color: 'inherit',
                          }
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {status}
                        </Typography>
                      </Badge>
                      
                      <Chip
                        label={`${status === activeStatusTab ? filteredAppointments.length : 0} items`}
                        size="small"
                        color={status === activeStatusTab ? "primary" : "default"}
                        sx={{ 
                          borderRadius: 3,
                          fontSize: '0.75rem',
                          transition: 'all 0.3s',
                          '&:hover': {
                            transform: 'scale(1.2)',
                          }
                        }}
                      />
                    </Stack>
                  </Zoom>
                }
                value={status}
              />
            ))}
          </Tabs>
        </Paper>
      </Fade>

      {/* Enhanced Loading Indicator */}
      {loading && (
        <Backdrop open={loading} sx={{ zIndex: 1300, bgcolor: 'rgba(0,0,0,0.7)' }}>
          <Stack alignItems="center" spacing={4}>
            <Box sx={{ position: 'relative' }}>
              <CircularProgress 
                size={80} 
                thickness={4}
                sx={{ 
                  color: 'primary.main',
                  animation: 'pulse 2s ease-in-out infinite',
                }} 
              />
              <CircularProgress 
                size={100} 
                thickness={2}
                variant="determinate" 
                value={75}
                sx={{ 
                  color: 'secondary.main',
                  position: 'absolute',
                  top: -10,
                  left: -10,
                  animation: 'rotate 3s linear infinite',
                }} 
              />
              <Avatar
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  bgcolor: 'primary.main',
                  width: 48,
                  height: 48,
                }}
              >
                <EventIcon />
              </Avatar>
            </Box>
            
            <Paper 
              elevation={4}
              sx={{ 
                p: 3, 
                borderRadius: 4,
                bgcolor: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Typography variant="h5" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
                Loading Appointments
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Please wait while we fetch your appointment data...
              </Typography>
              {retryCount > 0 && (
                <Typography variant="body2" color="warning.main" sx={{ mt: 1 }}>
                  Retry attempt: {retryCount}/3
                </Typography>
              )}
              <LinearProgress 
                sx={{ 
                  mt: 2, 
                  borderRadius: 2,
                  height: 6,
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)',
                  }
                }} 
              />
            </Paper>
          </Stack>
        </Backdrop>
      )}

      {/* Enhanced Error Display */}
      {renderError()}

      {/* No Appointments Message */}
      {!loading && !error && filteredAppointments.length === 0 && appointments.length === 0 && (
        <Zoom in={true} timeout={800}>
          <Card sx={{ 
            p: 8, 
            textAlign: "center",
            borderRadius: 6,
            background: 'linear-gradient(135deg, rgba(158, 158, 158, 0.1) 0%, rgba(158, 158, 158, 0.2) 100%)',
            border: '2px dashed',
            borderColor: 'grey.300',
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'translateY(-12px)',
              boxShadow: '0 20px 40px rgba(158, 158, 158, 0.3)',
              borderColor: 'grey.400',
            }
          }}>
            <Box sx={{ mb: 4 }}>
              <Zoom in={true} timeout={1000}>
                <Avatar sx={{ 
                  width: 120, 
                  height: 120, 
                  bgcolor: 'grey.100',
                  mx: 'auto',
                  mb: 3,
                  transition: 'all 0.5s',
                  '&:hover': {
                    transform: 'rotate(360deg) scale(1.1)',
                    bgcolor: 'grey.200',
                  }
                }}>
                  <EventIcon sx={{ fontSize: 64, color: "grey.400" }} />
                </Avatar>
              </Zoom>
              
              <Typography variant="h3" color="text.secondary" gutterBottom sx={{ fontWeight: 'bold' }}>
                No Appointments Found
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                There are no appointments with <strong>{activeStatusTab.toLowerCase()}</strong> status.
              </Typography>
              
              <Stack direction="row" spacing={2} justifyContent="center">
                <Button 
                  variant="outlined" 
                  startIcon={<RefreshIcon />}
                  onClick={handleRefresh}
                  disabled={!isOnline}
                  sx={{ 
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 6px 15px rgba(25, 118, 210, 0.3)',
                    }
                  }}
                >
                  Refresh Data
                </Button>
               
              </Stack>
            </Box>
          </Card>
        </Zoom>
      )}

      {/* No Search Results Message */}
      {!loading && !error && appointments.length > 0 && filteredAppointments.length === 0 && searchQuery && (
        <Zoom in={true} timeout={800}>
          <Card sx={{ 
            p: 6, 
            textAlign: "center",
            borderRadius: 4,
            border: '2px dashed',
            borderColor: 'info.300',
            bgcolor: 'info.50',
          }}>
            <SearchIcon sx={{ fontSize: 64, color: "info.main", mb: 2 }} />
            <Typography variant="h4" color="info.main" gutterBottom sx={{ fontWeight: 'bold' }}>
              No Search Results
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              No appointments match your search query: "<strong>{searchQuery}</strong>"
            </Typography>
            <Button 
              variant="outlined" 
              onClick={() => setSearchQuery("")}
              sx={{ borderRadius: 3 }}
            >
              Clear Search
            </Button>
          </Card>
        </Zoom>
      )}

      {/* Enhanced Appointments List */}
      {!loading && !error && filteredAppointments.length > 0 && (
        <Stack spacing={3}>
          {filteredAppointments.map((appointment, index) => {
            const employee = employeeCache[appointment.employeeId] || null;
            const appointmentPackage = packageCache[appointment.packageId] || null;
            const statusColor = STATUS_COLORS[appointment.status] || STATUS_COLORS.PENDING;
            const isBookmarked = bookmarkedAppointments.has(appointment.appointmentId);
            const isHovered = hoveredCard === appointment.appointmentId;

            return (
              <Grow
                key={`${appointment.appointmentId}-${animationTrigger}`}
                in={true}
                timeout={300 + index * 100}
              >
                <Card
                  sx={{
                    borderRadius: 4,
                    overflow: "hidden",
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    background: isHovered 
                      ? 'linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(25, 118, 210, 0.1) 100%)'
                      : 'white',
                    border: '2px solid',
                    borderColor: isHovered ? 'primary.200' : 'grey.200',
                    '&:hover': {
                      transform: 'translateX(12px) translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                      borderColor: 'primary.main',
                    },
                  }}
                  onMouseEnter={() => setHoveredCard(appointment.appointmentId)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Status Color Bar */}
                  <Box sx={{ 
                    height: 6, 
                    bgcolor: statusColor.color,
                    background: `linear-gradient(90deg, ${statusColor.color}, ${statusColor.bg})`,
                  }} />
                  
                  <Accordion
                    expanded={expandedId === appointment.appointmentId}
                    onChange={handleAccordionChange(appointment.appointmentId)}
                    sx={{
                      boxShadow: 'none',
                      "&:before": { display: "none" },
                      bgcolor: 'transparent',
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <Zoom in={true} timeout={500}>
                          <IconButton sx={{
                            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            '&:hover': {
                              transform: 'scale(1.3) rotate(180deg)',
                              bgcolor: 'primary.50',
                            }
                          }}>
                            <ExpandMoreIcon />
                          </IconButton>
                        </Zoom>
                      }
                      sx={{
                        minHeight: 100,
                        transition: 'all 0.3s',
                        "& .MuiAccordionSummary-content": {
                          margin: "20px 0",
                        },
                      }}
                    >
                      <Grid container spacing={3} alignItems="center">
                        <Grid item xs={12} sm={3}>
                          <Slide direction="right" in={true} timeout={400 + index * 50}>
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <Badge
                                badgeContent={isBookmarked ? <BookmarkIcon sx={{ fontSize: 16 }} /> : null}
                                color="secondary"
                                sx={{
                                  '& .MuiBadge-badge': {
                                    bgcolor: 'transparent',
                                    color: 'secondary.main',
                                  }
                                }}
                              >
                                <Avatar sx={{ 
                                  bgcolor: 'primary.main',
                                  width: 48,
                                  height: 48,
                                  transition: 'all 0.3s',
                                  '&:hover': {
                                    transform: 'rotate(15deg) scale(1.1)',
                                  }
                                }}>
                                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    {appointment.appointmentId.toString().slice(-2)}
                                  </Typography>
                                </Avatar>
                              </Badge>
                              
                              <Box>
                                <Typography variant="h6" color="primary" sx={{
                                  fontWeight: 'bold',
                                  transition: 'all 0.2s',
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                  }
                                }}>
                                  #{appointment.appointmentId}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {employee?.name || (
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                      <CircularProgress size={16} />
                                      <span>Loading...</span>
                                    </Stack>
                                  )}
                                </Typography>
                              </Box>
                            </Stack>
                          </Slide>
                        </Grid>
                        
                        <Grid item xs={12} sm={3}>
                          <Slide direction="up" in={true} timeout={500 + index * 50}>
                            <Paper 
                              elevation={isHovered ? 4 : 1}
                              sx={{ 
                                p: 2,
                                borderRadius: 3,
                                bgcolor: isHovered ? 'primary.50' : 'grey.50',
                                transition: 'all 0.3s',
                                '&:hover': {
                                  transform: 'scale(1.05)',
                                }
                              }}
                            >
                              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                                <DateRangeIcon fontSize="small" color="primary" />
                                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'medium' }}>
                                  Booking Date
                                </Typography>
                              </Stack>
                              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                {appointment.bookingDate
                                  ? new Date(appointment.bookingDate).toLocaleDateString()
                                  : "N/A"}
                              </Typography>
                            </Paper>
                          </Slide>
                        </Grid>
                        
                        <Grid item xs={12} sm={3}>
                          <Zoom in={true} timeout={600 + index * 50}>
                            <Paper 
                              elevation={isHovered ? 6 : 2}
                              sx={{ 
                                p: 2,
                                borderRadius: 3,
                                bgcolor: statusColor.bg,
                                border: '2px solid',
                                borderColor: statusColor.border,
                                transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                                '&:hover': {
                                  transform: 'scale(1.1) rotate(3deg)',
                                  boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                                }
                              }}
                            >
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <Avatar sx={{ 
                                  bgcolor: statusColor.color, 
                                  width: 32, 
                                  height: 32,
                                  color: 'white',
                                }}>
                                  {STATUS_ICONS[appointment.status]}
                                </Avatar>
                                <Typography 
                                  variant="h6" 
                                  sx={{ 
                                    color: statusColor.color,
                                    fontWeight: 'bold',
                                  }}
                                >
                                  {appointment.status}
                                </Typography>
                              </Stack>
                            </Paper>
                          </Zoom>
                        </Grid>
                        
                        <Grid item xs={12} sm={3}>
                          <Stack direction="row" spacing={1} justifyContent="flex-end" alignItems="center">
                            <Tooltip title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}>
                              <IconButton
                                onClick={(e) => {
                                  e.stopPropagation();
                                  try {
                                    toggleBookmark(appointment.appointmentId);
                                  } catch (err) {
                                    handleError(err, "Managing bookmark");
                                  }
                                }}
                                sx={{
                                  color: isBookmarked ? 'secondary.main' : 'grey.400',
                                  transition: 'all 0.3s',
                                  '&:hover': {
                                    transform: 'scale(1.3)',
                                    color: 'secondary.main',
                                  }
                                }}
                              >
                                {isBookmarked ? <BookmarkIcon /> : <BookmarkIcon />}
                              </IconButton>
                            </Tooltip>
                            {renderActionButtons(appointment)}
                          </Stack>
                        </Grid>
                      </Grid>
                    </AccordionSummary>

                    <AccordionDetails sx={{ p: 4, bgcolor: 'grey.25' }}>
                      <Fade in={expandedId === appointment.appointmentId} timeout={500}>
                        <Box>
                          {/* Employee Details with error handling */}
                          {renderEmployeeDetails(employee, appointment.employeeId)}

                          {/* Appointment Package with error handling */}
                          {appointment.packageId && (
                            <Slide direction="up" in={true} timeout={800}>
                              <Box sx={{ mb: 4 }}>
                                {renderPackageInfo("Appointment Package", appointmentPackage, appointment.packageId)}
                              </Box>
                            </Slide>
                          )}

                          {/* Status History with error handling */}
                          <Slide direction="left" in={true} timeout={1000}>
                            <Card sx={{
                              borderRadius: 4,
                              background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.05) 0%, rgba(255, 193, 7, 0.1) 100%)',
                              border: '2px solid',
                              borderColor: 'warning.100',
                              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                              '&:hover': {
                                transform: 'translateY(-8px)',
                                boxShadow: '0 16px 32px rgba(255, 193, 7, 0.2)',
                                borderColor: 'warning.300',
                              }
                            }}>
                              <CardHeader
                                avatar={
                                  <Zoom in={true} timeout={1200}>
                                    <Avatar sx={{ bgcolor: 'warning.main', width: 48, height: 48 }}>
                                      <TimelineIcon />
                                    </Avatar>
                                  </Zoom>
                                }
                                title={
                                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                    Status History & Timeline
                                  </Typography>
                                }
                                action={
                                  <Chip 
                                    label="Live Updates" 
                                    color="warning"
                                    sx={{ 
                                      animation: 'glow 2s ease-in-out infinite alternate',
                                    }}
                                  />
                                }
                              />
                              <CardContent sx={{ pt: 0 }}>
                                {renderStatusHistory(appointment.statusHistory)}
                              </CardContent>
                            </Card>
                          </Slide>
                        </Box>
                      </Fade>
                    </AccordionDetails>
                  </Accordion>
                </Card>
              </Grow>
            );
          })}
        </Stack>
      )}

      {/* Enhanced Search/Filter Drawer */}
      <SwipeableDrawer
        anchor="right"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        onOpen={() => setFilterDrawerOpen(true)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 400,
            p: 3,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
            backdropFilter: 'blur(10px)',
          }
        }}
      >
        <Stack spacing={3}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              Search & Filter
            </Typography>
            <IconButton 
              onClick={() => setFilterDrawerOpen(false)}
              sx={{
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'rotate(90deg)',
                  bgcolor: 'error.50',
                }
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>
          
          <Divider />
          
          <TextField
            fullWidth
            label="Search Appointments"
            variant="outlined"
            value={searchQuery}
            onChange={(e) => {
              try {
                setSearchQuery(e.target.value);
              } catch (err) {
                handleError(err, "Updating search query");
              }
            }}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'scale(1.02)',
                },
                '&.Mui-focused': {
                  transform: 'scale(1.02)',
                  boxShadow: '0 4px 15px rgba(25, 118, 210, 0.2)',
                }
              }
            }}
            placeholder="Search by ID, employee name, email, or status..."
          />
          
          <Paper 
            elevation={2}
            sx={{ 
              p: 3, 
              borderRadius: 3,
              bgcolor: 'primary.50',
              border: '1px solid',
              borderColor: 'primary.100',
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', fontWeight: 'bold' }}>
              Quick Stats
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Paper elevation={1} sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                  <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                    {filteredAppointments.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Results Found
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={6}>
                <Paper elevation={1} sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                  <Typography variant="h4" color="secondary" sx={{ fontWeight: 'bold' }}>
                    {appointments.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Items
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
          
          {/* Error Summary */}
          {Object.keys(cacheErrors).length > 0 && (
            <Paper 
              elevation={2}
              sx={{ 
                p: 2, 
                borderRadius: 3,
                bgcolor: 'error.50',
                border: '1px solid',
                borderColor: 'error.200',
              }}
            >
              <Typography variant="h6" gutterBottom sx={{ color: 'error.main', fontWeight: 'bold' }}>
                <WarningIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Data Loading Issues
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {Object.keys(cacheErrors).length} items failed to load completely.
              </Typography>
              <Button 
                size="small" 
                variant="outlined" 
                color="error"
                onClick={() => {
                  setCacheErrors({});
                  handleRefresh();
                }}
                sx={{ mt: 1 }}
              >
                Retry All
              </Button>
            </Paper>
          )}
          
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={() => {
              try {
                setSearchQuery("");
                setFilterDrawerOpen(false);
              } catch (err) {
                handleError(err, "Clearing filters");
              }
            }}
            sx={{
              borderRadius: 3,
              py: 1.5,
              transition: 'all 0.3s',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: '0 8px 20px rgba(25, 118, 210, 0.4)',
              }
            }}
          >
            Clear All Filters
          </Button>
        </Stack>
      </SwipeableDrawer>

      {/* Action Confirmation Dialog */}
      <Dialog
        open={actionDialogOpen}
        onClose={() => setActionDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)',
            backdropFilter: 'blur(10px)',
          }
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ 
              bgcolor: actionType === 'VERIFIED' ? 'success.main' : 'error.main',
              width: 48,
              height: 48,
            }}>
              {actionType === 'VERIFIED' ? <CheckCircleIcon /> : <CancelIcon />}
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                Confirm {actionType === 'VERIFIED' ? 'Verification' : 'Rejection'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Appointment #{selectedAppointment}
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Reason (Optional)"
            variant="outlined"
            value={actionReason}
            onChange={(e) => setActionReason(e.target.value)}
            placeholder={`Enter reason for ${actionType.toLowerCase()}...`}
            sx={{
              mt: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              }
            }}
          />
        </DialogContent>
        
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button 
            onClick={() => setActionDialogOpen(false)}
            variant="outlined"
            sx={{ 
              borderRadius: 3,
              px: 3,
              transition: 'all 0.3s',
              '&:hover': {
                transform: 'translateY(-2px)',
              }
            }}
          >
            Cancel
          </Button>
          <Button 
            onClick={confirmAction}
            variant="contained"
            color={actionType === 'VERIFIED' ? 'success' : 'error'}
            disabled={!isOnline}
            sx={{ 
              borderRadius: 3,
              px: 4,
              transition: 'all 0.3s',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: 4,
              },
              '&:disabled': {
                bgcolor: 'grey.300',
                color: 'grey.500',
              }
            }}
          >
            Confirm {actionType === 'VERIFIED' ? 'Verification' : 'Rejection'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Enhanced Error Dialog */}
      {renderErrorDialog()}

      {/* Enhanced Success Snackbar */}
      <Snackbar 
        open={!!successMsg} 
        autoHideDuration={5000} 
        onClose={() => setSuccessMsg(null)}
        TransitionComponent={Slide}
        TransitionProps={{ direction: 'up' }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          severity="success" 
          variant="filled"
          onClose={() => setSuccessMsg(null)}
          sx={{
            borderRadius: 3,
            minWidth: 300,
            animation: 'bounce 0.6s ease-in-out',
          }}
          icon={
            <Avatar sx={{ bgcolor: 'success.light', width: 32, height: 32 }}>
              <CheckCircleIcon />
            </Avatar>
          }
        >
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Success!
          </Typography>
          <Typography variant="body2">
            {successMsg}
          </Typography>
        </Alert>
      </Snackbar>
    </Container>
  );
}