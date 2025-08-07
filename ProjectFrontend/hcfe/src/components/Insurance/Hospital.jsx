// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Chip,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   FormControl,
//   Grid,
//   IconButton,
//   InputLabel,
//   MenuItem,
//   Select,
//   TextField,
//   Typography,
//   Alert,
//   CircularProgress,
//   Tooltip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Fade,
//   Slide,
//   Zoom,
//   Grow,
//   Collapse,
//   Avatar,
//   CardActionArea,
//   Skeleton,
//   InputAdornment,
//   Divider,
// } from "@mui/material";
// import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import {
//   Add as AddIcon,
//   Edit as EditIcon,
//   Business as HospitalIcon,
//   Search as SearchIcon,
//   LocationOn as LocationIcon,
//   CalendarToday as CalendarIcon,
//   CheckCircle as ActiveIcon,
//   Cancel as InactiveIcon,
//   Schedule as PendingIcon,
//   AccessTime as ExpiredIcon,
//   LocalHospital as MedicalIcon,
// } from "@mui/icons-material";
// import { USER_ENDPOINTS } from "../../mocks/API";

// export const HospitalPartnershipManager = () => {
//   // State
//   const [partners, setPartners] = useState([]);
//   const [hospitalDetails, setHospitalDetails] = useState({});
//   const [allHospitals, setAllHospitals] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [alert, setAlert] = useState({ show: false, message: "", severity: "success" });
//   const [searchQuery, setSearchQuery] = useState("");
//   const [showContent, setShowContent] = useState(false);
//   const [tableRowAnimations, setTableRowAnimations] = useState({});

//   // Form State
//   const [formData, setFormData] = useState({
//     hospitalId: "",
//     hospitalName: "",
//     partnershipStartDate: null,
//     partnershipEndDate: null,
//     status: "Active",
//   });

//   const getUserData = () => {
//     try {
//       const userData = sessionStorage.getItem("user");
//       return userData ? JSON.parse(userData) : null;
//     } catch {
//       return null;
//     }
//   };
//   const user = getUserData();
//   const agencyId = user?.companyId;

//   const showAlert = (message, severity = "success") => {
//     setAlert({ show: true, message, severity });
//     setTimeout(() => setAlert({ show: false, message: "", severity: "success" }), 5000);
//   };

//   const fetchHospitalPartners = async () => {
//     if (!agencyId) {
//       showAlert("No agency ID found in session", "error");
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await fetch(
//         `${USER_ENDPOINTS.INSURANCE}/getAllPartnerHospitalsByAgencyId/${agencyId}`
//       );
//       if (!res.ok) throw new Error("Failed to fetch hospital partners");
//       const data = await res.json();
//       setPartners(data);
      
//       // Animate table rows one by one
//       data.forEach((_, index) => {
//         setTimeout(() => {
//           setTableRowAnimations(prev => ({ ...prev, [index]: true }));
//         }, index * 100);
//       });

//       data.forEach(({ hospitalId }) => {
//         if (hospitalId) fetchHospitalDetail(hospitalId);
//       });
//     } catch {
//       showAlert("Failed to load hospital partners", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchHospitalDetail = async (hospitalId) => {
//     if (hospitalDetails[hospitalId]) return;
//     try {
//       const res = await fetch(`${USER_ENDPOINTS.INSURANCE}/getHospitalById/${hospitalId}`);
//       if (!res.ok) throw new Error("Failed to fetch hospital details");
//       const data = await res.json();
//       setHospitalDetails((prev) => ({ ...prev, [hospitalId]: data }));
//     } catch {
//       // Silent fail to avoid noise
//     }
//   };

//   const fetchAllHospitals = async () => {
//     if (!agencyId) return;
//     try {
//       const res = await fetch(`${USER_ENDPOINTS.INSURANCE}/${agencyId}/hospitals`);
//       if (!res.ok) throw new Error("Failed to fetch all hospitals");
//       const data = await res.json();
//       setAllHospitals(Array.isArray(data) ? data : []);
//     } catch {
//       showAlert("Failed to load hospitals for selection", "error");
//     }
//   };

//   useEffect(() => {
//     if (agencyId) {
//       // Delayed content show for smooth entry animation
//       setTimeout(() => setShowContent(true), 300);
//       fetchHospitalPartners();
//       fetchAllHospitals();
//     }
//   }, [agencyId]);

//   // Helper functions
//   const getHospitalById = (hospitalId) => hospitalDetails[hospitalId] || null;

//   const getPartnerByHospitalId = (hospitalId) =>
//     partners.find((p) => p.hospitalId === hospitalId);

//   const formatDate = (date) => {
//     if (!date) return "N/A";
//     const d = new Date(date);
//     return isNaN(d) ? "N/A" : d.toLocaleDateString();
//   };

//   const getStatusIcon = (status) => {
//     switch ((status || "").toLowerCase()) {
//       case "active":
//         return <ActiveIcon sx={{ fontSize: 16, color: "success.main" }} />;
//       case "inactive":
//         return <InactiveIcon sx={{ fontSize: 16, color: "error.main" }} />;
//       case "pending":
//         return <PendingIcon sx={{ fontSize: 16, color: "warning.main" }} />;
//       case "expired":
//         return <ExpiredIcon sx={{ fontSize: 16, color: "text.secondary" }} />;
//       default:
//         return <ActiveIcon sx={{ fontSize: 16, color: "primary.main" }} />;
//     }
//   };

//   const getStatusColor = (status) => {
//     switch ((status || "").toLowerCase()) {
//       case "active":
//         return "success";
//       case "inactive":
//         return "error";
//       case "pending":
//         return "warning";
//       case "expired":
//         return "secondary";
//       default:
//         return "default";
//     }
//   };

//   const getLocation = (hospital) => {
//     if (!hospital?.address) return "N/A";
//     const city = hospital.address.city || "";
//     const state = hospital.address.state || "";
//     return city && state ? `${city}, ${state}` : "N/A";
//   };

//   // Filter partners by hospital name or ID
//   const filteredPartners = partners.filter(({ hospitalId }) => {
//     const hospital = getHospitalById(hospitalId);
//     const name = hospital?.name || "";
//     const query = searchQuery.toLowerCase();
//     return (
//       hospitalId.toLowerCase().includes(query) || name.toLowerCase().includes(query)
//     );
//   });

//   const resetForm = () => {
//     setFormData({
//       hospitalId: "",
//       hospitalName: "",
//       partnershipStartDate: null,
//       partnershipEndDate: null,
//       status: "Active",
//     });
//   };

//   const handleHospitalIdBlur = async () => {
//     const id = formData.hospitalId.trim();
//     if (!id) {
//       setFormData((prev) => ({ ...prev, hospitalName: "" }));
//       return;
//     }
//     try {
//       const res = await fetch(`${USER_ENDPOINTS.INSURANCE}/getHospitalById/${id}`);
//       if (!res.ok) throw new Error("Hospital not found");
//       const data = await res.json();
//       setHospitalDetails((prev) => ({ ...prev, [id]: data }));
//       setFormData((prev) => ({ ...prev, hospitalName: data.name || "" }));
//     } catch {
//       showAlert(`Hospital with ID "${id}" not found`, "error");
//       setFormData((prev) => ({ ...prev, hospitalName: "" }));
//     }
//   };

//   const handleAddNew = () => {
//     resetForm();
//     setEditMode(false);
//     setDialogOpen(true);
//   };

//   const handleEdit = (hospitalId) => {
//     const partner = getPartnerByHospitalId(hospitalId);
//     if (!partner) {
//       showAlert("Partnership not found", "error");
//       return;
//     }
//     const hospital = getHospitalById(hospitalId);
//     setFormData({
//       hospitalId: partner.hospitalId,
//       hospitalName: hospital?.name || "",
//       partnershipStartDate: partner.partnershipStartDate
//         ? new Date(partner.partnershipStartDate)
//         : null,
//       partnershipEndDate: partner.partnershipEndDate
//         ? new Date(partner.partnershipEndDate)
//         : null,
//       status: partner.status
//         ? partner.status.charAt(0).toUpperCase() + partner.status.slice(1)
//         : "Active",
//     });
//     setEditMode(true);
//     setDialogOpen(true);
//   };

//   // Fixed date formatting for backend compatibility
//   const formatDateForBackend = (date) => {
//     if (!date) return null;
    
//     // Create date in local timezone and format as datetime string
//     const localDate = new Date(date);
    
//     // Format as YYYY-MM-DDTHH:mm:ss (LocalDateTime format)
//     const year = localDate.getFullYear();
//     const month = String(localDate.getMonth() + 1).padStart(2, '0');
//     const day = String(localDate.getDate()).padStart(2, '0');
//     const hours = String(localDate.getHours()).padStart(2, '0');
//     const minutes = String(localDate.getMinutes()).padStart(2, '0');
//     const seconds = String(localDate.getSeconds()).padStart(2, '0');
    
//     return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
//   };

//   const handleSubmit = async () => {
//     if (!formData.hospitalId) {
//       showAlert("Enter Hospital ID", "error");
//       return;
//     }
//     if (!formData.partnershipStartDate) {
//       showAlert("Enter Partnership Start Date", "error");
//       return;
//     }
//     if (!agencyId) {
//       showAlert("Agency ID missing", "error");
//       return;
//     }
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const startDate = new Date(formData.partnershipStartDate);
//     startDate.setHours(0, 0, 0, 0);
//     if (startDate < today) {
//       showAlert("Partnership Start Date cannot be before today", "error");
//       return;
//     }
//     if (formData.partnershipEndDate) {
//       const endDate = new Date(formData.partnershipEndDate);
//       endDate.setHours(0, 0, 0, 0);
//       if (endDate <= startDate) {
//         showAlert("Partnership End Date must be after Start Date", "error");
//         return;
//       }
//     }
//     if (!editMode) {
//       const duplicate = partners.some(
//         (p) => p.hospitalId.toLowerCase() === formData.hospitalId.trim().toLowerCase()
//       );
//       if (duplicate) {
//         showAlert(`Hospital ID "${formData.hospitalId}" is already partnered`, "error");
//         return;
//       }
//     }

//     setLoading(true);
//     try {
//       // Fixed payload with proper date formatting
//       const payload = {
//         hospitalId: formData.hospitalId.trim(),
//         partnershipStartDate: formatDateForBackend(formData.partnershipStartDate),
//         partnershipEndDate: formatDateForBackend(formData.partnershipEndDate),
//         status: formData.status.toLowerCase(),
//         updatedAt: formatDateForBackend(new Date()),
//       };
      
//       const url = editMode
//         ? `${USER_ENDPOINTS.INSURANCE}/updateHospitalPartner/${agencyId}`
//         : `${USER_ENDPOINTS.INSURANCE}/${agencyId}/hospitals`;
//       const method = editMode ? "PUT" : "POST";

//       const response = await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });
//       if (!response.ok) {
//         const err = await response.json();
//         showAlert(err.message || "Submission failed", "error");
//         return;
//       }
//       showAlert(
//         `Partnership ${editMode ? "updated" : "added"} successfully`,
//         "success"
//       );
//       setDialogOpen(false);
//       resetForm();
//       setTableRowAnimations({});
//       fetchHospitalPartners();
//     } catch (error) {
//       showAlert(error.message || "Submission failed", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <Fade in={showContent} timeout={800}>
//         <Box sx={{ p: 3, minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
//           <Slide direction="down" in={showContent} timeout={600}>
//             <Card 
//               elevation={24} 
//               sx={{ 
//                 borderRadius: 4, 
//                 background: "rgba(255, 255, 255, 0.95)",
//                 backdropFilter: "blur(20px)",
//                 border: "1px solid rgba(255, 255, 255, 0.2)",
//                 overflow: "hidden"
//               }}
//             >
//               <Box sx={{ 
//                 background: "linear-gradient(135deg, #72c56eff 0%, #15c026ff 100%)",
//                 color: "white",
//                 p: 3
//               }}>
//                 <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                   <Grow in={showContent} timeout={1000}>
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                       <Avatar sx={{ 
//                         bgcolor: "rgba(255, 255, 255, 0.2)", 
//                         width: 56, 
//                         height: 56,
//                         border: "2px solid rgba(255, 255, 255, 0.3)"
//                       }}>
//                         <HospitalIcon sx={{ fontSize: 32 }} />
//                       </Avatar>
//                       <Box>
//                         <Typography variant="h4" component="h1" sx={{ 
//                           fontWeight: 700,
//                           textShadow: "0 2px 4px rgba(0,0,0,0.3)"
//                         }}>
//                           Hospital Partnerships
//                         </Typography>
//                         <Typography variant="subtitle1" sx={{ 
//                           opacity: 0.9,
//                           fontWeight: 300
//                         }}>
//                           Manage your healthcare network partnerships
//                         </Typography>
//                       </Box>
//                     </Box>
//                   </Grow>
                  
//                   <Zoom in={showContent} timeout={1200}>
//                     <Button
//                       variant="contained"
//                       onClick={handleAddNew}
//                       startIcon={<AddIcon />}
//                       sx={{ 
//                         borderRadius: 3,
//                         px: 3,
//                         py: 1.5,
//                         bgcolor: "rgba(255, 255, 255, 0.2)",
//                         backdropFilter: "blur(10px)",
//                         border: "1px solid rgba(255, 255, 255, 0.3)",
//                         fontWeight: 600,
//                         fontSize: "1rem",
//                         textTransform: "none",
//                         transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//                         "&:hover": {
//                           bgcolor: "rgba(255, 255, 255, 0.3)",
//                           transform: "translateY(-2px)",
//                           boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
//                         }
//                       }}
//                     >
//                       Add Partner
//                     </Button>
//                   </Zoom>
//                 </Box>
//               </Box>

//               <CardContent sx={{ p: 3 }}>
//                 <Grow in={showContent} timeout={800}>
//                   <TextField
//                     fullWidth
//                     placeholder="Search by Hospital Name or ID..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     sx={{ 
//                       mb: 3,
//                       "& .MuiOutlinedInput-root": {
//                         borderRadius: 3,
//                         transition: "all 0.3s ease",
//                         "&:hover": {
//                           boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
//                         },
//                         "&.Mui-focused": {
//                           boxShadow: "0 4px 20px rgba(25, 118, 210, 0.2)"
//                         }
//                       }
//                     }}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <SearchIcon sx={{ color: "primary.main" }} />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grow>

//                 <Collapse in={alert.show} timeout={300}>
//                   <Alert 
//                     severity={alert.severity} 
//                     sx={{ 
//                       mb: 3, 
//                       borderRadius: 2,
//                       boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
//                     }}
//                   >
//                     {alert.message}
//                   </Alert>
//                 </Collapse>

//                 <Fade in={showContent} timeout={1000}>
//                   <Card 
//                     elevation={8} 
//                     sx={{ 
//                       borderRadius: 3,
//                       overflow: "hidden",
//                       border: "1px solid rgba(0,0,0,0.08)"
//                     }}
//                   >
//                     <CardContent sx={{ p: 0 }}>
//                       {loading && !dialogOpen ? (
//                         <Box sx={{ p: 6 }}>
//                           {[1, 2, 3, 4, 5].map((item) => (
//                             <Fade in key={item} timeout={200 * item}>
//                               <Box sx={{ mb: 2 }}>
//                                 <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
//                               </Box>
//                             </Fade>
//                           ))}
//                         </Box>
//                       ) : filteredPartners.length === 0 ? (
//                         <Zoom in timeout={600}>
//                           <Box sx={{ 
//                             textAlign: "center", 
//                             py: 8,
//                             background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
//                             borderRadius: 3
//                           }}>
//                             <Avatar sx={{ 
//                               width: 80, 
//                               height: 80, 
//                               mx: "auto", 
//                               mb: 2,
//                               bgcolor: "primary.main",
//                               opacity: 0.8
//                             }}>
//                               <MedicalIcon sx={{ fontSize: 40 }} />
//                             </Avatar>
//                             <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
//                               No partnerships found
//                             </Typography>
//                             <Typography variant="body2" color="text.secondary">
//                               Start building your healthcare network by adding hospital partners
//                             </Typography>
//                           </Box>
//                         </Zoom>
//                       ) : (
//                         <TableContainer 
//                           component={Paper} 
//                           sx={{ 
//                             boxShadow: "none",
//                             borderRadius: 3
//                           }}
//                         >
//                           <Table>
//                             <TableHead>
//                               <TableRow sx={{ 
//                                 background: "linear-gradient(135deg, #b0ec7cff 0%, #52a24bff 100%)"
//                               }}>
//                                 {[
//                                   "Hospital",
//                                   "Type", 
//                                   "Location",
//                                   "Partnership Start",
//                                   "Partnership End",
//                                   "Status",
//                                   "Actions"
//                                 ].map((header, index) => (
//                                   <Slide key={header} direction="down" in timeout={200 * (index + 1)}>
//                                     <TableCell sx={{ 
//                                       fontWeight: 700,
//                                       color: "white",
//                                       textShadow: "0 1px 2px rgba(0,0,0,0.3)",
//                                       borderBottom: "none"
//                                     }}>
//                                       {header}
//                                     </TableCell>
//                                   </Slide>
//                                 ))}
//                               </TableRow>
//                             </TableHead>
//                             <TableBody>
//                               {filteredPartners.map((partner, idx) => {
//                                 const hospital = getHospitalById(partner.hospitalId);
//                                 return (
//                                   <Grow
//                                     key={idx}
//                                     in={tableRowAnimations[idx] || false}
//                                     timeout={600}
//                                     style={{ transformOrigin: "center left" }}
//                                   >
//                                     <TableRow 
//                                       hover
//                                       sx={{
//                                         cursor: "pointer",
//                                         transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//                                         "&:hover": {
//                                           backgroundColor: "rgba(25, 118, 210, 0.04)",
//                                           transform: "scale(1.01)",
//                                           boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
//                                         },
//                                         borderLeft: `4px solid ${
//                                           partner.status?.toLowerCase() === "active" ? "#4caf50" :
//                                           partner.status?.toLowerCase() === "inactive" ? "#f44336" :
//                                           partner.status?.toLowerCase() === "pending" ? "#ff9800" :
//                                           "#9e9e9e"
//                                         }`
//                                       }}
//                                     >
//                                       <TableCell>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                                           <Avatar sx={{ 
//                                             bgcolor: "primary.main",
//                                             width: 40,
//                                             height: 40
//                                           }}>
//                                             <MedicalIcon />
//                                           </Avatar>
//                                           <Box>
//                                             <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                                               {hospital?.name || partner.hospitalId}
//                                             </Typography>
//                                             <Typography variant="caption" color="text.secondary">
//                                               ID: {partner.hospitalId}
//                                             </Typography>
//                                           </Box>
//                                         </Box>
//                                       </TableCell>
//                                       <TableCell>
//                                         <Chip 
//                                           label={hospital?.type || "N/A"}
//                                           variant="outlined"
//                                           size="small"
//                                           sx={{ 
//                                             borderRadius: 2,
//                                             fontWeight: 500
//                                           }}
//                                         />
//                                       </TableCell>
//                                       <TableCell>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                           <LocationIcon sx={{ fontSize: 16, color: "text.secondary" }} />
//                                           <Typography variant="body2">
//                                             {getLocation(hospital)}
//                                           </Typography>
//                                         </Box>
//                                       </TableCell>
//                                       <TableCell>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                           <CalendarIcon sx={{ fontSize: 16, color: "primary.main" }} />
//                                           <Typography variant="body2" sx={{ fontWeight: 500 }}>
//                                             {formatDate(partner.partnershipStartDate)}
//                                           </Typography>
//                                         </Box>
//                                       </TableCell>
//                                       <TableCell>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                           <CalendarIcon sx={{ fontSize: 16, color: "text.secondary" }} />
//                                           <Typography variant="body2">
//                                             {formatDate(partner.partnershipEndDate)}
//                                           </Typography>
//                                         </Box>
//                                       </TableCell>
//                                       <TableCell>
//                                         <Chip
//                                           icon={getStatusIcon(partner.status)}
//                                           label={
//                                             (partner.status || "Active").charAt(0).toUpperCase() +
//                                             (partner.status || "Active").slice(1)
//                                           }
//                                           color={getStatusColor(partner.status)}
//                                           size="small"
//                                           sx={{ 
//                                             borderRadius: 2,
//                                             fontWeight: 600,
//                                             minWidth: 80
//                                           }}
//                                         />
//                                       </TableCell>
//                                       <TableCell>
//                                         <Tooltip title="Edit Partnership" placement="top">
//                                           <IconButton
//                                             onClick={() => handleEdit(partner.hospitalId)}
//                                             size="small"
//                                             sx={{ 
//                                               color: "primary.main",
//                                               transition: "all 0.3s ease",
//                                               "&:hover": {
//                                                 bgcolor: "primary.main",
//                                                 color: "white",
//                                                 transform: "scale(1.1)"
//                                               }
//                                             }}
//                                           >
//                                             <EditIcon />
//                                           </IconButton>
//                                         </Tooltip>
//                                       </TableCell>
//                                     </TableRow>
//                                   </Grow>
//                                 );
//                               })}
//                             </TableBody>
//                           </Table>
//                         </TableContainer>
//                       )}
//                     </CardContent>
//                   </Card>
//                 </Fade>
//               </CardContent>
//             </Card>
//           </Slide>

//           <Dialog
//             open={dialogOpen}
//             onClose={() => setDialogOpen(false)}
//             maxWidth="md"
//             fullWidth
//             TransitionComponent={Zoom}
//             transitionDuration={400}
//             PaperProps={{ 
//               sx: { 
//                 borderRadius: 4,
//                 background: "rgba(255, 255, 255, 0.95)",
//                 backdropFilter: "blur(20px)",
//                 border: "1px solid rgba(255, 255, 255, 0.2)",
//                 boxShadow: "0 24px 48px rgba(0,0,0,0.2)"
//               }
//             }}
//           >
//             <DialogTitle sx={{ 
//               pb: 1,
//               background: "linear-gradient(135deg, #8ae280ff 0%, #15c01bff 100%)",
//               color: "white",
//               textAlign: "center"
//             }}>
//               <Typography variant="h5" sx={{ 
//                 fontWeight: 700,
//                 textShadow: "0 2px 4px rgba(0,0,0,0.3)"
//               }}>
//                 {editMode ? "Edit Hospital Partnership" : "Add Hospital Partner"}
//               </Typography>
//             </DialogTitle>
            
//             <Divider />
            
//             <DialogContent sx={{ p: 4 }}>
//               <Grid container spacing={3} sx={{ mt: 1 }}>
//                 {!editMode && (
//                   <>
//                     <Grid item xs={12}>
//                       <Slide direction="right" in timeout={400}>
//                         <TextField
//                           label="Hospital ID"
//                           value={formData.hospitalId}
//                           onChange={(e) =>
//                             setFormData((prev) => ({
//                               ...prev,
//                               hospitalId: e.target.value.toUpperCase(),
//                               hospitalName: "",
//                             }))
//                           }
//                           onBlur={handleHospitalIdBlur}
//                           fullWidth
//                           required
//                           sx={{
//                             "& .MuiOutlinedInput-root": {
//                               borderRadius: 3,
//                               transition: "all 0.3s ease",
//                               "&:hover": {
//                                 boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
//                               }
//                             }
//                           }}
//                         />
//                       </Slide>
//                     </Grid>
//                     <Grid item xs={12}>
//                       <Slide direction="left" in timeout={500}>
//                         <TextField
//                           label="Hospital Name"
//                           value={formData.hospitalName}
//                           InputProps={{ readOnly: true }}
//                           fullWidth
//                           disabled={!formData.hospitalName}
//                           helperText={
//                             !formData.hospitalName
//                               ? "Enter valid Hospital ID and leave the field to fetch name"
//                               : ""
//                           }
//                           sx={{
//                             "& .MuiOutlinedInput-root": {
//                               borderRadius: 3
//                             }
//                           }}
//                         />
//                       </Slide>
//                     </Grid>
//                   </>
//                 )}

//                 {editMode && (
//                   <Grid item xs={12}>
//                     <Slide direction="up" in timeout={400}>
//                       <FormControl fullWidth>
//                         <InputLabel>Hospital</InputLabel>
//                         <Select 
//                           disabled 
//                           value={formData.hospitalId} 
//                           label="Hospital"
//                           sx={{ borderRadius: 3 }}
//                         >
//                           <MenuItem value={formData.hospitalId}>
//                             {formData.hospitalName || formData.hospitalId}
//                           </MenuItem>
//                         </Select>
//                       </FormControl>
//                     </Slide>
//                   </Grid>
//                 )}

//                 <Grid item xs={6}>
//                   <Slide direction="right" in timeout={600}>
//                     <DatePicker
//                       label="Partnership Start Date"
//                       value={formData.partnershipStartDate}
//                       onChange={(newVal) => setFormData((prev) => ({ ...prev, partnershipStartDate: newVal }))}
//                       renderInput={(params) => (
//                         <TextField 
//                           {...params} 
//                           fullWidth 
//                           required 
//                           sx={{
//                             "& .MuiOutlinedInput-root": {
//                               borderRadius: 3
//                             }
//                           }}
//                         />
//                       )}
//                       minDate={new Date()}
//                       inputFormat="dd/MM/yyyy"
//                     />
//                   </Slide>
//                 </Grid>
                
//                 <Grid item xs={6}>
//                   <Slide direction="left" in timeout={700}>
//                     <DatePicker
//                       label="Partnership End Date"
//                       value={formData.partnershipEndDate}
//                       onChange={(newVal) => setFormData((prev) => ({ ...prev, partnershipEndDate: newVal }))}
//                       renderInput={(params) => (
//                         <TextField 
//                           {...params} 
//                           fullWidth 
//                           sx={{
//                             "& .MuiOutlinedInput-root": {
//                               borderRadius: 3
//                             }
//                           }}
//                         />
//                       )}
//                       minDate={formData.partnershipStartDate || new Date()}
//                       inputFormat="dd/MM/yyyy"
//                     />
//                   </Slide>
//                 </Grid>
                
//                 <Grid item xs={12}>
//                   <Slide direction="up" in timeout={800}>
//                     {editMode ? (
//                       <FormControl fullWidth>
//                         <InputLabel>Status</InputLabel>
//                         <Select
//                           value={formData.status}
//                           onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value }))}
//                           label="Status"
//                           sx={{ 
//                             borderRadius: 3,
//                             "& .MuiSelect-select": {
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 1
//                             }
//                           }}
//                         >
//                           <MenuItem value="Active">
//                             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                               <ActiveIcon sx={{ fontSize: 16, color: "success.main" }} />
//                               Active
//                             </Box>
//                           </MenuItem>
//                           <MenuItem value="Inactive">
//                             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                               <InactiveIcon sx={{ fontSize: 16, color: "error.main" }} />
//                               Inactive
//                             </Box>
//                           </MenuItem>
//                           <MenuItem value="Pending">
//                             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                               <PendingIcon sx={{ fontSize: 16, color: "warning.main" }} />
//                               Pending
//                             </Box>
//                           </MenuItem>
//                           <MenuItem value="Expired">
//                             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                               <ExpiredIcon sx={{ fontSize: 16, color: "text.secondary" }} />
//                               Expired
//                             </Box>
//                           </MenuItem>
//                         </Select>
//                       </FormControl>
//                     ) : (
//                       <TextField 
//                         label="Status" 
//                         fullWidth 
//                         value="Active" 
//                         disabled 
//                         sx={{
//                           "& .MuiOutlinedInput-root": {
//                             borderRadius: 3
//                           }
//                         }}
//                       />
//                     )}
//                   </Slide>
//                 </Grid>
//               </Grid>
//             </DialogContent>
            
//             <Divider />
            
//             <DialogActions sx={{ p: 3, gap: 2 }}>
//               <Slide direction="right" in timeout={400}>
//                 <Button 
//                   onClick={() => setDialogOpen(false)} 
//                   sx={{ 
//                     borderRadius: 3,
//                     px: 3,
//                     py: 1,
//                     fontWeight: 600,
//                     textTransform: "none",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       transform: "translateY(-1px)"
//                     }
//                   }}
//                 >
//                   Cancel
//                 </Button>
//               </Slide>
              
//               <Slide direction="left" in timeout={500}>
//                 <Button
//                   onClick={handleSubmit}
//                   variant="contained"
//                   disabled={loading}
//                   sx={{ 
//                     borderRadius: 3, 
//                     minWidth: 120,
//                     px: 4,
//                     py: 1.5,
//                     fontWeight: 600,
//                     textTransform: "none",
//                     background: "linear-gradient(135deg, #25d219ff 0%, #2fc015ff 100%)",
//                     transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//                     "&:hover": {
//                       background: "linear-gradient(135deg, #82cc60ff 0%, #27b711ff 100%)",
//                       transform: "translateY(-2px)",
//                       boxShadow: "0 8px 25px rgba(62, 210, 25, 0.4)"
//                     },
//                     "&:disabled": {
//                       background: "linear-gradient(135deg, #bdbdbd 0%, #9e9e9e 100%)"
//                     }
//                   }}
//                 >
//                   {loading ? (
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                       <CircularProgress size={20} sx={{ color: "white" }} />
//                       <Typography variant="button">Processing...</Typography>
//                     </Box>
//                   ) : (
//                     editMode ? "Update Partnership" : "Add Partnership"
//                   )}
//                 </Button>
//               </Slide>
//             </DialogActions>
//           </Dialog>
//         </Box>
//       </Fade>
//     </LocalizationProvider>
//   );
// };



import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Fade,
  Slide,
  Zoom,
  Grow,
  Collapse,
  Avatar,
  CardActionArea,
  Skeleton,
  InputAdornment,
  Divider,
} from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Business as HospitalIcon,
  Search as SearchIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  CheckCircle as ActiveIcon,
  Cancel as InactiveIcon,
  Schedule as PendingIcon,
  AccessTime as ExpiredIcon,
  LocalHospital as MedicalIcon,
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

export const HospitalPartnershipManager = () => {
  // State
  const [partners, setPartners] = useState([]);
  const [hospitalDetails, setHospitalDetails] = useState({});
  const [allHospitals, setAllHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: "", severity: "success" });
  const [searchQuery, setSearchQuery] = useState("");
  const [showContent, setShowContent] = useState(false);
  const [tableRowAnimations, setTableRowAnimations] = useState({});
  
  // Added for controlling date ranges
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const fiveYearsLater = new Date(today);
  fiveYearsLater.setFullYear(today.getFullYear() + 5);

  // Form State
  const [formData, setFormData] = useState({
    hospitalId: "",
    hospitalName: "",
    partnershipStartDate: null,
    partnershipEndDate: null,
    status: "Active",
  });

  const getUserData = () => {
    try {
      const userData = sessionStorage.getItem("user");
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  };
  const user = getUserData();
  const agencyId = user?.companyId;

  const showAlert = (message, severity = "success") => {
    setAlert({ show: true, message, severity });
    setTimeout(() => setAlert({ show: false, message: "", severity: "success" }), 5000);
  };

  const fetchHospitalPartners = async () => {
    if (!agencyId) {
      showAlert("No agency ID found in session", "error");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${USER_ENDPOINTS.INSURANCE}/getAllPartnerHospitalsByAgencyId/${agencyId}`
      );
      if (!res.ok) throw new Error("Failed to fetch hospital partners");
      const data = await res.json();
      setPartners(data);
      data.forEach((_, index) => {
        setTimeout(() => {
          setTableRowAnimations(prev => ({ ...prev, [index]: true }));
        }, index * 100);
      });
      data.forEach(({ hospitalId }) => {
        if (hospitalId) fetchHospitalDetail(hospitalId);
      });
    } catch {
      showAlert("Failed to load hospital partners", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchHospitalDetail = async (hospitalId) => {
    if (hospitalDetails[hospitalId]) return;
    try {
      const res = await fetch(`${USER_ENDPOINTS.INSURANCE}/getHospitalById/${hospitalId}`);
      if (!res.ok) throw new Error("Failed to fetch hospital details");
      const data = await res.json();
      setHospitalDetails((prev) => ({ ...prev, [hospitalId]: data }));
    } catch {
      // Silent fail to avoid noise
    }
  };

  const fetchAllHospitals = async () => {
    if (!agencyId) return;
    try {
      const res = await fetch(`${USER_ENDPOINTS.INSURANCE}/${agencyId}/hospitals`);
      if (!res.ok) throw new Error("Failed to fetch all hospitals");
      const data = await res.json();
      setAllHospitals(Array.isArray(data) ? data : []);
    } catch {
      showAlert("Failed to load hospitals for selection", "error");
    }
  };

  useEffect(() => {
    if (agencyId) {
      setTimeout(() => setShowContent(true), 300);
      fetchHospitalPartners();
      fetchAllHospitals();
    }
  }, [agencyId]);

  // Helper functions
  const getHospitalById = (hospitalId) => hospitalDetails[hospitalId] || null;

  const getPartnerByHospitalId = (hospitalId) =>
    partners.find((p) => p.hospitalId === hospitalId);

  const formatDate = (date) => {
    if (!date) return "N/A";
    const d = new Date(date);
    return isNaN(d) ? "N/A" : d.toLocaleDateString();
  };

  const getStatusIcon = (status) => {
    switch ((status || "").toLowerCase()) {
      case "active":
        return <ActiveIcon sx={{ fontSize: 16, color: "success.main" }} />;
      case "inactive":
        return <InactiveIcon sx={{ fontSize: 16, color: "error.main" }} />;
      case "pending":
        return <PendingIcon sx={{ fontSize: 16, color: "warning.main" }} />;
      case "expired":
        return <ExpiredIcon sx={{ fontSize: 16, color: "text.secondary" }} />;
      default:
        return <ActiveIcon sx={{ fontSize: 16, color: "primary.main" }} />;
    }
  };

  const getStatusColor = (status) => {
    switch ((status || "").toLowerCase()) {
      case "active":
        return "success";
      case "inactive":
        return "error";
      case "pending":
        return "warning";
      case "expired":
        return "secondary";
      default:
        return "default";
    }
  };

  const getLocation = (hospital) => {
    if (!hospital?.address) return "N/A";
    const city = hospital.address.city || "";
    const state = hospital.address.state || "";
    return city && state ? `${city}, ${state}` : "N/A";
  };

  // Filter partners by hospital name or ID
  const filteredPartners = partners.filter(({ hospitalId }) => {
    const hospital = getHospitalById(hospitalId);
    const name = hospital?.name || "";
    const query = searchQuery.toLowerCase();
    return (
      hospitalId.toLowerCase().includes(query) || name.toLowerCase().includes(query)
    );
  });

  const resetForm = () => {
    setFormData({
      hospitalId: "",
      hospitalName: "",
      partnershipStartDate: null,
      partnershipEndDate: null,
      status: "Active",
    });
  };

  const handleHospitalIdBlur = async () => {
    const id = formData.hospitalId.trim();
    if (!id) {
      setFormData((prev) => ({ ...prev, hospitalName: "" }));
      return;
    }
    try {
      const res = await fetch(`${USER_ENDPOINTS.INSURANCE}/getHospitalById/${id}`);
      if (!res.ok) throw new Error("Hospital not found");
      const data = await res.json();
      setHospitalDetails((prev) => ({ ...prev, [id]: data }));
      setFormData((prev) => ({ ...prev, hospitalName: data.name || "" }));
    } catch {
      showAlert(`Hospital with ID "${id}" not found`, "error");
      setFormData((prev) => ({ ...prev, hospitalName: "" }));
    }
  };

  const handleAddNew = () => {
    resetForm();
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleEdit = (hospitalId) => {
    const partner = getPartnerByHospitalId(hospitalId);
    if (!partner) {
      showAlert("Partnership not found", "error");
      return;
    }
    const hospital = getHospitalById(hospitalId);
    setFormData({
      hospitalId: partner.hospitalId,
      hospitalName: hospital?.name || "",
      partnershipStartDate: partner.partnershipStartDate
        ? new Date(partner.partnershipStartDate)
        : null,
      partnershipEndDate: partner.partnershipEndDate
        ? new Date(partner.partnershipEndDate)
        : null,
      status: partner.status
        ? partner.status.charAt(0).toUpperCase() + partner.status.slice(1)
        : "Active",
    });
    setEditMode(true);
    setDialogOpen(true);
  };

  // Fixed date formatting for backend compatibility
  const formatDateForBackend = (date) => {
    if (!date) return null;
    const localDate = new Date(date);
    const year = localDate.getFullYear();
    const month = String(localDate.getMonth() + 1).padStart(2, '0');
    const day = String(localDate.getDate()).padStart(2, '0');
    const hours = String(localDate.getHours()).padStart(2, '0');
    const minutes = String(localDate.getMinutes()).padStart(2, '0');
    const seconds = String(localDate.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  };

  const handleSubmit = async () => {
    if (!formData.hospitalId) {
      showAlert("Enter Hospital ID", "error");
      return;
    }
    if (!formData.partnershipStartDate) {
      showAlert("Enter Partnership Start Date", "error");
      return;
    }
    if (!agencyId) {
      showAlert("Agency ID missing", "error");
      return;
    }
    // Validation: partnershipStartDate must be between today and today + 5 years
    const startDate = new Date(formData.partnershipStartDate);
    startDate.setHours(0, 0, 0, 0);
    if (startDate < today || startDate > fiveYearsLater) {
      showAlert("Partnership Start Date must be from today and within 5 years", "error");
      return;
    }
    if (formData.partnershipEndDate) {
      const endDate = new Date(formData.partnershipEndDate);
      endDate.setHours(0, 0, 0, 0);
      // End date must be >= start date and at most start date + 5 years
      const maxEndDate = new Date(startDate);
      maxEndDate.setFullYear(startDate.getFullYear() + 5);
      if (endDate < startDate) {
        showAlert("Partnership End Date must be after Start Date", "error");
        return;
      }
      if (endDate > maxEndDate) {
        showAlert("Partnership End Date must be within 5 years from the Start Date", "error");
        return;
      }
    }
    if (!editMode) {
      const duplicate = partners.some(
        (p) => p.hospitalId.toLowerCase() === formData.hospitalId.trim().toLowerCase()
      );
      if (duplicate) {
        showAlert(`Hospital ID "${formData.hospitalId}" is already partnered`, "error");
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        hospitalId: formData.hospitalId.trim(),
        partnershipStartDate: formatDateForBackend(formData.partnershipStartDate),
        partnershipEndDate: formatDateForBackend(formData.partnershipEndDate),
        status: formData.status.toLowerCase(),
        updatedAt: formatDateForBackend(new Date()),
      };
      const url = editMode
        ? `${USER_ENDPOINTS.INSURANCE}/updateHospitalPartner/${agencyId}`
        : `${USER_ENDPOINTS.INSURANCE}/${agencyId}/hospitals`;
      const method = editMode ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const err = await response.json();
        showAlert(err.message || "Submission failed", "error");
        return;
      }
      showAlert(
        `Partnership ${editMode ? "updated" : "added"} successfully`,
        "success"
      );
      setDialogOpen(false);
      resetForm();
      setTableRowAnimations({});
      fetchHospitalPartners();
    } catch (error) {
      showAlert(error.message || "Submission failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Fade in={showContent} timeout={800}>
        <Box sx={{ p: 3, minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
          <Slide direction="down" in={showContent} timeout={600}>
            <Card 
              elevation={24} 
              sx={{ 
                borderRadius: 4, 
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                overflow: "hidden"
              }}
            >
              <Box sx={{ 
                background: "linear-gradient(135deg, #72c56eff 0%, #15c026ff 100%)",
                color: "white",
                p: 3
              }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Grow in={showContent} timeout={1000}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ 
                        bgcolor: "rgba(255, 255, 255, 0.2)", 
                        width: 56, 
                        height: 56,
                        border: "2px solid rgba(255, 255, 255, 0.3)"
                      }}>
                        <HospitalIcon sx={{ fontSize: 32 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="h4" component="h1" sx={{ 
                          fontWeight: 700,
                          textShadow: "0 2px 4px rgba(0,0,0,0.3)"
                        }}>
                          Hospital Partnerships
                        </Typography>
                        <Typography variant="subtitle1" sx={{ 
                          opacity: 0.9,
                          fontWeight: 300
                        }}>
                          Manage your healthcare network partnerships
                        </Typography>
                      </Box>
                    </Box>
                  </Grow>
                  <Zoom in={showContent} timeout={1200}>
                    <Button
                      variant="contained"
                      onClick={handleAddNew}
                      startIcon={<AddIcon />}
                      sx={{ 
                        borderRadius: 3,
                        px: 3,
                        py: 1.5,
                        bgcolor: "rgba(255, 255, 255, 0.2)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        fontWeight: 600,
                        fontSize: "1rem",
                        textTransform: "none",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                          bgcolor: "rgba(255, 255, 255, 0.3)",
                          transform: "translateY(-2px)",
                          boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
                        }
                      }}
                    >
                      Add Partner
                    </Button>
                  </Zoom>
                </Box>
              </Box>
              {/* ... other rendered content */}
              <CardContent sx={{ p: 3 }}>
                <Grow in={showContent} timeout={800}>
                  <TextField
                    fullWidth
                    placeholder="Search by Hospital Name or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{ 
                      mb: 3,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 3,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                        },
                        "&.Mui-focused": {
                          boxShadow: "0 4px 20px rgba(25, 118, 210, 0.2)"
                        }
                      }
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: "primary.main" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grow>
                <Collapse in={alert.show} timeout={300}>
                  <Alert 
                    severity={alert.severity} 
                    sx={{ 
                      mb: 3, 
                      borderRadius: 2,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                    }}
                  >
                    {alert.message}
                  </Alert>
                </Collapse>
                <Fade in={showContent} timeout={1000}>
                  <Card 
                    elevation={8} 
                    sx={{ 
                      borderRadius: 3,
                      overflow: "hidden",
                      border: "1px solid rgba(0,0,0,0.08)"
                    }}
                  >
                    <CardContent sx={{ p: 0 }}>
                      {loading && !dialogOpen ? (
                        <Box sx={{ p: 6 }}>
                          {[1, 2, 3, 4, 5].map((item) => (
                            <Fade in key={item} timeout={200 * item}>
                              <Box sx={{ mb: 2 }}>
                                <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
                              </Box>
                            </Fade>
                          ))}
                        </Box>
                      ) : filteredPartners.length === 0 ? (
                        <Zoom in timeout={600}>
                          <Box sx={{ 
                            textAlign: "center", 
                            py: 8,
                            background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                            borderRadius: 3
                          }}>
                            <Avatar sx={{ 
                              width: 80, 
                              height: 80, 
                              mx: "auto", 
                              mb: 2,
                              bgcolor: "primary.main",
                              opacity: 0.8
                            }}>
                              <MedicalIcon sx={{ fontSize: 40 }} />
                            </Avatar>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                              No partnerships found
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Start building your healthcare network by adding hospital partners
                            </Typography>
                          </Box>
                        </Zoom>
                      ) : (
                        <TableContainer 
                          component={Paper} 
                          sx={{ 
                            boxShadow: "none",
                            borderRadius: 3
                          }}
                        >
                          <Table>
                            <TableHead>
                              <TableRow sx={{ 
                                background: "linear-gradient(135deg, #b0ec7cff 0%, #52a24bff 100%)"
                              }}>
                                {[
                                  "Hospital",
                                  "Type", 
                                  "Location",
                                  "Partnership Start",
                                  "Partnership End",
                                  "Status",
                                  "Actions"
                                ].map((header, index) => (
                                  <Slide key={header} direction="down" in timeout={200 * (index + 1)}>
                                    <TableCell sx={{ 
                                      fontWeight: 700,
                                      color: "white",
                                      textShadow: "0 1px 2px rgba(0,0,0,0.3)",
                                      borderBottom: "none"
                                    }}>
                                      {header}
                                    </TableCell>
                                  </Slide>
                                ))}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {filteredPartners.map((partner, idx) => {
                                const hospital = getHospitalById(partner.hospitalId);
                                return (
                                  <Grow
                                    key={idx}
                                    in={tableRowAnimations[idx] || false}
                                    timeout={600}
                                    style={{ transformOrigin: "center left" }}
                                  >
                                    <TableRow 
                                      hover
                                      sx={{
                                        cursor: "pointer",
                                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                          backgroundColor: "rgba(25, 118, 210, 0.04)",
                                          transform: "scale(1.01)",
                                          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
                                        },
                                        borderLeft: `4px solid ${
                                          partner.status?.toLowerCase() === "active" ? "#4caf50" :
                                          partner.status?.toLowerCase() === "inactive" ? "#f44336" :
                                          partner.status?.toLowerCase() === "pending" ? "#ff9800" :
                                          "#9e9e9e"
                                        }`
                                      }}
                                    >
                                      <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                          <Avatar sx={{ 
                                            bgcolor: "primary.main",
                                            width: 40,
                                            height: 40
                                          }}>
                                            <MedicalIcon />
                                          </Avatar>
                                          <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                              {hospital?.name || partner.hospitalId}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                              ID: {partner.hospitalId}
                                            </Typography>
                                          </Box>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Chip 
                                          label={hospital?.type || "N/A"}
                                          variant="outlined"
                                          size="small"
                                          sx={{ 
                                            borderRadius: 2,
                                            fontWeight: 500
                                          }}
                                        />
                                      </TableCell>
                                      <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                          <LocationIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                                          <Typography variant="body2">
                                            {getLocation(hospital)}
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                          <CalendarIcon sx={{ fontSize: 16, color: "primary.main" }} />
                                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {formatDate(partner.partnershipStartDate)}
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                          <CalendarIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                                          <Typography variant="body2">
                                            {formatDate(partner.partnershipEndDate)}
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                      <TableCell>
                                        <Chip
                                          icon={getStatusIcon(partner.status)}
                                          label={
                                            (partner.status || "Active").charAt(0).toUpperCase() +
                                            (partner.status || "Active").slice(1)
                                          }
                                          color={getStatusColor(partner.status)}
                                          size="small"
                                          sx={{ 
                                            borderRadius: 2,
                                            fontWeight: 600,
                                            minWidth: 80
                                          }}
                                        />
                                      </TableCell>
                                      <TableCell>
                                        <Tooltip title="Edit Partnership" placement="top">
                                          <IconButton
                                            onClick={() => handleEdit(partner.hospitalId)}
                                            size="small"
                                            sx={{ 
                                              color: "primary.main",
                                              transition: "all 0.3s ease",
                                              "&:hover": {
                                                bgcolor: "primary.main",
                                                color: "white",
                                                transform: "scale(1.1)"
                                              }
                                            }}
                                          >
                                            <EditIcon />
                                          </IconButton>
                                        </Tooltip>
                                      </TableCell>
                                    </TableRow>
                                  </Grow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      )}
                    </CardContent>
                  </Card>
                </Fade>
              </CardContent>
            </Card>
          </Slide>
          {/* Dialog for Add/Edit */}
          <Dialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            maxWidth="md"
            fullWidth
            TransitionComponent={Zoom}
            transitionDuration={400}
            PaperProps={{ 
              sx: { 
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 24px 48px rgba(0,0,0,0.2)"
              }
            }}
          >
            <DialogTitle sx={{ 
              pb: 1,
              background: "linear-gradient(135deg, #8ae280ff 0%, #15c01bff 100%)",
              color: "white",
              textAlign: "center"
            }}>
              <Typography variant="h5" sx={{ 
                fontWeight: 700,
                textShadow: "0 2px 4px rgba(0,0,0,0.3)"
              }}>
                {editMode ? "Edit Hospital Partnership" : "Add Hospital Partner"}
              </Typography>
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ p: 4 }}>
              <Grid container spacing={3} sx={{ mt: 1 }}>
                {!editMode && (
                  <>
                    <Grid item xs={12}>
                      <Slide direction="right" in timeout={400}>
                        <TextField
                          label="Hospital ID"
                          value={formData.hospitalId}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              hospitalId: e.target.value.toUpperCase(),
                              hospitalName: "",
                            }))
                          }
                          onBlur={handleHospitalIdBlur}
                          fullWidth
                          required
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                              }
                            }
                          }}
                        />
                      </Slide>
                    </Grid>
                    <Grid item xs={12}>
                      <Slide direction="left" in timeout={500}>
                        <TextField
                          label="Hospital Name"
                          value={formData.hospitalName}
                          InputProps={{ readOnly: true }}
                          fullWidth
                          disabled={!formData.hospitalName}
                          helperText={
                            !formData.hospitalName
                              ? "Enter valid Hospital ID and leave the field to fetch name"
                              : ""
                          }
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3
                            }
                          }}
                        />
                      </Slide>
                    </Grid>
                  </>
                )}
                {editMode && (
                  <Grid item xs={12}>
                    <Slide direction="up" in timeout={400}>
                      <FormControl fullWidth>
                        <InputLabel>Hospital</InputLabel>
                        <Select 
                          disabled 
                          value={formData.hospitalId} 
                          label="Hospital"
                          sx={{ borderRadius: 3 }}
                        >
                          <MenuItem value={formData.hospitalId}>
                            {formData.hospitalName || formData.hospitalId}
                          </MenuItem>
                        </Select>
                      </FormControl>
                    </Slide>
                  </Grid>
                )}
                <Grid item xs={6}>
                  <Slide direction="right" in timeout={600}>
                    <DatePicker
                      label="Partnership Start Date"
                      value={formData.partnershipStartDate}
                      onChange={(newVal) => {
                        setFormData((prev) => ({
                          ...prev,
                          partnershipStartDate: newVal,
                          // Clear end date if it's now before newly chosen start date or not valid
                          partnershipEndDate: (prev.partnershipEndDate && newVal && 
                            new Date(prev.partnershipEndDate) < new Date(newVal)
                          ) ? null : prev.partnershipEndDate,
                        }));
                      }}
                      renderInput={(params) => (
                        <TextField 
                          {...params} 
                          fullWidth 
                          required 
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3
                            }
                          }}
                        />
                      )}
                      minDate={today}
                      maxDate={fiveYearsLater}
                      inputFormat="dd/MM/yyyy"
                    />
                  </Slide>
                </Grid>
                <Grid item xs={6}>
                  <Slide direction="left" in timeout={700}>
                    <DatePicker
                      label="Partnership End Date"
                      value={formData.partnershipEndDate}
                      onChange={(newVal) => setFormData((prev) => ({ ...prev, partnershipEndDate: newVal }))}
                      renderInput={(params) => (
                        <TextField 
                          {...params} 
                          fullWidth 
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3
                            }
                          }}
                        />
                      )}
                      minDate={formData.partnershipStartDate || today}
                      // Max date set to 5 years from start date or today+5y
                      maxDate={
                        formData.partnershipStartDate
                          ? (() => {
                              const start = new Date(formData.partnershipStartDate);
                              const max = new Date(start);
                              max.setFullYear(start.getFullYear() + 5);
                              return max;
                            })()
                          : fiveYearsLater
                      }
                      inputFormat="dd/MM/yyyy"
                    />
                  </Slide>
                </Grid>
                <Grid item xs={12}>
                  <Slide direction="up" in timeout={800}>
                    {editMode ? (
                      <FormControl fullWidth>
                        <InputLabel>Status</InputLabel>
                        <Select
                          value={formData.status}
                          onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value }))}
                          label="Status"
                          sx={{ 
                            borderRadius: 3,
                            "& .MuiSelect-select": {
                              display: "flex",
                              alignItems: "center",
                              gap: 1
                            }
                          }}
                        >
                          <MenuItem value="Active">
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <ActiveIcon sx={{ fontSize: 16, color: "success.main" }} />
                              Active
                            </Box>
                          </MenuItem>
                          <MenuItem value="Inactive">
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <InactiveIcon sx={{ fontSize: 16, color: "error.main" }} />
                              Inactive
                            </Box>
                          </MenuItem>
                          <MenuItem value="Pending">
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <PendingIcon sx={{ fontSize: 16, color: "warning.main" }} />
                              Pending
                            </Box>
                          </MenuItem>
                          <MenuItem value="Expired">
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <ExpiredIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                              Expired
                            </Box>
                          </MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                      <TextField 
                        label="Status" 
                        fullWidth 
                        value="Active" 
                        disabled 
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 3
                          }
                        }}
                      />
                    )}
                  </Slide>
                </Grid>
              </Grid>
            </DialogContent>
            <Divider />
            <DialogActions sx={{ p: 3, gap: 2 }}>
              <Slide direction="right" in timeout={400}>
                <Button 
                  onClick={() => setDialogOpen(false)} 
                  sx={{ 
                    borderRadius: 3,
                    px: 3,
                    py: 1,
                    fontWeight: 600,
                    textTransform: "none",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-1px)"
                    }
                  }}
                >
                  Cancel
                </Button>
              </Slide>
              <Slide direction="left" in timeout={500}>
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  disabled={loading}
                  sx={{ 
                    borderRadius: 3, 
                    minWidth: 120,
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                    textTransform: "none",
                    background: "linear-gradient(135deg, #25d219ff 0%, #2fc015ff 100%)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #82cc60ff 0%, #27b711ff 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 25px rgba(62, 210, 25, 0.4)"
                    },
                    "&:disabled": {
                      background: "linear-gradient(135deg, #bdbdbd 0%, #9e9e9e 100%)"
                    }
                  }}
                >
                  {loading ? (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CircularProgress size={20} sx={{ color: "white" }} />
                      <Typography variant="button">Processing...</Typography>
                    </Box>
                  ) : (
                    editMode ? "Update Partnership" : "Add Partnership"
                  )}
                </Button>
              </Slide>
            </DialogActions>
          </Dialog>
        </Box>
      </Fade>
    </LocalizationProvider>
  );
};
