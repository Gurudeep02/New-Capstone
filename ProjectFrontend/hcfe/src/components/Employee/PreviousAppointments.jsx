// import React, { useState, useEffect } from "react";
// import {
//   Box, Card, CardContent, Typography, Button, Grid,
//   Dialog, DialogTitle, DialogContent, DialogActions,
//   TextField, FormControl, InputLabel, Select, MenuItem,
//   Alert, CircularProgress, Divider, Chip, Container,
//   Paper, Avatar, IconButton, Stack, Fade, Slide,
//   Collapse, Zoom, Grow, useTheme, alpha, Skeleton
// } from "@mui/material";
// import {
//   CalendarToday as CalendarIcon,
//   Schedule as ScheduleIcon,
//   LocalHospital as HospitalIcon,
//   Edit as EditIcon,
//   Cancel as CancelIcon,
//   CheckCircle as CheckCircleIcon,
//   Pending as PendingIcon,
//   Close as CloseIcon,
//   AccessTime as TimeIcon,
//   Person as PersonIcon,
//   Description as DescriptionIcon,
//   ExpandMore as ExpandMoreIcon,
//   ExpandLess as ExpandLessIcon,
//   History as HistoryIcon
// } from "@mui/icons-material";
// import { USER_ENDPOINTS } from "../../mocks/API";

// const AppointmentsList = () => {
//   const theme = useTheme();
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [user, setUser] = useState(null);
  
//   // Reschedule dialog state
//   const [rescheduleDialog, setRescheduleDialog] = useState(false);
//   const [selectedAppointment, setSelectedAppointment] = useState(null);
//   const [rescheduleLoading, setRescheduleLoading] = useState(false);
//   const [rescheduleData, setRescheduleData] = useState({
//     bookingDate: "",
//     bookingTime: ""
//   });

//   // Cancel dialog state
//   const [cancelDialog, setCancelDialog] = useState(false);
//   const [cancelReason, setCancelReason] = useState("");
//   const [cancelLoading, setCancelLoading] = useState(false);

//   // Animation states
//   const [expandedHistory, setExpandedHistory] = useState({});
//   const [hoveredCard, setHoveredCard] = useState(null);

//   // Load user from session storage
//   useEffect(() => {
//     const userData = sessionStorage.getItem("user");
//     if (userData) {
//       try {
//         const parsedUser = JSON.parse(userData);
//         setUser(parsedUser);
//         fetchAppointments(parsedUser._id || parsedUser.id);
//       } catch {
//         setError("Error loading user data");
//       }
//     } else {
//       setError("No user data found in session");
//     }
//   }, []);

//   // Fetch appointments for the employee
//   const fetchAppointments = async (employeeId) => {
//     try {
//       setLoading(true);
//       setError("");
//       const response = await fetch(
//         `${USER_ENDPOINTS.EMPLOYEE}/getAppointments/${employeeId}`
//       );
//       if (response.ok) {
//         const data = await response.json();
//         setAppointments(Array.isArray(data) ? data : []);
//       } else {
//         setError(`Failed to fetch appointments: ${response.status}`);
//       }
//     } catch (err) {
//       setError("Network error while fetching appointments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle reschedule dialog open
//   const handleRescheduleClick = (appointment) => {
//     setSelectedAppointment(appointment);
//     setRescheduleData({
//       bookingDate: appointment.bookingDate ? new Date(appointment.bookingDate).toISOString().split('T')[0] : "",
//       bookingTime: appointment.timeSlot ? new Date(appointment.timeSlot).toTimeString().slice(0, 5) : ""
//     });
//     setRescheduleDialog(true);
//   };

//   // Handle cancel dialog open
//   const handleCancelClick = (appointment) => {
//     setSelectedAppointment(appointment);
//     setCancelReason("");
//     setCancelDialog(true);
//   };

//   // Handle reschedule form change
//   const handleRescheduleChange = (field, value) => {
//     setRescheduleData(prev => ({ ...prev, [field]: value }));
//   };

//   // Submit reschedule request
//   const handleRescheduleSubmit = async () => {
//     if (!rescheduleData.bookingDate || !rescheduleData.bookingTime) {
//       setError("Please select both date and time");
//       return;
//     }

//     if (!selectedAppointment) {
//       setError("No appointment selected for reschedule");
//       return;
//     }

//     const appointmentId = selectedAppointment.appointmentId || selectedAppointment._id || selectedAppointment.id;

//     if (!appointmentId) {
//       setError("Invalid appointment ID");
//       return;
//     }

//     try {
//       setRescheduleLoading(true);
//       setError("");
      
//       const url = `${USER_ENDPOINTS.EMPLOYEE}/updateBooking/${appointmentId}/${rescheduleData.bookingDate}/${rescheduleData.bookingTime}`;

//       const response = await fetch(url, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" }
//       });

//       if (response.ok) {
//         setSuccess("Appointment rescheduled successfully");
//         setRescheduleDialog(false);
//         fetchAppointments(user._id || user.id);
//       } else {
//         const text = await response.text();
//         setError(`Failed to reschedule appointment: ${response.status} ${text}`);
//       }
//     } catch (error) {
//       setError(`Error rescheduling appointment: ${error.message}`);
//     } finally {
//       setRescheduleLoading(false);
//     }
//   };

//   // Submit cancel request
//   const handleCancelSubmit = async () => {
//     if (!cancelReason.trim()) {
//       setError("Please provide a reason for cancellation");
//       return;
//     }

//     try {
//       setCancelLoading(true);
//       setError("");
      
//       const appointmentId = selectedAppointment.appointmentId || selectedAppointment._id || selectedAppointment.id;

//       const response = await fetch(
//         `${USER_ENDPOINTS.EMPLOYEE}/changeStatusOfAppointment/${appointmentId}/CANCELLED/CANCELLED/${encodeURIComponent(user.name || user.username || user._id)}/${encodeURIComponent(cancelReason)}`,
//         {
//           method: "GET"
//         }
//       );

//       if (response.ok) {
//         setSuccess("Appointment cancelled successfully!");
//         setCancelDialog(false);
//         fetchAppointments(user._id || user.id);
//       } else {
//         setError(`Failed to cancel appointment: ${response.status}`);
//       }
//     } catch (err) {
//       setError(`Error cancelling appointment: ${err.message}`);
//     } finally {
//       setCancelLoading(false);
//     }
//   };

//   // Generate time slots
//   const generateTimeSlots = () => {
//     const slots = [];
//     for (let hour = 9; hour <= 17; hour++) {
//       for (let minute = 0; minute < 60; minute += 30) {
//         const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
//         slots.push(timeString);
//       }
//     }
//     return slots;
//   };

//   // Get status color and icon
//   const getStatusDisplay = (status) => {
//     switch (status?.toLowerCase()) {
//       case 'booked':
//         return {
//           color: 'success',
//           icon: <CheckCircleIcon fontSize="small" />,
//           label: 'Booked'
//         };
//       case 'cancelled':
//         return {
//           color: 'error',
//           icon: <CancelIcon fontSize="small" />,
//           label: 'Cancelled'
//         };
//       case 'completed':
//         return {
//           color: 'primary',
//           icon: <CheckCircleIcon fontSize="small" />,
//           label: 'Completed'
//         };
//       default:
//         return {
//           color: 'warning',
//           icon: <PendingIcon fontSize="small" />,
//           label: status || 'Pending'
//         };
//     }
//   };

//   // Format date and time
//   const formatDateTime = (dateTimeString) => {
//     if (!dateTimeString) return "Not specified";
//     const date = new Date(dateTimeString);
//     return {
//       date: date.toLocaleDateString('en-IN', {
//         day: '2-digit',
//         month: 'short',
//         year: 'numeric'
//       }),
//       time: date.toLocaleTimeString('en-IN', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: true
//       })
//     };
//   };

//   // Toggle history expansion
//   const toggleHistoryExpansion = (appointmentId) => {
//     setExpandedHistory(prev => ({
//       ...prev,
//       [appointmentId]: !prev[appointmentId]
//     }));
//   };

//   if (!user) {
//     return (
//       <Container maxWidth="lg" sx={{ py: 4 }}>
//         <Fade in timeout={800}>
//           <Alert 
//             severity="warning" 
//             sx={{ 
//               borderRadius: 3,
//               boxShadow: 3,
//               '& .MuiAlert-icon': {
//                 fontSize: '2rem'
//               }
//             }}
//           >
//             Please log in to view your appointments.
//           </Alert>
//         </Fade>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       {/* Animated Header Section */}
//       <Fade in timeout={1000}>
//         <Box sx={{ mb: 6, textAlign: 'center' }}>
//           <Typography 
//             variant="h3" 
//             component="h1" 
//             sx={{ 
//               fontWeight: 'bold', 
//               mb: 2, 
//               background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
//               backgroundClip: 'text',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//               animation: 'fadeInUp 1s ease-out'
//             }}
//           >
//             My Appointments
//           </Typography>
//           <Typography 
//             variant="h6" 
//             color="text.secondary"
//             sx={{
//               animation: 'fadeInUp 1s ease-out 0.2s both'
//             }}
//           >
//             View and manage your hospital appointments with ease
//           </Typography>
//         </Box>
//       </Fade>

//       {/* Animated Alerts */}
//       <Slide direction="down" in={!!error} mountOnEnter unmountOnExit>
//         <Alert 
//           severity="error" 
//           sx={{ 
//             mb: 2, 
//             borderRadius: 3,
//             boxShadow: 2,
//             animation: 'shake 0.5s ease-in-out'
//           }} 
//           onClose={() => setError("")}
//         >
//           {error}
//         </Alert>
//       </Slide>

//       <Slide direction="down" in={!!success} mountOnEnter unmountOnExit>
//         <Alert 
//           severity="success" 
//           sx={{ 
//             mb: 2, 
//             borderRadius: 3,
//             boxShadow: 2,
//             animation: 'pulse 1s ease-in-out'
//           }} 
//           onClose={() => setSuccess("")}
//         >
//           {success}
//         </Alert>
//       </Slide>

//       {/* Loading Animation */}
//       {loading ? (
//         <Box display="flex" flexDirection="column" alignItems="center" p={8}>
//           <CircularProgress 
//             size={80} 
//             thickness={4}
//             sx={{
//               color: 'primary.main',
//               animation: 'pulse 2s ease-in-out infinite'
//             }}
//           />
//           <Typography variant="h6" color="text.secondary" sx={{ mt: 3 }}>
//             Loading your appointments...
//           </Typography>
//         </Box>
//       ) : appointments.length === 0 ? (
//         <Grow in timeout={1000}>
//           <Paper 
//             sx={{ 
//               p: 8, 
//               textAlign: 'center', 
//               borderRadius: 4,
//               background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
//               boxShadow: 4
//             }}
//           >
//             <CalendarIcon sx={{ fontSize: 100, color: 'text.secondary', mb: 3, opacity: 0.7 }} />
//             <Typography variant="h4" color="text.secondary" gutterBottom sx={{ fontWeight: 'bold' }}>
//               No Appointments Available
//             </Typography>
//             <Typography variant="body1" color="text.secondary">
//               You haven't booked any appointments yet. Start by booking your first appointment!
//             </Typography>
//           </Paper>
//         </Grow>
//       ) : (
//         <Grid container spacing={4}>
//           {appointments.map((appointment, index) => {
//             const statusDisplay = getStatusDisplay(appointment.status);
//             const dateTime = formatDateTime(appointment.bookingDate);
//             const timeSlot = formatDateTime(appointment.timeSlot);
//             const appointmentId = appointment._id || appointment.id || index;
//             const isExpanded = expandedHistory[appointmentId];
//             const isHovered = hoveredCard === appointmentId;
            
//             return (
//               <Grid item xs={12} key={appointmentId}>
//                 <Grow in timeout={800 + index * 200}>
//                   <Card 
//                     onMouseEnter={() => setHoveredCard(appointmentId)}
//                     onMouseLeave={() => setHoveredCard(null)}
//                     sx={{ 
//                       borderRadius: 4, 
//                       boxShadow: isHovered ? 8 : 3,
//                       transform: isHovered ? 'translateY(-8px) scale(1.01)' : 'translateY(0) scale(1)',
//                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//                       background: isHovered 
//                         ? 'linear-gradient(135deg, #d7cd5fff 0%, #ded4a5ff 100%)' 
//                         : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
//                       border: isHovered ? '2px solid rgba(255,255,255,0.3)' : '1px solid rgba(0,0,0,0.1)',
//                       overflow: 'hidden',
//                       position: 'relative',
//                       '&::before': {
//                         content: '""',
//                         position: 'absolute',
//                         top: 0,
//                         left: 0,
//                         right: 0,
//                         height: '4px',
//                         background: statusDisplay.color === 'success' 
//                           ? 'linear-gradient(90deg, #4caf50, #8bc34a)'
//                           : statusDisplay.color === 'error'
//                           ? 'linear-gradient(90deg, #f44336, #ff9800)'
//                           : 'linear-gradient(90deg, #2196f3, #00bcd4)',
//                         animation: isHovered ? 'shimmer 2s ease-in-out infinite' : 'none'
//                       }
//                     }}
//                   >
//                     <CardContent sx={{ p: 4 }}>
//                       <Grid container spacing={3} alignItems="center">
//                         {/* Hospital Info with Animation */}
//                         <Grid item xs={12} sm={6} md={4}>
//                           <Stack direction="row" spacing={2} alignItems="center">
//                             <Zoom in timeout={1000 + index * 100}>
//                               <Avatar 
//                                 sx={{ 
//                                   bgcolor: isHovered ? 'rgba(255,255,255,0.2)' : 'primary.main',
//                                   width: 64, 
//                                   height: 64,
//                                   boxShadow: isHovered ? 4 : 2,
//                                   transition: 'all 0.3s ease',
//                                   border: isHovered ? '3px solid rgba(255,255,255,0.3)' : 'none'
//                                 }}
//                               >
//                                 <HospitalIcon sx={{ fontSize: '2rem' }} />
//                               </Avatar>
//                             </Zoom>
//                             <Box>
//                               <Typography 
//                                 variant="h6" 
//                                 sx={{ 
//                                   fontWeight: 'bold',
//                                   color: isHovered ? 'white' : 'text.primary',
//                                   transition: 'color 0.3s ease'
//                                 }}
//                               >
//                                 {appointment.hospitalName || `Hospital ID: ${appointment.hospitalId}`}
//                               </Typography>
//                               <Typography 
//                                 variant="body2" 
//                                 sx={{
//                                   color: isHovered ? 'rgba(255,255,255,0.8)' : 'text.secondary',
//                                   transition: 'color 0.3s ease'
//                                 }}
//                               >
//                                 {appointment.packageName || `Package ID: ${appointment.packageId}`}
//                               </Typography>
//                               <Fade in timeout={1200 + index * 100}>
//                                 <Chip
//                                   color={statusDisplay.color}
//                                   icon={statusDisplay.icon}
//                                   label={statusDisplay.label}
//                                   size="small"
//                                   sx={{ 
//                                     mt: 1,
//                                     boxShadow: 2,
//                                     animation: statusDisplay.color === 'success' ? 'pulse 2s ease-in-out infinite' : 'none'
//                                   }}
//                                 />
//                               </Fade>
//                             </Box>
//                           </Stack>
//                         </Grid>

//                         {/* Date & Time Info with Staggered Animation */}
//                         <Grid item xs={12} sm={6} md={4}>
//                           <Stack spacing={2}>
//                             <Fade in timeout={1400 + index * 100}>
//                               <Stack direction="row" alignItems="center" spacing={1}>
//                                 <CalendarIcon 
//                                   sx={{ 
//                                     color: isHovered ? 'rgba(255,255,255,0.8)' : 'action.active',
//                                     transition: 'color 0.3s ease'
//                                   }} 
//                                   fontSize="small" 
//                                 />
//                                 <Typography 
//                                   variant="body2"
//                                   sx={{
//                                     color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
//                                     transition: 'color 0.3s ease'
//                                   }}
//                                 >
//                                   <strong>Date:</strong> {dateTime.date}
//                                 </Typography>
//                               </Stack>
//                             </Fade>
//                             <Fade in timeout={1600 + index * 100}>
//                               <Stack direction="row" alignItems="center" spacing={1}>
//                                 <TimeIcon 
//                                   sx={{ 
//                                     color: isHovered ? 'rgba(255,255,255,0.8)' : 'action.active',
//                                     transition: 'color 0.3s ease'
//                                   }} 
//                                   fontSize="small" 
//                                 />
//                                 <Typography 
//                                   variant="body2"
//                                   sx={{
//                                     color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
//                                     transition: 'color 0.3s ease'
//                                   }}
//                                 >
//                                   <strong>Time:</strong> {timeSlot.time}
//                                 </Typography>
//                               </Stack>
//                             </Fade>
//                             {appointment.specialRequirements && appointment.specialRequirements !== "None" && (
//                               <Fade in timeout={1800 + index * 100}>
//                                 <Stack direction="row" alignItems="flex-start" spacing={1}>
//                                   <DescriptionIcon 
//                                     sx={{ 
//                                       color: isHovered ? 'rgba(255,255,255,0.8)' : 'action.active',
//                                       transition: 'color 0.3s ease'
//                                     }} 
//                                     fontSize="small" 
//                                   />
//                                   <Typography 
//                                     variant="body2"
//                                     sx={{
//                                       color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
//                                       transition: 'color 0.3s ease'
//                                     }}
//                                   >
//                                     <strong>Notes:</strong> {appointment.specialRequirements}
//                                   </Typography>
//                                 </Stack>
//                               </Fade>
//                             )}
//                           </Stack>
//                         </Grid>

//                         {/* Actions with Slide Animation */}
//                         <Grid item xs={12} md={4}>
//                           <Stack direction="row" spacing={2} justifyContent={{ xs: 'flex-start', md: 'flex-end' }}>
//                             {appointment.status?.toLowerCase() === 'booked' && (
//                               <>
//                                 <Slide direction="left" in timeout={2000 + index * 100}>
//                                   <Button
//                                     variant={isHovered ? "contained" : "outlined"}
//                                     startIcon={<EditIcon />}
//                                     onClick={() => handleRescheduleClick(appointment)}
//                                     sx={{ 
//                                       borderRadius: 3,
//                                       px: 3,
//                                       py: 1,
//                                       backgroundColor: isHovered ? 'rgba(255,255,255,0.2)' : 'transparent',
//                                       color: isHovered ? 'white' : 'primary.main',
//                                       borderColor: isHovered ? 'rgba(255,255,255,0.5)' : 'primary.main',
//                                       '&:hover': {
//                                         backgroundColor: isHovered ? 'rgba(255,255,255,0.3)' : 'primary.main',
//                                         color: 'white',
//                                         transform: 'scale(1.05)'
//                                       },
//                                       transition: 'all 0.3s ease'
//                                     }}
//                                   >
//                                     Reschedule
//                                   </Button>
//                                 </Slide>
//                                 <Slide direction="left" in timeout={2200 + index * 100}>
//                                   <Button
//                                     variant={isHovered ? "contained" : "outlined"}
//                                     color="error"
//                                     startIcon={<CancelIcon />}
//                                     onClick={() => handleCancelClick(appointment)}
//                                     sx={{ 
//                                       borderRadius: 3,
//                                       px: 3,
//                                       py: 1,
//                                       backgroundColor: isHovered ? 'rgba(244, 67, 54, 0.2)' : 'transparent',
//                                       '&:hover': {
//                                         transform: 'scale(1.05)'
//                                       },
//                                       transition: 'all 0.3s ease'
//                                     }}
//                                   >
//                                     Cancel
//                                   </Button>
//                                 </Slide>
//                               </>
//                             )}
//                             {appointment.status?.toLowerCase() !== 'booked' && (
//                               <Fade in timeout={2000 + index * 100}>
//                                 <Typography 
//                                   variant="body2" 
//                                   sx={{ 
//                                     fontStyle: 'italic',
//                                     color: isHovered ? 'rgba(255,255,255,0.7)' : 'text.secondary',
//                                     transition: 'color 0.3s ease'
//                                   }}
//                                 >
//                                   No actions available for {statusDisplay.label.toLowerCase()} appointments
//                                 </Typography>
//                               </Fade>
//                             )}
//                           </Stack>
//                         </Grid>
//                       </Grid>

//                       {/* Status History with Collapsible Animation */}
//                       {appointment.statusHistory && appointment.statusHistory.length > 0 && (
//                         <>
//                           <Divider sx={{ my: 3, opacity: isHovered ? 0.3 : 0.2 }} />
//                           <Box>
//                             <Stack 
//                               direction="row" 
//                               alignItems="center" 
//                               justifyContent="space-between"
//                               sx={{ cursor: 'pointer' }}
//                               onClick={() => toggleHistoryExpansion(appointmentId)}
//                             >
//                               <Stack direction="row" alignItems="center" spacing={1}>
//                                 <HistoryIcon 
//                                   sx={{ 
//                                     color: isHovered ? 'rgba(255,255,255,0.8)' : 'text.secondary',
//                                     transition: 'color 0.3s ease'
//                                   }} 
//                                 />
//                                 <Typography 
//                                   variant="subtitle2" 
//                                   sx={{ 
//                                     fontWeight: 'bold',
//                                     color: isHovered ? 'white' : 'text.primary',
//                                     transition: 'color 0.3s ease'
//                                   }}
//                                 >
//                                   Status History
//                                 </Typography>
//                               </Stack>
//                               <IconButton 
//                                 size="small"
//                                 sx={{
//                                   color: isHovered ? 'rgba(255,255,255,0.8)' : 'text.secondary',
//                                   transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
//                                   transition: 'all 0.3s ease'
//                                 }}
//                               >
//                                 <ExpandMoreIcon />
//                               </IconButton>
//                             </Stack>
                            
//                             <Collapse in={isExpanded} timeout={500}>
//                               <Stack spacing={1} sx={{ mt: 2 }}>
//                                 {appointment.statusHistory.slice(0, 3).map((history, idx) => (
//                                   <Fade in={isExpanded} timeout={300 * (idx + 1)} key={idx}>
//                                     <Paper 
//                                       sx={{ 
//                                         p: 2, 
//                                         bgcolor: isHovered ? 'rgba(255,255,255,0.1)' : 'grey.50',
//                                         borderRadius: 2,
//                                         transition: 'all 0.3s ease',
//                                         border: isHovered ? '1px solid rgba(255,255,255,0.2)' : 'none'
//                                       }}
//                                     >
//                                       <Grid container spacing={2} alignItems="center">
//                                         <Grid item xs={12} sm={3}>
//                                           <Chip
//                                             label={history.status}
//                                             size="small"
//                                             color={getStatusDisplay(history.status).color}
//                                             sx={{ boxShadow: 1 }}
//                                           />
//                                         </Grid>
//                                         <Grid item xs={12} sm={6}>
//                                           <Typography 
//                                             variant="body2"
//                                             sx={{
//                                               color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
//                                               transition: 'color 0.3s ease'
//                                             }}
//                                           >
//                                             {history.reason}
//                                           </Typography>
//                                         </Grid>
//                                         <Grid item xs={12} sm={3}>
//                                           <Typography 
//                                             variant="caption" 
//                                             sx={{
//                                               color: isHovered ? 'rgba(255,255,255,0.7)' : 'text.secondary',
//                                               transition: 'color 0.3s ease'
//                                             }}
//                                           >
//                                             {formatDateTime(history.timestamp).date}
//                                           </Typography>
//                                         </Grid>
//                                       </Grid>
//                                     </Paper>
//                                   </Fade>
//                                 ))}
//                               </Stack>
//                             </Collapse>
//                           </Box>
//                         </>
//                       )}
//                     </CardContent>
//                   </Card>
//                 </Grow>
//               </Grid>
//             );
//           })}
//         </Grid>
//       )}

//       {/* Reschedule Dialog with Enhanced Animations */}
//       <Dialog
//         open={rescheduleDialog}
//         onClose={() => setRescheduleDialog(false)}
//         maxWidth="sm"
//         fullWidth
//         TransitionComponent={Slide}
//         TransitionProps={{ direction: "up" }}
//         PaperProps={{ 
//           sx: { 
//             borderRadius: 4,
//             background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//             color: 'white',
//             boxShadow: 10
//           } 
//         }}
//       >
//         <DialogTitle>
//           <Stack direction="row" alignItems="center" justifyContent="space-between">
//             <Stack direction="row" alignItems="center" spacing={2}>
//               <Zoom in={rescheduleDialog} timeout={500}>
//                 <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)' }}>
//                   <EditIcon />
//                 </Avatar>
//               </Zoom>
//               <Box>
//                 <Typography variant="h6" sx={{ color: 'white' }}>Reschedule Appointment</Typography>
//                 <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
//                   {selectedAppointment?.hospitalName || 'Hospital Appointment'}
//                 </Typography>
//               </Box>
//             </Stack>
//             <IconButton 
//               onClick={() => setRescheduleDialog(false)}
//               sx={{ 
//                 color: 'rgba(255,255,255,0.8)',
//                 '&:hover': { 
//                   backgroundColor: 'rgba(255,255,255,0.1)',
//                   transform: 'rotate(90deg)'
//                 },
//                 transition: 'all 0.3s ease'
//               }}
//             >
//               <CloseIcon />
//             </IconButton>
//           </Stack>
//         </DialogTitle>
        
//         <DialogContent sx={{ px: 3 }}>
//           <Grid container spacing={3} sx={{ mt: 1 }}>
//             <Grid item xs={12} sm={6}>
//               <Fade in={rescheduleDialog} timeout={800}>
//                 <TextField
//                   fullWidth
//                   required
//                   type="date"
//                   label="New Booking Date"
//                   value={rescheduleData.bookingDate}
//                   onChange={(e) => handleRescheduleChange("bookingDate", e.target.value)}
//                   InputLabelProps={{ shrink: true }}
//                   inputProps={{
//                     min: new Date().toISOString().split("T")[0]
//                   }}
//                   sx={{ 
//                     '& .MuiOutlinedInput-root': { 
//                       borderRadius: 3,
//                       backgroundColor: 'rgba(255,255,255,0.1)',
//                       '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
//                       '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
//                       '&.Mui-focused fieldset': { borderColor: 'white' }
//                     },
//                     '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.8)' },
//                     '& .MuiInputBase-input': { color: 'white' }
//                   }}
//                 />
//               </Fade>
//             </Grid>
//             <Grid item xs={12} sm={6}>
//               <Fade in={rescheduleDialog} timeout={1000}>
//                 <FormControl fullWidth required>
//                   <InputLabel sx={{ color: 'rgba(255,255,255,0.8)' }}>New Time Slot</InputLabel>
//                   <Select
//                     value={rescheduleData.bookingTime}
//                     onChange={(e) => handleRescheduleChange("bookingTime", e.target.value)}
//                     label="New Time Slot"
//                     sx={{ 
//                       borderRadius: 3,
//                       backgroundColor: 'rgba(255,255,255,0.1)',
//                       color: 'white',
//                       '& .MuiOutlinedInput-notchedOutline': { 
//                         borderColor: 'rgba(255,255,255,0.3)' 
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': { 
//                         borderColor: 'rgba(255,255,255,0.5)' 
//                       },
//                       '&.Mui-focused .MuiOutlinedInput-notchedOutline': { 
//                         borderColor: 'white' 
//                       },
//                       '& .MuiSvgIcon-root': { color: 'white' }
//                     }}
//                   >
//                     {generateTimeSlots().map((time) => (
//                       <MenuItem key={time} value={time}>
//                         <Stack direction="row" alignItems="center" spacing={1}>
//                           <ScheduleIcon fontSize="small" />
//                           <Typography>{time}</Typography>
//                         </Stack>
//                       </MenuItem>
//                     ))}
//                   </Select>
//                 </FormControl>
//               </Fade>
//             </Grid>
//           </Grid>
//         </DialogContent>
        
//         <DialogActions sx={{ p: 3 }}>
//           <Button 
//             onClick={() => setRescheduleDialog(false)} 
//             disabled={rescheduleLoading}
//             sx={{ 
//               borderRadius: 3,
//               color: 'rgba(255,255,255,0.8)',
//               '&:hover': { 
//                 backgroundColor: 'rgba(255,255,255,0.1)',
//                 transform: 'scale(1.05)'
//               },
//               transition: 'all 0.3s ease'
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             onClick={handleRescheduleSubmit}
//             variant="contained"
//             disabled={!rescheduleData.bookingDate || !rescheduleData.bookingTime || rescheduleLoading}
//             sx={{ 
//               borderRadius: 3, 
//               px: 4,
//               backgroundColor: 'rgba(255,255,255,0.2)',
//               '&:hover': { 
//                 backgroundColor: 'rgba(255,255,255,0.3)',
//                 transform: 'scale(1.05)'
//               },
//               transition: 'all 0.3s ease'
//             }}
//           >
//             {rescheduleLoading ? (
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <CircularProgress size={20} color="inherit" />
//                 <span>Rescheduling...</span>
//               </Stack>
//             ) : (
//               "Reschedule"
//             )}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Cancel Dialog with Enhanced Animations */}
//       <Dialog
//         open={cancelDialog}
//         onClose={() => setCancelDialog(false)}
//         maxWidth="sm"
//         fullWidth
//         TransitionComponent={Slide}
//         TransitionProps={{ direction: "up" }}
//         PaperProps={{ 
//           sx: { 
//             borderRadius: 4,
//             background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
//             color: 'white',
//             boxShadow: 10
//           } 
//         }}
//       >
//         <DialogTitle>
//           <Stack direction="row" alignItems="center" justifyContent="space-between">
//             <Stack direction="row" alignItems="center" spacing={2}>
//               <Zoom in={cancelDialog} timeout={500}>
//                 <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)' }}>
//                   <CancelIcon />
//                 </Avatar>
//               </Zoom>
//               <Box>
//                 <Typography variant="h6" sx={{ color: 'white' }}>Cancel Appointment</Typography>
//                 <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
//                   {selectedAppointment?.hospitalName || 'Hospital Appointment'}
//                 </Typography>
//               </Box>
//             </Stack>
//             <IconButton 
//               onClick={() => setCancelDialog(false)}
//               sx={{ 
//                 color: 'rgba(255,255,255,0.8)',
//                 '&:hover': { 
//                   backgroundColor: 'rgba(255,255,255,0.1)',
//                   transform: 'rotate(90deg)'
//                 },
//                 transition: 'all 0.3s ease'
//               }}
//             >
//               <CloseIcon />
//             </IconButton>
//           </Stack>
//         </DialogTitle>
        
//         <DialogContent sx={{ px: 3 }}>
//           <Fade in={cancelDialog} timeout={600}>
//             <Alert 
//               severity="warning" 
//               sx={{ 
//                 mb: 3, 
//                 borderRadius: 3,
//                 backgroundColor: 'rgba(255,255,255,0.1)',
//                 color: 'white',
//                 '& .MuiAlert-icon': { color: 'white' }
//               }}
//             >
//               Are you sure you want to cancel this appointment? This action cannot be undone.
//             </Alert>
//           </Fade>
//           <Fade in={cancelDialog} timeout={800}>
//             <TextField
//               fullWidth
//               required
//               multiline
//               rows={3}
//               label="Reason for Cancellation"
//               value={cancelReason}
//               onChange={(e) => setCancelReason(e.target.value)}
//               placeholder="Please provide a reason for cancelling this appointment..."
//               sx={{ 
//                 '& .MuiOutlinedInput-root': { 
//                   borderRadius: 3,
//                   backgroundColor: 'rgba(255,255,255,0.1)',
//                   '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
//                   '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
//                   '&.Mui-focused fieldset': { borderColor: 'white' }
//                 },
//                 '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.8)' },
//                 '& .MuiInputBase-input': { color: 'white' },
//                 '& .MuiInputBase-input::placeholder': { color: 'rgba(255,255,255,0.6)' }
//               }}
//             />
//           </Fade>
//         </DialogContent>
        
//         <DialogActions sx={{ p: 3 }}>
//           <Button 
//             onClick={() => setCancelDialog(false)} 
//             disabled={cancelLoading}
//             sx={{ 
//               borderRadius: 3,
//               color: 'rgba(255,255,255,0.8)',
//               '&:hover': { 
//                 backgroundColor: 'rgba(255,255,255,0.1)',
//                 transform: 'scale(1.05)'
//               },
//               transition: 'all 0.3s ease'
//             }}
//           >
//             Keep Appointment
//           </Button>
//           <Button
//             onClick={handleCancelSubmit}
//             variant="contained"
//             disabled={!cancelReason.trim() || cancelLoading}
//             sx={{ 
//               borderRadius: 3, 
//               px: 4,
//               backgroundColor: 'rgba(255,255,255,0.2)',
//               '&:hover': { 
//                 backgroundColor: 'rgba(255,255,255,0.3)',
//                 transform: 'scale(1.05)'
//               },
//               transition: 'all 0.3s ease'
//             }}
//           >
//             {cancelLoading ? (
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <CircularProgress size={20} color="inherit" />
//                 <span>Cancelling...</span>
//               </Stack>
//             ) : (
//               "Cancel Appointment"
//             )}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Custom CSS for Animations */}
//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes shake {
//           0%, 100% { transform: translateX(0); }
//           10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
//           20%, 40%, 60%, 80% { transform: translateX(10px); }
//         }

//         @keyframes pulse {
//           0% { transform: scale(1); }
//           50% { transform: scale(1.05); }
//           100% { transform: scale(1); }
//         }

//         @keyframes shimmer {
//           0% { transform: translateX(-100%); }
//           100% { transform: translateX(100%); }
//         }

//         .MuiCard-root:hover {
//           cursor: pointer;
//         }

//         .MuiButton-root {
//           text-transform: none !important;
//           font-weight: 600 !important;
//         }

//         .MuiChip-root {
//           font-weight: 600 !important;
//         }

//         .MuiTypography-h3 {
//           font-family: 'Roboto', sans-serif !important;
//         }

//         .MuiDialog-paper {
//           backdrop-filter: blur(10px) !important;
//         }
//       `}</style>
//     </Container>
//   );
// };

// export default AppointmentsList;

import React, { useState, useEffect } from "react";
import {
  Box, Card, CardContent, Typography, Button, Grid,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, FormControl, InputLabel, Select, MenuItem,
  CircularProgress, Divider, Chip, Container,
  Paper, Avatar, IconButton, Stack, Fade, Slide,
  Collapse, Zoom, Grow, useTheme, alpha, Skeleton
} from "@mui/material";
import {
  CalendarToday as CalendarIcon,
  Schedule as ScheduleIcon,
  LocalHospital as HospitalIcon,
  Edit as EditIcon,
  Cancel as CancelIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Close as CloseIcon,
  AccessTime as TimeIcon,
  Person as PersonIcon,
  Description as DescriptionIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  History as HistoryIcon
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

const AppointmentsList = () => {
  const theme = useTheme();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  // Message Dialog states replacing inline alerts
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [messageDialogTitle, setMessageDialogTitle] = useState("");
  const [messageDialogContent, setMessageDialogContent] = useState("");
  const [messageDialogIsError, setMessageDialogIsError] = useState(false);

  // Reschedule dialog state
  const [rescheduleDialog, setRescheduleDialog] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [rescheduleLoading, setRescheduleLoading] = useState(false);
  const [rescheduleData, setRescheduleData] = useState({
    bookingDate: "",
    bookingTime: ""
  });

  // Cancel dialog state
  const [cancelDialog, setCancelDialog] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelLoading, setCancelLoading] = useState(false);

  // Animation states
  const [expandedHistory, setExpandedHistory] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);

  // Show message dialog helper
  const showMessageDialog = (title, content, isError) => {
    setMessageDialogTitle(title);
    setMessageDialogContent(content);
    setMessageDialogIsError(isError);
    setMessageDialogOpen(true);
  };

  // Load user from session storage
  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        fetchAppointments(parsedUser._id || parsedUser.id);
      } catch {
        showMessageDialog("Error", "Error loading user data", true);
      }
    } else {
      showMessageDialog("Warning", "No user data found in session", true);
    }
  }, []);

  // Fetch appointments for the employee
  const fetchAppointments = async (employeeId) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${USER_ENDPOINTS.EMPLOYEE}/getAppointments/${employeeId}`
      );
      if (response.ok) {
        const data = await response.json();
        setAppointments(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      showMessageDialog("Network Error", "Network error while fetching appointments", true);
    } finally {
      setLoading(false);
    }
  };

  // Handle reschedule dialog open
  const handleRescheduleClick = (appointment) => {
    setSelectedAppointment(appointment);
    setRescheduleData({
      bookingDate: appointment.bookingDate ? new Date(appointment.bookingDate).toISOString().split('T')[0] : "",
      bookingTime: appointment.timeSlot ? new Date(appointment.timeSlot).toTimeString().slice(0, 5) : ""
    });
    setRescheduleDialog(true);
  };

  // Handle cancel dialog open
  const handleCancelClick = (appointment) => {
    setSelectedAppointment(appointment);
    setCancelReason("");
    setCancelDialog(true);
  };

  // Handle reschedule form change
  const handleRescheduleChange = (field, value) => {
    setRescheduleData(prev => ({ ...prev, [field]: value }));
  };

  // Submit reschedule request
  const handleRescheduleSubmit = async () => {
    if (!rescheduleData.bookingDate || !rescheduleData.bookingTime) {
      showMessageDialog("Warning", "Please select both date and time", true);
      return;
    }

    if (!selectedAppointment) {
      showMessageDialog("Error", "No appointment selected for reschedule", true);
      return;
    }

    const appointmentId = selectedAppointment.appointmentId || selectedAppointment._id || selectedAppointment.id;

    if (!appointmentId) {
      showMessageDialog("Error", "Invalid appointment ID", true);
      return;
    }

    try {
      setRescheduleLoading(true);
      const url = `${USER_ENDPOINTS.EMPLOYEE}/updateBooking/${appointmentId}/${rescheduleData.bookingDate}/${rescheduleData.bookingTime}`;
      const response = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" }
      });

      if (response.ok) {
        showMessageDialog("Success", "Appointment rescheduled successfully", false);
        setRescheduleDialog(false);
        fetchAppointments(user._id || user.id);
      } else {
        const text = await response.text();
        showMessageDialog("Error", `Failed to reschedule appointment`, true);
      }
    } catch (error) {
      showMessageDialog("Error", `Error rescheduling appointment: ${error.message}`, true);
    } finally {
      setRescheduleLoading(false);
    }
  };

  // Submit cancel request
  const handleCancelSubmit = async () => {
    if (!cancelReason.trim()) {
      showMessageDialog("Warning", "Please provide a reason for cancellation", true);
      return;
    }

    try {
      setCancelLoading(true);
      const appointmentId = selectedAppointment.appointmentId || selectedAppointment._id || selectedAppointment.id;

      const response = await fetch(
        `${USER_ENDPOINTS.EMPLOYEE}/changeStatusOfAppointment/${appointmentId}/CANCELLED/CANCELLED/${encodeURIComponent(user.name || user.username || user._id)}/${encodeURIComponent(cancelReason)}`,
        {
          method: "GET"
        }
      );

      if (response.ok) {
        showMessageDialog("Success", "Appointment cancelled successfully!", false);
        setCancelDialog(false);
        fetchAppointments(user._id || user.id);
      } else {
        showMessageDialog("Error", `Failed to cancel appointment`, true);
      }
    } catch (err) {
      showMessageDialog("Error", `Error cancelling appointment: ${err.message}`, true);
    } finally {
      setCancelLoading(false);
    }
  };

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
        slots.push(timeString);
      }
    }
    return slots;
  };

  // Get status color and icon
  const getStatusDisplay = (status) => {
    switch (status?.toLowerCase()) {
      case 'booked':
        return {
          color: 'success',
          icon: <CheckCircleIcon fontSize="small" />,
          label: 'Booked'
        };
      case 'cancelled':
        return {
          color: 'error',
          icon: <CancelIcon fontSize="small" />,
          label: 'Cancelled'
        };
      case 'completed':
        return {
          color: 'primary',
          icon: <CheckCircleIcon fontSize="small" />,
          label: 'Completed'
        };
      default:
        return {
          color: 'warning',
          icon: <PendingIcon fontSize="small" />,
          label: status || 'Pending'
        };
    }
  };

  // Format date and time
  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return "Not specified";
    const date = new Date(dateTimeString);
    return {
      date: date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      time: date.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    };
  };

  // Toggle history expansion
  const toggleHistoryExpansion = (appointmentId) => {
    setExpandedHistory(prev => ({
      ...prev,
      [appointmentId]: !prev[appointmentId]
    }));
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Fade in timeout={800}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: 3,
              p: 4,
              textAlign: "center",
              background: `linear-gradient(135deg, ${theme.palette.warning.main}15, ${theme.palette.warning.main}08)`,
              border: `1px solid ${alpha(theme.palette.warning.main, 0.3)}`,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Please log in to view your appointments.
            </Typography>
          </Paper>
        </Fade>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Animated Header Section */}
      <Fade in timeout={1000}>
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 2,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'fadeInUp 1s ease-out'
            }}
          >
            My Appointments
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{
              animation: 'fadeInUp 1s ease-out 0.2s both'
            }}
          >
            View and manage your hospital appointments with ease
          </Typography>
        </Box>
      </Fade>

      {/* Display is handled now with a Dialog so no alerts here */}

      {/* Loading Animation */}
      {loading ? (
        <Box display="flex" flexDirection="column" alignItems="center" p={8}>
          <CircularProgress
            size={80}
            thickness={4}
            sx={{
              color: 'primary.main',
              animation: 'pulse 2s ease-in-out infinite'
            }}
          />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 3 }}>
            Loading your appointments...
          </Typography>
        </Box>
      ) : appointments.length === 0 ? (
        <Grow in timeout={1000}>
          <Paper
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 4,
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              boxShadow: 4
            }}
          >
            <CalendarIcon sx={{ fontSize: 100, color: 'text.secondary', mb: 3, opacity: 0.7 }} />
            <Typography variant="h4" color="text.secondary" gutterBottom sx={{ fontWeight: 'bold' }}>
              No Appointments Available
            </Typography>
            <Typography variant="body1" color="text.secondary">
              You haven't booked any appointments yet. Start by booking your first appointment!
            </Typography>
          </Paper>
        </Grow>
      ) : (
        <Grid container spacing={4}>
          {appointments.map((appointment, index) => {
            const statusDisplay = getStatusDisplay(appointment.status);
            const dateTime = formatDateTime(appointment.bookingDate);
            const timeSlot = formatDateTime(appointment.timeSlot);
            const appointmentId = appointment._id || appointment.id || index;
            const isExpanded = expandedHistory[appointmentId];
            const isHovered = hoveredCard === appointmentId;

            return (
              <Grid item xs={12} key={appointmentId}>
                <Grow in timeout={800 + index * 200}>
                  <Card
                    onMouseEnter={() => setHoveredCard(appointmentId)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{
                      borderRadius: 4,
                      boxShadow: isHovered ? 8 : 3,
                      transform: isHovered ? 'translateY(-8px) scale(1.01)' : 'translateY(0) scale(1)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      background: isHovered
                        ? 'linear-gradient(135deg, #d7cd5fff 0%, #ded4a5ff 100%)'
                        : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                      border: isHovered ? '2px solid rgba(255,255,255,0.3)' : '1px solid rgba(0,0,0,0.1)',
                      overflow: 'hidden',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: statusDisplay.color === 'success'
                          ? 'linear-gradient(90deg, #4caf50, #8bc34a)'
                          : statusDisplay.color === 'error'
                            ? 'linear-gradient(90deg, #f44336, #ff9800)'
                            : 'linear-gradient(90deg, #2196f3, #00bcd4)',
                        animation: isHovered ? 'shimmer 2s ease-in-out infinite' : 'none'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      {/* Rest of your appointment card UI remains unchanged */}
                      <Grid container spacing={3} alignItems="center">
                        {/* Hospital Info with Animation */}
                        <Grid item xs={12} sm={6} md={4}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Zoom in timeout={1000 + index * 100}>
                              <Avatar
                                sx={{
                                  bgcolor: isHovered ? 'rgba(255,255,255,0.2)' : 'primary.main',
                                  width: 64,
                                  height: 64,
                                  boxShadow: isHovered ? 4 : 2,
                                  transition: 'all 0.3s ease',
                                  border: isHovered ? '3px solid rgba(255,255,255,0.3)' : 'none'
                                }}
                              >
                                <HospitalIcon sx={{ fontSize: '2rem' }} />
                              </Avatar>
                            </Zoom>
                            <Box>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 'bold',
                                  color: isHovered ? 'white' : 'text.primary',
                                  transition: 'color 0.3s ease'
                                }}
                              >
                                {appointment.hospitalName || `Hospital ID: ${appointment.hospitalId}`}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: isHovered ? 'rgba(255,255,255,0.8)' : 'text.secondary',
                                  transition: 'color 0.3s ease'
                                }}
                              >
                                {appointment.packageName || `Package ID: ${appointment.packageId}`}
                              </Typography>
                              <Fade in timeout={1200 + index * 100}>
                                <Chip
                                  color={statusDisplay.color}
                                  icon={statusDisplay.icon}
                                  label={statusDisplay.label}
                                  size="small"
                                  sx={{
                                    mt: 1,
                                    boxShadow: 2,
                                    animation: statusDisplay.color === 'success' ? 'pulse 2s ease-in-out infinite' : 'none'
                                  }}
                                />
                              </Fade>
                            </Box>
                          </Stack>
                        </Grid>

                        {/* Date & Time Info with Staggered Animation */}
                        <Grid item xs={12} sm={6} md={4}>
                          <Stack spacing={2}>
                            <Fade in timeout={1400 + index * 100}>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <CalendarIcon
                                  sx={{
                                    color: isHovered ? 'rgba(255,255,255,0.8)' : 'action.active',
                                    transition: 'color 0.3s ease'
                                  }}
                                  fontSize="small"
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
                                    transition: 'color 0.3s ease'
                                  }}
                                >
                                  <strong>Date:</strong> {dateTime.date}
                                </Typography>
                              </Stack>
                            </Fade>
                            <Fade in timeout={1600 + index * 100}>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <TimeIcon
                                  sx={{
                                    color: isHovered ? 'rgba(255,255,255,0.8)' : 'action.active',
                                    transition: 'color 0.3s ease'
                                  }}
                                  fontSize="small"
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
                                    transition: 'color 0.3s ease'
                                  }}
                                >
                                  <strong>Time:</strong> {timeSlot.time}
                                </Typography>
                              </Stack>
                            </Fade>
                            {appointment.specialRequirements && appointment.specialRequirements !== "None" && (
                              <Fade in timeout={1800 + index * 100}>
                                <Stack direction="row" alignItems="flex-start" spacing={1}>
                                  <DescriptionIcon
                                    sx={{
                                      color: isHovered ? 'rgba(255,255,255,0.8)' : 'action.active',
                                      transition: 'color 0.3s ease'
                                    }}
                                    fontSize="small"
                                  />
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
                                      transition: 'color 0.3s ease'
                                    }}
                                  >
                                    <strong>Notes:</strong> {appointment.specialRequirements}
                                  </Typography>
                                </Stack>
                              </Fade>
                            )}
                          </Stack>
                        </Grid>

                        {/* Actions */}
                        <Grid item xs={12} md={4}>
                          <Stack direction="row" spacing={2} justifyContent={{ xs: 'flex-start', md: 'flex-end' }}>
                            {appointment.status?.toLowerCase() === 'booked' && (
                              <>
                                <Slide direction="left" in timeout={2000 + index * 100}>
                                  <Button
                                    variant={isHovered ? "contained" : "outlined"}
                                    startIcon={<EditIcon />}
                                    onClick={() => handleRescheduleClick(appointment)}
                                    sx={{
                                      borderRadius: 3,
                                      px: 3,
                                      py: 1,
                                      backgroundColor: isHovered ? 'rgba(255,255,255,0.2)' : 'transparent',
                                      color: isHovered ? 'white' : 'primary.main',
                                      borderColor: isHovered ? 'rgba(255,255,255,0.5)' : 'primary.main',
                                      '&:hover': {
                                        backgroundColor: isHovered ? 'rgba(255,255,255,0.3)' : 'primary.main',
                                        color: 'white',
                                        transform: 'scale(1.05)'
                                      },
                                      transition: 'all 0.3s ease'
                                    }}
                                  >
                                    Reschedule
                                  </Button>
                                </Slide>
                                <Slide direction="left" in timeout={2200 + index * 100}>
                                  <Button
                                    variant={isHovered ? "contained" : "outlined"}
                                    color="error"
                                    startIcon={<CancelIcon />}
                                    onClick={() => handleCancelClick(appointment)}
                                    sx={{
                                      borderRadius: 3,
                                      px: 3,
                                      py: 1,
                                      backgroundColor: isHovered ? 'rgba(244, 67, 54, 0.2)' : 'transparent',
                                      '&:hover': {
                                        transform: 'scale(1.05)'
                                      },
                                      transition: 'all 0.3s ease'
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                </Slide>
                              </>
                            )}
                            {appointment.status?.toLowerCase() !== 'booked' && (
                              <Fade in timeout={2000 + index * 100}>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontStyle: 'italic',
                                    color: isHovered ? 'rgba(255,255,255,0.7)' : 'text.secondary',
                                    transition: 'color 0.3s ease'
                                  }}
                                >
                                  No actions available for {statusDisplay.label.toLowerCase()} appointments
                                </Typography>
                              </Fade>
                            )}
                          </Stack>
                        </Grid>
                      </Grid>

                      {/* Status History with Collapsible Animation */}
                      {appointment.statusHistory && appointment.statusHistory.length > 0 && (
                        <>
                          <Divider sx={{ my: 3, opacity: isHovered ? 0.3 : 0.2 }} />
                          <Box>
                            <Stack
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                              sx={{ cursor: 'pointer' }}
                              onClick={() => toggleHistoryExpansion(appointmentId)}
                            >
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <HistoryIcon
                                  sx={{
                                    color: isHovered ? 'rgba(255,255,255,0.8)' : 'text.secondary',
                                    transition: 'color 0.3s ease'
                                  }}
                                />
                                <Typography
                                  variant="subtitle2"
                                  sx={{
                                    fontWeight: 'bold',
                                    color: isHovered ? 'white' : 'text.primary',
                                    transition: 'color 0.3s ease'
                                  }}
                                >
                                  Status History
                                </Typography>
                              </Stack>
                              <IconButton
                                size="small"
                                sx={{
                                  color: isHovered ? 'rgba(255,255,255,0.8)' : 'text.secondary',
                                  transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                  transition: 'all 0.3s ease'
                                }}
                              >
                                <ExpandMoreIcon />
                              </IconButton>
                            </Stack>

                            <Collapse in={isExpanded} timeout={500}>
                              <Stack spacing={1} sx={{ mt: 2 }}>
                                {appointment.statusHistory.slice(0, 3).map((history, idx) => (
                                  <Fade in={isExpanded} timeout={300 * (idx + 1)} key={idx}>
                                    <Paper
                                      sx={{
                                        p: 2,
                                        bgcolor: isHovered ? 'rgba(255,255,255,0.1)' : 'grey.50',
                                        borderRadius: 2,
                                        transition: 'all 0.3s ease',
                                        border: isHovered ? '1px solid rgba(255,255,255,0.2)' : 'none'
                                      }}
                                    >
                                      <Grid container spacing={2} alignItems="center">
                                        <Grid item xs={12} sm={3}>
                                          <Chip
                                            label={history.status}
                                            size="small"
                                            color={getStatusDisplay(history.status).color}
                                            sx={{ boxShadow: 1 }}
                                          />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                          <Typography
                                            variant="body2"
                                            sx={{
                                              color: isHovered ? 'rgba(255,255,255,0.9)' : 'text.primary',
                                              transition: 'color 0.3s ease'
                                            }}
                                          >
                                            {history.reason}
                                          </Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={3}>
                                          <Typography
                                            variant="caption"
                                            sx={{
                                              color: isHovered ? 'rgba(255,255,255,0.7)' : 'text.secondary',
                                              transition: 'color 0.3s ease'
                                            }}
                                          >
                                            {formatDateTime(history.timestamp).date}
                                          </Typography>
                                        </Grid>
                                      </Grid>
                                    </Paper>
                                  </Fade>
                                ))}
                              </Stack>
                            </Collapse>
                          </Box>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </Grow>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Reschedule Dialog with Enhanced Animations */}
      <Dialog
        open={rescheduleDialog}
        onClose={() => setRescheduleDialog(false)}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Slide}
        TransitionProps={{ direction: "up" }}
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            boxShadow: 10
          }
        }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={2}>
              <Zoom in={rescheduleDialog} timeout={500}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)' }}>
                  <EditIcon />
                </Avatar>
              </Zoom>
              <Box>
                <Typography variant="h6" sx={{ color: 'white' }}>Reschedule Appointment</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {selectedAppointment?.hospitalName || 'Hospital Appointment'}
                </Typography>
              </Box>
            </Stack>
            <IconButton
              onClick={() => setRescheduleDialog(false)}
              sx={{
                color: 'rgba(255,255,255,0.8)',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  transform: 'rotate(90deg)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ px: 3 }}>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Fade in={rescheduleDialog} timeout={800}>
                <TextField
                  fullWidth
                  required
                  type="date"
                  label="New Booking Date"
                  value={rescheduleData.bookingDate}
                  onChange={(e) => handleRescheduleChange("bookingDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    min: new Date().toISOString().split("T")[0]
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                      '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                      '&.Mui-focused fieldset': { borderColor: 'white' }
                    },
                    '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.8)' },
                    '& .MuiInputBase-input': { color: 'white' }
                  }}
                />
              </Fade>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Fade in={rescheduleDialog} timeout={1000}>
                <FormControl fullWidth required>
                  <InputLabel sx={{ color: 'rgba(255,255,255,0.8)' }}>New Time Slot</InputLabel>
                  <Select
                    value={rescheduleData.bookingTime}
                    onChange={(e) => handleRescheduleChange("bookingTime", e.target.value)}
                    label="New Time Slot"
                    sx={{
                      borderRadius: 3,
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: 'white',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255,255,255,0.3)'
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255,255,255,0.5)'
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'white'
                      },
                      '& .MuiSvgIcon-root': { color: 'white' }
                    }}
                  >
                    {generateTimeSlots().map((time) => (
                      <MenuItem key={time} value={time}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <ScheduleIcon fontSize="small" />
                          <Typography>{time}</Typography>
                        </Stack>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Fade>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setRescheduleDialog(false)}
            disabled={rescheduleLoading}
            sx={{
              borderRadius: 3,
              color: 'rgba(255,255,255,0.8)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleRescheduleSubmit}
            variant="contained"
            disabled={!rescheduleData.bookingDate || !rescheduleData.bookingTime || rescheduleLoading}
            sx={{
              borderRadius: 3,
              px: 4,
              backgroundColor: 'rgba(255,255,255,0.2)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            {rescheduleLoading ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} color="inherit" />
                <span>Rescheduling...</span>
              </Stack>
            ) : (
              "Reschedule"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Cancel Dialog with Enhanced Animations */}
      <Dialog
        open={cancelDialog}
        onClose={() => setCancelDialog(false)}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Slide}
        TransitionProps={{ direction: "up" }}
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
            color: 'white',
            boxShadow: 10
          }
        }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={2}>
              <Zoom in={cancelDialog} timeout={500}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)' }}>
                  <CancelIcon />
                </Avatar>
              </Zoom>
              <Box>
                <Typography variant="h6" sx={{ color: 'white' }}>Cancel Appointment</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {selectedAppointment?.hospitalName || 'Hospital Appointment'}
                </Typography>
              </Box>
            </Stack>
            <IconButton
              onClick={() => setCancelDialog(false)}
              sx={{
                color: 'rgba(255,255,255,0.8)',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  transform: 'rotate(90deg)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ px: 3 }}>
          <Fade in={cancelDialog} timeout={600}>
            <Paper
              variant="outlined"
              sx={{
                mb: 3,
                borderRadius: 3,
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                p: 1.5,
              }}
            >
              <CancelIcon />
              <Typography>
                Are you sure you want to cancel this appointment? This action cannot be undone.
              </Typography>
            </Paper>
          </Fade>
          <Fade in={cancelDialog} timeout={800}>
            <TextField
              fullWidth
              required
              multiline
              rows={3}
              label="Reason for Cancellation"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Please provide a reason for cancelling this appointment..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  '&.Mui-focused fieldset': { borderColor: 'white' }
                },
                '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.8)' },
                '& .MuiInputBase-input': { color: 'white' },
                '& .MuiInputBase-input::placeholder': { color: 'rgba(255,255,255,0.6)' }
              }}
            />
          </Fade>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setCancelDialog(false)}
            disabled={cancelLoading}
            sx={{
              borderRadius: 3,
              color: 'rgba(255,255,255,0.8)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Keep Appointment
          </Button>
          <Button
            onClick={handleCancelSubmit}
            variant="contained"
            disabled={!cancelReason.trim() || cancelLoading}
            sx={{
              borderRadius: 3,
              px: 4,
              backgroundColor: 'rgba(255,255,255,0.2)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            {cancelLoading ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} color="inherit" />
                <span>Cancelling...</span>
              </Stack>
            ) : (
              "Cancel Appointment"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Message Dialog for error/success messages */}
      <Dialog
        open={messageDialogOpen}
        onClose={() => setMessageDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        aria-labelledby="message-dialog-title"
        aria-describedby="message-dialog-content"
      >
        <DialogTitle sx={{ color: messageDialogIsError ? theme.palette.error.main : theme.palette.success.main }}>
          {messageDialogTitle}
        </DialogTitle>
        <DialogContent dividers>
          <Typography id="message-dialog-content" variant="body1">
            {messageDialogContent}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setMessageDialogOpen(false)}
            color={messageDialogIsError ? "error" : "primary"}
            sx={{ fontWeight: 700 }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>

      {/* Custom CSS for Animations removed per requirements */}
    </Container>
  );
};

export default AppointmentsList;
