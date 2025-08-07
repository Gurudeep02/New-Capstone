// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Typography,
//   TextField,
//   Select,
//   MenuItem,
//   InputLabel,
//   FormControl,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Stack,
//   Tooltip,
//   IconButton,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Card,
//   CardContent,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import SendIcon from "@mui/icons-material/Send";
// import { USER_ENDPOINTS } from "../../mocks/API";

// const API_BASE = USER_ENDPOINTS.HOSPITAL;

// const STATUS_OPTIONS = [
//   "ALL",
//   "BOOKED",
//   "PENDING",
//   "VERIFIED",
//   "CANCELLED"
//   // (don't duplicate statuses here!)
// ];

// export default function Appointments() {
//   const [appointments, setAppointments] = useState([]);
//   const [filteredAppointments, setFilteredAppointments] = useState([]);
//   const [searchId, setSearchId] = useState("");
//   const [filterStatus, setFilterStatus] = useState("ALL");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [successMsg, setSuccessMsg] = useState(null);
//   const [employeeCache, setEmployeeCache] = useState({});
//   const [expandedId, setExpandedId] = useState(false);

//   const userJSON = sessionStorage.getItem("user");
//   const user = userJSON ? JSON.parse(userJSON) : null;
//   const hospitalId = user?.companyId || null;
//   const currentYear = new Date().getFullYear();

//   // For employee info caching
//   const fetchEmployee = async (employeeId) => {
//     if (!employeeId) return null;
//     if (employeeCache[employeeId]) return employeeCache[employeeId];
//     try {
//       const { data } = await axios.get(
//         `${USER_ENDPOINTS.EMPLOYEE}/getEmployeeById/${employeeId}`
//       );
//       setEmployeeCache((prev) => ({ ...prev, [employeeId]: data }));
//       return data;
//     } catch {
//       return null;
//     }
//   };

//   const safeSetAppointments = (data) => {
//     if (Array.isArray(data)) {
//       setAppointments(data);
//       setFilteredAppointments(data);
//     } else {
//       setAppointments([]);
//       setFilteredAppointments([]);
//     }
//   };

//   const fetchAppointments = async (status = "ALL") => {
//     setLoading(true);
//     setError(null);
//     try {
//       if (!hospitalId) {
//         setAppointments([]);
//         setFilteredAppointments([]);
//         setError("Hospital ID not found in session.");
//         setLoading(false);
//         return;
//       }
//       let url;
//       if (status && status !== "ALL") {
//         url = `${API_BASE}/allAppointments/byHospitalIdAndYearAndStatus/${hospitalId}/${currentYear}/${status}`;
//       } else {
//         url = `${API_BASE}/allAppointments/byHospitalIdAndYear/${hospitalId}/${currentYear}`;
//       }
//       const { data } = await axios.get(url);
//       if (Array.isArray(data) && data.length > 0) {
//         setAppointments(data);
//         setFilteredAppointments(data);
//       } else {
//         setAppointments([]);
//         setFilteredAppointments([]);
//         setError("No appointments found for this status.");
//       }
//     } catch (err) {
//       setAppointments([]);
//       setFilteredAppointments([]);
//       // Nice error for user, not just raw error
//       setError("No appointments found for this status.");
//       // Optionally log the actual error:
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAppointments(filterStatus);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [filterStatus, hospitalId]);

//   useEffect(() => {
//     if (searchId.trim() === "") {
//       setFilteredAppointments(appointments);
//       return;
//     }
//     const filtered = appointments.filter((appt) =>
//       appt.appointmentId?.toLowerCase().includes(searchId.toLowerCase())
//     );
//     setFilteredAppointments(filtered);
//   }, [searchId, appointments]);

//   // --- THE FIX: Define the handler for Accordion expand/collapse ---
//   const handleAccordionChange = (panel) => (event, isExpanded) => {
//     setExpandedId(isExpanded ? panel : false);
//   };

//   // --- Handler for sending status for verification ---
//   const handleSendForVerification = async (appointment) => {
//     if (!user || !hospitalId) {
//       setError("User or Hospital info missing.");
//       return;
//     }

//     try {
//       setLoading(true);

//       // Only send the new status!
//       const statusUpdateBody = {
//         newStatus: "PENDING",
//         updatedBy: user.username,
//         reason: "Sent for verification",
//       };

//       await axios.put(
//         `${API_BASE}/appointments/${
//           appointment.appointmentId
//         }/status`,
//         statusUpdateBody
//       );

//       setSuccessMsg(
//         `Appointment ${appointment.appointmentId} sent for verification.`
//       );
//       fetchAppointments(filterStatus);
//     } catch (err) {
//       setError("Failed to send appointment for verification.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- Render status history, forgiving for string or array ---
//   const renderStatusHistory = (statusHistory) => {
//     if (!statusHistory) return <Typography>-</Typography>;
//     let parsed = [];
//     if (typeof statusHistory === "string") {
//       try {
//         parsed = JSON.parse(statusHistory);
//       } catch {
//         return <Typography variant="body2">{statusHistory}</Typography>;
//       }
//     } else if (Array.isArray(statusHistory)) {
//       parsed = statusHistory;
//     }
//     if (!Array.isArray(parsed)) return <Typography>-</Typography>;

//     return (
//       <Stack spacing={2}>
//         {parsed.map((entry, index) => (
//           <Card key={index} sx={{ background: "#fafafa", mx: 0, my: 0 }}>
//             <CardContent>
//               <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
//                 {entry.status}
//               </Typography>
//               <Typography variant="body2">
//                 <b>Updated By:</b> {entry.updatedBy}
//               </Typography>
//               {entry.reason && (
//                 <Typography variant="body2">
//                   <b>Reason:</b> {entry.reason}
//                 </Typography>
//               )}
//               <Typography variant="body2">
//                 <b>Timestamp:</b>{" "}
//                 {entry.timestamp
//                   ? new Date(entry.timestamp).toLocaleString()
//                   : "-"}
//               </Typography>
//             </CardContent>
//           </Card>
//         ))}
//       </Stack>
//     );
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Appointments - {hospitalId} - {currentYear}
//       </Typography>

//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         spacing={2}
//         sx={{ mb: 3 }}
//       >
//         <TextField
//           label="Search by Appointment ID"
//           variant="outlined"
//           value={searchId}
//           onChange={(e) => setSearchId(e.target.value)}
//           sx={{ minWidth: 250 }}
//         />
//         <FormControl sx={{ minWidth: 180 }}>
//           <InputLabel>Status Filter</InputLabel>
//           <Select
//             label="Status Filter"
//             value={filterStatus}
//             onChange={(e) => setFilterStatus(e.target.value)}
//           >
//             {STATUS_OPTIONS.map((status) => (
//               <MenuItem key={status} value={status}>
//                 {status}
//               </MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//       </Stack>

//       {loading && (
//         <Box sx={{ display: "flex", justifyContent: "center", my: 3 }}>
//           <CircularProgress />
//         </Box>
//       )}

//       {/* Error Handling: Always clears list if error */}
//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {error}
//         </Alert>
//       )}

//       {!loading && !error && filteredAppointments.length === 0 && (
//         <Typography>No appointments found for this status.</Typography>
//       )}

//       {!loading && !error && filteredAppointments.length > 0 && (
//         <Box>
//           {filteredAppointments.map((appointment) => (
//             <Accordion
//               key={appointment.appointmentId}
//               expanded={expandedId === appointment.appointmentId}
//               onChange={handleAccordionChange(appointment.appointmentId)}
//             >
//               <AccordionSummary
//                 expandIcon={<ExpandMoreIcon />}
//                 aria-controls={`${appointment.appointmentId}-content`}
//                 id={`${appointment.appointmentId}-header`}
//               >
//                 <Box
//                   sx={{
//                     display: "flex",
//                     flexDirection: "row",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     width: "100%",
//                     flexWrap: "wrap",
//                     gap: 1,
//                   }}
//                 >
//                   <Typography
//                     sx={{
//                       width: { xs: "100%", sm: "30%" },
//                       fontWeight: "bold",
//                     }}
//                   >
//                     {appointment.appointmentId}
//                   </Typography>
//                   <Typography sx={{ width: { xs: "100%", sm: "30%" } }}>
//                     {appointment.bookingDate
//                       ? new Date(appointment.bookingDate).toLocaleString()
//                       : "N/A"}
//                   </Typography>
//                   <EmployeeInfo
//                     employeeId={appointment.employeeId}
//                     fetchEmployee={fetchEmployee}
//                   />
//                   <Typography
//                     sx={{
//                       width: { xs: "100%", sm: "20%" },
//                       fontWeight: "medium",
//                     }}
//                   >
//                     {appointment.status}
//                   </Typography>

//                   <Stack
//                     direction="row"
//                     spacing={1}
//                     sx={{
//                       width: { xs: "100%", sm: "10%" },
//                       justifyContent: "flex-end",
//                     }}
//                   >
//                     {appointment.status === "BOOKED" && (
//                       <Tooltip title="Send For Verification">
//                         <IconButton
//                           color="success"
//                           onClick={(e) => {
//                             e.stopPropagation(); // Prevent accordion toggle
//                             handleSendForVerification(appointment);
//                           }}
//                           aria-label={`Send appointment ${appointment.appointmentId} for verification`}
//                           size="small"
//                         >
//                           <SendIcon />
//                         </IconButton>
//                       </Tooltip>
//                     )}
//                   </Stack>
//                 </Box>
//               </AccordionSummary>
//               <AccordionDetails>
//                 <Typography variant="h6" gutterBottom>
//                   Status History
//                 </Typography>
//                 {renderStatusHistory(appointment.statusHistory)}
//               </AccordionDetails>
//             </Accordion>
//           ))}
//         </Box>
//       )}

//       <Snackbar
//         open={!!successMsg}
//         autoHideDuration={4000}
//         onClose={() => setSuccessMsg(null)}
//       >
//         <Alert severity="success" onClose={() => setSuccessMsg(null)}>
//           {successMsg}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }

// // --- EmployeeInfo subcomponent ---
// function EmployeeInfo({ employeeId, fetchEmployee }) {
//   const [employee, setEmployee] = useState(null);
//   const [loadingEmployee, setLoadingEmployee] = useState(true);

//   useEffect(() => {
//     setLoadingEmployee(true);
//     fetchEmployee(employeeId)
//       .then((emp) => setEmployee(emp))
//       .finally(() => setLoadingEmployee(false));
//   }, [employeeId, fetchEmployee]);

//   if (loadingEmployee) {
//     return <CircularProgress size={20} sx={{ width: "30%", minWidth: 100 }} />;
//   }

//   if (!employee) {
//     return (
//       <Typography
//         sx={{
//           width: "30%",
//           minWidth: 100,
//           fontStyle: "italic",
//           color: "text.disabled",
//         }}
//       >
//         Unknown Employee
//       </Typography>
//     );
//   }

//   return (
//     <Box sx={{ width: "30%", minWidth: 100 }}>
//       <Typography variant="subtitle2">{employee.name}</Typography>
//       <Typography variant="caption" color="text.secondary">
//         {employee.department || "No department info"}
//       </Typography>
//     </Box>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  CircularProgress,
  Snackbar,
  Alert,
  Stack,
  Tooltip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Fade,
  Slide,
  Zoom,
  Grow,
  Paper,
  Chip,
  Avatar,
  Divider,
  LinearProgress,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Send as SendIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Assignment as AssignmentIcon,
  Timeline as TimelineIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Cancel as CancelIcon,
  Pending as PendingIcon,
  Verified as VerifiedIcon,
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

const API_BASE = USER_ENDPOINTS.HOSPITAL;

const STATUS_OPTIONS = [
  "ALL",
  "BOOKED", 
  "PENDING",
  "VERIFIED",
  "CANCELLED"
];

const STATUS_COLORS = {
  BOOKED: "#2196F3",
  PENDING: "#FF9800", 
  VERIFIED: "#4CAF50",
  CANCELLED: "#F44336",
  ALL: "#9C27B0"
};

const STATUS_ICONS = {
  BOOKED: CalendarIcon,
  PENDING: PendingIcon,
  VERIFIED: VerifiedIcon,
  CANCELLED: CancelIcon,
};

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [employeeCache, setEmployeeCache] = useState({});
  const [expandedId, setExpandedId] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);

  const userJSON = sessionStorage.getItem("user");
  const user = userJSON ? JSON.parse(userJSON) : null;
  const hospitalId = user?.companyId || null;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const timer = setTimeout(() => setPageLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // For employee info caching
  const fetchEmployee = async (employeeId) => {
    if (!employeeId) return null;
    if (employeeCache[employeeId]) return employeeCache[employeeId];
    try {
      const { data } = await axios.get(
        `${USER_ENDPOINTS.EMPLOYEE}/getEmployeeById/${employeeId}`
      );
      setEmployeeCache((prev) => ({ ...prev, [employeeId]: data }));
      return data;
    } catch {
      return null;
    }
  };

  const safeSetAppointments = (data) => {
    if (Array.isArray(data)) {
      setAppointments(data);
      setFilteredAppointments(data);
    } else {
      setAppointments([]);
      setFilteredAppointments([]);
    }
  };

  const fetchAppointments = async (status = "ALL") => {
    setLoading(true);
    setError(null);
    try {
      if (!hospitalId) {
        setAppointments([]);
        setFilteredAppointments([]);
        setError("Hospital ID not found in session.");
        setLoading(false);
        return;
      }
      let url;
      if (status && status !== "ALL") {
        url = `${API_BASE}/allAppointments/byHospitalIdAndYearAndStatus/${hospitalId}/${currentYear}/${status}`;
      } else {
        url = `${API_BASE}/allAppointments/byHospitalIdAndYear/${hospitalId}/${currentYear}`;
      }
      const { data } = await axios.get(url);
      if (Array.isArray(data) && data.length > 0) {
        setAppointments(data);
        setFilteredAppointments(data);
      } else {
        setAppointments([]);
        setFilteredAppointments([]);
        setError("No appointments found for this status.");
      }
    } catch (err) {
      setAppointments([]);
      setFilteredAppointments([]);
      setError("No appointments found for this status.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments(filterStatus);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus, hospitalId]);

  useEffect(() => {
    if (searchId.trim() === "") {
      setFilteredAppointments(appointments);
      return;
    }
    const filtered = appointments.filter((appt) =>
      appt.appointmentId?.toLowerCase().includes(searchId.toLowerCase())
    );
    setFilteredAppointments(filtered);
  }, [searchId, appointments]);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedId(isExpanded ? panel : false);
  };

  const handleSendForVerification = async (appointment) => {
    if (!user || !hospitalId) {
      setError("User or Hospital info missing.");
      return;
    }

    try {
      setLoading(true);

      const statusUpdateBody = {
        newStatus: "PENDING",
        updatedBy: user.username,
        reason: "Sent for verification",
      };

      await axios.put(
        `${API_BASE}/appointments/${appointment.appointmentId}/status`,
        statusUpdateBody
      );

      setSuccessMsg(
        `Appointment ${appointment.appointmentId} sent for verification.`
      );
      fetchAppointments(filterStatus);
    } catch (err) {
      setError("Failed to send appointment for verification.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderStatusHistory = (statusHistory) => {
    if (!statusHistory) return <Typography>-</Typography>;
    let parsed = [];
    if (typeof statusHistory === "string") {
      try {
        parsed = JSON.parse(statusHistory);
      } catch {
        return <Typography variant="body2">{statusHistory}</Typography>;
      }
    } else if (Array.isArray(statusHistory)) {
      parsed = statusHistory;
    }
    if (!Array.isArray(parsed)) return <Typography>-</Typography>;

    return (
      <Stack spacing={2}>
        {parsed.map((entry, index) => {
          const StatusIcon = STATUS_ICONS[entry.status] || AssignmentIcon;
          return (
            <Grow key={index} in={true} timeout={300 + index * 100}>
              <Card 
                sx={{ 
                  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                  border: `2px solid ${STATUS_COLORS[entry.status] || '#ccc'}20`,
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 8px 25px ${STATUS_COLORS[entry.status] || '#ccc'}30`
                  }
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar 
                      sx={{ 
                        bgcolor: STATUS_COLORS[entry.status] || '#ccc',
                        mr: 2,
                        width: 40,
                        height: 40
                      }}
                    >
                      <StatusIcon />
                    </Avatar>
                    <Chip
                      label={entry.status}
                      sx={{
                        bgcolor: STATUS_COLORS[entry.status] || '#ccc',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '0.9rem'
                      }}
                    />
                  </Box>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Updated By:</strong> {entry.updatedBy}
                  </Typography>
                  {entry.reason && (
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      <strong>Reason:</strong> {entry.reason}
                    </Typography>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    <strong>Timestamp:</strong>{" "}
                    {entry.timestamp
                      ? new Date(entry.timestamp).toLocaleString()
                      : "-"}
                  </Typography>
                </CardContent>
              </Card>
            </Grow>
          );
        })}
      </Stack>
    );
  };

  return (
    <Box sx={{ p: 3, minHeight: '100vh', background: 'linear-gradient(135deg, #f3a2fcff 0%, #efcde5ff 100%)' }}>
      <Slide direction="down" in={pageLoaded} timeout={800}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 4, 
            mb: 4, 
            borderRadius: 4,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar sx={{ bgcolor: '#667eea', mr: 2, width: 56, height: 56 }}>
              <AssignmentIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <Box>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Appointments Management
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Hospital ID: {hospitalId} • Year: {currentYear}
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Slide>

      <Fade in={pageLoaded} timeout={1000}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 3, 
            mb: 3, 
            borderRadius: 3,
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            sx={{ mb: 2 }}
          >
            <Box sx={{ position: 'relative', minWidth: 300 }}>
              <TextField
                label="Search by Appointment ID"
                variant="outlined"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)'
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.25)'
                    }
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
                  ),
                }}
              />
            </Box>
            
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Status Filter</InputLabel>
              <Select
                label="Status Filter"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                sx={{
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)'
                  }
                }}
                startAdornment={<FilterListIcon sx={{ mr: 1 }} />}
              >
                {STATUS_OPTIONS.map((status) => (
                  <MenuItem key={status} value={status}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          bgcolor: STATUS_COLORS[status],
                          mr: 1
                        }}
                      />
                      {status}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Paper>
      </Fade>

      {loading && (
        <Fade in={loading}>
          <Paper 
            elevation={0}
            sx={{ 
              p: 4, 
              textAlign: 'center', 
              borderRadius: 3,
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <CircularProgress size={60} sx={{ mb: 2 }} />
            <Typography variant="h6">Loading appointments...</Typography>
            <LinearProgress sx={{ mt: 2, borderRadius: 2 }} />
          </Paper>
        </Fade>
      )}

      {error && (
        <Slide direction="left" in={!!error}>
          <Alert 
            severity="error" 
            sx={{ 
              mb: 2, 
              borderRadius: 3,
              '& .MuiAlert-icon': {
                fontSize: '2rem'
              }
            }}
          >
            <Typography variant="body1">{error}</Typography>
          </Alert>
        </Slide>
      )}

      {!loading && !error && filteredAppointments.length === 0 && (
        <Zoom in={true} timeout={600}>
          <Paper 
            elevation={0}
            sx={{ 
              p: 6, 
              textAlign: 'center', 
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Avatar sx={{ bgcolor: 'grey.300', width: 80, height: 80, mx: 'auto', mb: 2 }}>
              <AssignmentIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h5" color="text.secondary">
              No appointments found for this status
            </Typography>
          </Paper>
        </Zoom>
      )}

      {!loading && !error && filteredAppointments.length > 0 && (
        <Box>
          {filteredAppointments.map((appointment, index) => (
            <Grow key={appointment.appointmentId} in={true} timeout={300 + index * 100}>
              <Box sx={{ mb: 2 }}>
                <Accordion
                  expanded={expandedId === appointment.appointmentId}
                  onChange={handleAccordionChange(appointment.appointmentId)}
                  sx={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 3,
                    border: '1px solid rgba(255,255,255,0.3)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
                    },
                    '&:before': {
                      display: 'none',
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Zoom in={true}>
                        <ExpandMoreIcon 
                          sx={{ 
                            fontSize: 32,
                            transition: 'transform 0.3s ease',
                            color: STATUS_COLORS[appointment.status]
                          }} 
                        />
                      </Zoom>
                    }
                    aria-controls={`${appointment.appointmentId}-content`}
                    id={`${appointment.appointmentId}-header`}
                    sx={{ p: 3 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                        flexWrap: "wrap",
                        gap: 2,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', width: { xs: "100%", sm: "25%" } }}>
                        <Avatar 
                          sx={{ 
                            bgcolor: STATUS_COLORS[appointment.status],
                            mr: 2,
                            width: 48,
                            height: 48
                          }}
                        >
                          <AssignmentIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            {appointment.appointmentId}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Appointment ID
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ width: { xs: "100%", sm: "25%" } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                          <CalendarIcon sx={{ mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body1">
                            {appointment.bookingDate
                              ? new Date(appointment.bookingDate).toLocaleDateString()
                              : "N/A"}
                          </Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">
                          {appointment.bookingDate
                            ? new Date(appointment.bookingDate).toLocaleTimeString()
                            : ""}
                        </Typography>
                      </Box>

                      <Box sx={{ width: { xs: "100%", sm: "25%" } }}>
                        <EmployeeInfo
                          employeeId={appointment.employeeId}
                          fetchEmployee={fetchEmployee}
                        />
                      </Box>

                      <Box sx={{ width: { xs: "100%", sm: "15%" } }}>
                        <Chip
                          label={appointment.status}
                          sx={{
                            bgcolor: STATUS_COLORS[appointment.status],
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '0.9rem',
                            minWidth: 100
                          }}
                        />
                      </Box>

                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          width: { xs: "100%", sm: "10%" },
                          justifyContent: "flex-end",
                        }}
                      >
                        {appointment.status === "BOOKED" && (
                          <Zoom in={true} timeout={600}>
                            <Tooltip title="Send For Verification" arrow>
                              <IconButton
                                sx={{
                                  bgcolor: '#4CAF50',
                                  color: 'white',
                                  '&:hover': {
                                    bgcolor: '#45a049',
                                    transform: 'scale(1.1)'
                                  },
                                  transition: 'all 0.3s ease'
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSendForVerification(appointment);
                                }}
                                aria-label={`Send appointment ${appointment.appointmentId} for verification`}
                                size="large"
                              >
                                <SendIcon />
                              </IconButton>
                            </Tooltip>
                          </Zoom>
                        )}
                      </Stack>
                    </Box>
                  </AccordionSummary>
                  
                  <AccordionDetails sx={{ p: 4, pt: 0 }}>
                    <Divider sx={{ mb: 3 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <TimelineIcon sx={{ mr: 2, color: '#667eea', fontSize: 28 }} />
                      <Typography variant="h5" sx={{ fontWeight: 600, color: '#667eea' }}>
                        Status History
                      </Typography>
                    </Box>
                    {renderStatusHistory(appointment.statusHistory)}
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Grow>
          ))}
        </Box>
      )}

      <Snackbar
        open={!!successMsg}
        autoHideDuration={4000}
        onClose={() => setSuccessMsg(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          severity="success" 
          onClose={() => setSuccessMsg(null)}
          sx={{ 
            borderRadius: 3,
            '& .MuiAlert-icon': {
              fontSize: '1.5rem'
            }
          }}
        >
          <Typography variant="body1">{successMsg}</Typography>
        </Alert>
      </Snackbar>
    </Box>
  );
}

// EmployeeInfo subcomponent with animations
function EmployeeInfo({ employeeId, fetchEmployee }) {
  const [employee, setEmployee] = useState(null);
  const [loadingEmployee, setLoadingEmployee] = useState(true);

  useEffect(() => {
    setLoadingEmployee(true);
    fetchEmployee(employeeId)
      .then((emp) => setEmployee(emp))
      .finally(() => setLoadingEmployee(false));
  }, [employeeId, fetchEmployee]);

  if (loadingEmployee) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', width: "100%" }}>
        <CircularProgress size={24} sx={{ mr: 2 }} />
        <Typography variant="body2" color="text.secondary">
          Loading employee...
        </Typography>
      </Box>
    );
  }

  if (!employee) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', width: "100%" }}>
        <Avatar sx={{ bgcolor: 'grey.300', mr: 2, width: 40, height: 40 }}>
          <PersonIcon />
        </Avatar>
        <Box>
          <Typography variant="body2" sx={{ fontStyle: "italic", color: "text.disabled" }}>
            Unknown Employee
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Fade in={true} timeout={500}>
      <Box sx={{ display: 'flex', alignItems: 'center', width: "100%" }}>
        <Avatar 
          sx={{ 
            bgcolor: '#e598f3ff', 
            mr: 2, 
            width: 40, 
            height: 40,
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.1)'
            }
          }}
        >
          <PersonIcon />
        </Avatar>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {employee.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {employee.department || "No department info"}
          </Typography>
        </Box>
      </Box>
    </Fade>
  );
}