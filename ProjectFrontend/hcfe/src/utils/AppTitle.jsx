// // import React, { useState } from "react";
// // import {
// //   Box,
// //   Typography,
// //   Avatar,
// //   IconButton,
// //   Menu,
// //   MenuItem,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   Button,
// // } from "@mui/material";
// // import PersonIcon from "@mui/icons-material/Person";
// // import CloseIcon from "@mui/icons-material/Close";

// // const AppTitle = ({ user, onLogout, palette }) => {
// //   // Use palette colors passed as props
// //   const {
// //     HEADER_BG,
// //     ACCENT_COLOR,
// //     TEXT_PRIMARY,
// //     TEXT_SECONDARY,
// //     BORDER_COLOR,
// //   } = palette;

// //   const [anchorEl, setAnchorEl] = useState(null);
// //   const [profileOpen, setProfileOpen] = useState(false);

// //   const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
// //   const handleMenuClose = () => setAnchorEl(null);
// //   const handleProfileOpen = () => {
// //     setProfileOpen(true);
// //     handleMenuClose();
// //   };
// //   const handleProfileClose = () => setProfileOpen(false);
// //   const handleLogoutClick = () => {
// //     handleMenuClose();
// //     onLogout();
// //   };

// //   const initial =
// //     user?.name?.[0]?.toUpperCase() ||
// //     user?.fullName?.[0]?.toUpperCase() ||
// //     user?.email?.[0]?.toUpperCase() ||
// //     null;

// //   // ===== Dynamic Main Heading based on Role =====
// //   let title = "WeSuccess";
// //   const role = (user?.role || "").toLowerCase();
// //   if (role.includes("insurance")) {
// //     title = "HealthSecure";
// //   } else if (role.includes("hospital")) {
// //     title = "Apollo Clinic";
// //   }
// //   // Admin/company/employee fallback to "WeSuccess"

// //   return (
// //     <>
// //       <Box
// //         sx={{
// //           top: 0,
// //           left: 0,
// //           right: 0,
// //           bgcolor: HEADER_BG,
// //           minHeight: 90,
// //           display: "flex",
// //           alignItems: "center",
// //           justifyContent: "space-between",
// //           px: { xs: 2, sm: 3, md: 4 },
// //           py: 2,
// //           borderBottom: `1px solid ${BORDER_COLOR}`,
// //           boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// //         }}
// //       >
// //         {/* Left Side - Logo and Title */}
// //         <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
// //           <Avatar
// //             sx={{
// //               bgcolor: ACCENT_COLOR,
// //               color: TEXT_PRIMARY,
// //               width: 48,
// //               height: 48,
// //               fontWeight: "bold",
// //               fontSize: 20,
// //               border: `2px solid ${ACCENT_COLOR}`,
// //             }}
// //           >
// //             {title.substring(0,1)}
// //           </Avatar>
// //           <Box>
// //             <Typography
// //               variant="h5"
// //               sx={{
// //                 fontWeight: 1000,
// //                 color: TEXT_PRIMARY,
// //                 lineHeight: 2,
// //                 mb: 0.5,
// //                 fontSize: { md: "3.25rem" },
// //                 minHeight: 30,
// //               }}
// //             >
// //               {title}
// //             </Typography>
// //           </Box>
// //         </Box>

// //         {/* Right Side - User Info */}
// //         <Box
// //           sx={{
// //             display: "flex",
// //             alignItems: "center",
// //             gap: { xs: 1, sm: 2 },
// //             flexShrink: 0,
// //             minWidth: 0,
// //           }}
// //         >
// //           <Box
// //             sx={{
// //               textAlign: "right",
// //               display: { xs: "none", md: "block" },
// //               minWidth: 0,
// //               maxWidth: 200,
// //             }}
// //           >
// //             <Typography
// //               variant="body2"
// //               sx={{
// //                 fontWeight: 600,
// //                 color: TEXT_PRIMARY,
// //                 lineHeight: 1.2,
// //                 whiteSpace: "nowrap",
// //                 fontSize: { md: "1.5rem" },
// //                 overflow: "hidden",
// //                 textOverflow: "ellipsis",
// //               }}
// //             >
// //               {user?.role === "admin" ? "Admin" : user?.name || user?.username || "N/A"}
// //             </Typography>
// //             <Typography
// //               variant="body2"
// //               sx={{
// //                 fontWeight: 500,
// //                 color: TEXT_SECONDARY,
// //                 lineHeight: 1.2,
// //                 fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
// //                 whiteSpace: "nowrap",
// //                 overflow: "hidden",
// //                 textOverflow: "ellipsis",
// //               }}
// //             >
// //               {user?.role || "Company Admin"}
// //             </Typography>
// //           </Box>
// //           <IconButton
// //             onClick={handleMenuOpen}
// //             size="large"
// //             sx={{
// //               bgcolor: ACCENT_COLOR,
// //               color: HEADER_BG,
// //               "&:hover": { bgcolor: ACCENT_COLOR },
// //               borderRadius: "50%",
// //               width: 54,
// //               height: 54,
// //               flexShrink: 0,
// //             }}
// //             aria-label="profile menu"
// //           >
// //             <Avatar
// //               sx={{
// //                 bgcolor: "transparent",
// //                 color: HEADER_BG,
// //                 width: 80,
// //                 height: 80,
// //                 fontWeight: "bold",
// //                 fontSize: 16,
// //               }}
// //             >
// //               {initial || <PersonIcon />}
// //             </Avatar>
// //           </IconButton>
// //           <Menu
// //             anchorEl={anchorEl}
// //             open={Boolean(anchorEl)}
// //             onClose={handleMenuClose}
// //             PaperProps={{
// //               sx: {
// //                 bgcolor: HEADER_BG,
// //                 color: TEXT_PRIMARY,
// //                 minWidth: 180,
// //                 border: `1px solid ${BORDER_COLOR}`,
// //                 borderRadius: 2,
// //                 boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
// //                 mt: 1,
// //               },
// //             }}
// //             anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
// //             transformOrigin={{ vertical: "top", horizontal: "right" }}
// //           >
// //             <MenuItem
// //               onClick={handleProfileOpen}
// //               sx={{
// //                 py: 1.5,
// //                 "&:hover": {
// //                   bgcolor: "#F8F9FA",
// //                 },
// //               }}
// //             >
// //               View Profile
// //             </MenuItem>
// //             <MenuItem
// //               onClick={handleLogoutClick}
// //               sx={{
// //                 py: 1.5,
// //                 color: "#EF4444",
// //                 "&:hover": {
// //                   bgcolor: "#FEF2F2",
// //                   color: "#DC2626",
// //                 },
// //               }}
// //             >
// //               Logout
// //             </MenuItem>
// //           </Menu>
// //         </Box>
// //       </Box>

// //       {/* Profile Dialog */}
// //       <Dialog
// //         open={profileOpen}
// //         onClose={handleProfileClose}
// //         maxWidth="xs"
// //         fullWidth
// //         PaperProps={{
// //           sx: {
// //             bgcolor: HEADER_BG,
// //             color: TEXT_PRIMARY,
// //             borderRadius: 3,
// //             p: 0,
// //             position: "relative",
// //             boxShadow:
// //               "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
// //           },
// //         }}
// //       >
// //         <DialogTitle
// //           sx={{
// //             fontWeight: 600,
// //             textAlign: "center",
// //             position: "relative",
// //             color: TEXT_PRIMARY,
// //             py: 3,
// //             borderBottom: `1px solid ${BORDER_COLOR}`,
// //           }}
// //         >
// //           User Profile
// //           <IconButton
// //             aria-label="close"
// //             onClick={handleProfileClose}
// //             sx={{
// //               position: "absolute",
// //               right: 16,
// //               top: 16,
// //               color: TEXT_SECONDARY,
// //               "&:hover": {
// //                 bgcolor: "#F3F4F6",
// //               },
// //             }}
// //           >
// //             <CloseIcon />
// //           </IconButton>
// //         </DialogTitle>
// //         <DialogContent sx={{ textAlign: "center", py: 4, px: 4 }}>
// //           <Avatar
// //             sx={{
// //               bgcolor: ACCENT_COLOR,
// //               color: HEADER_BG,
// //               width: 72,
// //               height: 72,
// //               mx: "auto",
// //               mb: 3,
// //               fontWeight: "bold",
// //               fontSize: 28,
// //             }}
// //           >
// //             {initial || <PersonIcon />}
// //           </Avatar>
// //           <Typography variant="h6" gutterBottom sx={{ color: TEXT_PRIMARY, fontWeight: 600 }}>
// //             {user?.name || user?.fullName || "N/A"}
// //           </Typography>
// //           <Typography variant="body2" sx={{ color: TEXT_SECONDARY, mb: 1 }} gutterBottom>
// //             Email: {user?.email || "N/A"}
// //           </Typography>
// //           <Typography variant="body2" sx={{ color: TEXT_SECONDARY, mb: 1 }} gutterBottom>
// //             Role: {user?.role || "N/A"}
// //           </Typography>
// //           <Typography variant="body2" sx={{ color: TEXT_SECONDARY }}>
// //             ID: {user?._id || "N/A"}
// //           </Typography>
// //         </DialogContent>
// //         <DialogActions sx={{ justifyContent: "center", pb: 4 }}>
// //           <Button
// //             variant="contained"
// //             onClick={handleProfileClose}
// //             sx={{
// //               minWidth: 120,
// //               bgcolor: ACCENT_COLOR,
// //               color: TEXT_PRIMARY,
// //               fontWeight: 600,
// //               py: 1.5,
// //               px: 4,
// //               borderRadius: 2,
// //               "&:hover": {
// //                 bgcolor: "#FFC107",
// //               },
// //             }}
// //           >
// //             Close
// //           </Button>
// //         </DialogActions>
// //       </Dialog>
// //     </>
// //   );
// // };

// // export default AppTitle;
// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Typography,
//   Avatar,
//   IconButton,
//   Menu,
//   MenuItem,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   Fade,
//   Zoom,
//   Slide,
//   Grow,
//   Chip,
//   Divider,
// } from "@mui/material";
// import {
//   Person as PersonIcon,
//   Close as CloseIcon,
//   AccountCircle as AccountIcon,
//   Email as EmailIcon,
//   Badge as BadgeIcon,
//   Fingerprint as FingerprintIcon,
//   ExitToApp as LogoutIcon,
//   Brightness4 as ThemeIcon,
// } from "@mui/icons-material";
// import { USER_ENDPOINTS } from "../mocks/API";

// const AppTitle = ({ user, onLogout, palette }) => {
//   const {
//     HEADER_BG,
//     ACCENT_COLOR,
//     TEXT_PRIMARY,
//     TEXT_SECONDARY,
//     BORDER_COLOR,
//   } = palette;

//   const [anchorEl, setAnchorEl] = useState(null);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [avatarHover, setAvatarHover] = useState(false);

//   // Animation trigger on mount
//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoaded(true), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);
//   const handleProfileOpen = () => {
//     setProfileOpen(true);
//     handleMenuClose();
//   };
//   const handleProfileClose = () => setProfileOpen(false);
//   const handleLogoutClick = () => {
//     handleMenuClose();
//     onLogout();
//   };

//   const initial =
//     user?.name?.[0]?.toUpperCase() ||
//     user?.fullName?.[0]?.toUpperCase() ||
//     user?.email?.[0]?.toUpperCase() ||
//     null;

//   // Dynamic Main Heading based on Role
//   let title = "WeSuccess";
//   const role = (user?.role || "").toLowerCase();
//   let title = "";

// if (role.includes("insurance")) {
//   const response = await fetch(
//     `${USER_ENDPOINTS.INSURANCE}/getInsuranceAgencyById/${user?.companyId}`
//   );

//   // Parse response JSON
//   const agency = await response.json();

//   // Set title from the agency name
//   title = agency.name;
// } else if (role.includes("hospital")) {
//   title = "Apollo Clinic";
// }


//   // Enhanced gradient backgrounds for different roles
//   const getGradientByRole = () => {
//     if (role.includes("insurance")) {
//       return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
//     } else if (role.includes("hospital")) {
//       return "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)";
//     }
//     return `linear-gradient(135deg, ${ACCENT_COLOR} 0%, #FFD234 100%)`;
//   };

//   return (
//     <>
//       <Slide direction="down" in={isLoaded} timeout={800}>
//         <Box
//           sx={{
//             top: 0,
//             left: 0,
//             right: 0,
//             background: `linear-gradient(135deg, ${HEADER_BG} 0%, #FEF9E7 100%)`,
//             minHeight: 90,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             px: { xs: 2, sm: 3, md: 4 },
//             py: 2,
//             borderBottom: `2px solid ${BORDER_COLOR}`,
//             boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
//             backdropFilter: "blur(10px)",
//             position: "relative",
//             overflow: "hidden",
//             "&::before": {
//               content: '""',
//               position: "absolute",
//               top: 0,
//               left: 0,
//               right: 0,
//               bottom: 0,
//               background: `linear-gradient(45deg, transparent 30%, ${ACCENT_COLOR}10 50%, transparent 70%)`,
//               animation: "shimmer 3s ease-in-out infinite",
//             },
//             "@keyframes shimmer": {
//               "0%": { transform: "translateX(-100%)" },
//               "100%": { transform: "translateX(100%)" },
//             },
//           }}
//         >
//           {/* Left Side - Logo and Title */}
//           <Fade in={isLoaded} timeout={1000}>
//             <Box sx={{ display: "flex", alignItems: "center", gap: 2, zIndex: 1 }}>
//               <Zoom in={isLoaded} timeout={1200}>
//                 <Avatar
//                   sx={{
//                     background: getGradientByRole(),
//                     color: "#fff",
//                     width: 56,
//                     height: 56,
//                     fontWeight: "bold",
//                     fontSize: 24,
//                     border: `3px solid #fff`,
//                     boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//                     transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//                     "&:hover": {
//                       transform: "scale(1.1) rotate(5deg)",
//                       boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
//                     },
//                   }}
//                 >
//                   {title.substring(0, 1)}
//                 </Avatar>
//               </Zoom>
//               <Box>
//                 <Typography
//                   variant="h4"
//                   sx={{
//                     fontWeight: 900,
//                     background: getGradientByRole(),
//                     backgroundClip: "text",
//                     WebkitBackgroundClip: "text",
//                     WebkitTextFillColor: "transparent",
//                     lineHeight: 1.2,
//                     mb: 0.5,
//                     fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
//                     letterSpacing: "-0.02em",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       transform: "translateY(-2px)",
//                       filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
//                     },
//                   }}
//                 >
//                   {title}
//                 </Typography>
//                 <Chip
//                   label={user?.role || "Company Admin"}
//                   size="small"
//                   sx={{
//                     background: getGradientByRole(),
//                     color: "#fff",
//                     fontWeight: 600,
//                     fontSize: "0.75rem",
//                     height: 24,
//                     "& .MuiChip-label": {
//                       px: 1.5,
//                     },
//                   }}
//                 />
//               </Box>
//             </Box>
//           </Fade>

//           {/* Right Side - User Info */}
//           <Fade in={isLoaded} timeout={1400}>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: { xs: 1, sm: 2 },
//                 flexShrink: 0,
//                 minWidth: 0,
//                 zIndex: 1,
//               }}
//             >
//               <Box
//                 sx={{
//                   textAlign: "right",
//                   display: { xs: "none", md: "block" },
//                   minWidth: 0,
//                   maxWidth: 200,
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 <Typography
//                   variant="body1"
//                   sx={{
//                     fontWeight: 700,
//                     color: TEXT_PRIMARY,
//                     lineHeight: 1.2,
//                     fontSize: { md: "1.1rem" },
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       color: ACCENT_COLOR,
//                       transform: "translateX(-4px)",
//                     },
//                   }}
//                 >
//                   {user?.role === "admin" ? "Admin" : user?.name || user?.username || "N/A"}
//                 </Typography>
//                 <Typography
//                   variant="body2"
//                   sx={{
//                     fontWeight: 500,
//                     color: TEXT_SECONDARY,
//                     lineHeight: 1.2,
//                     fontSize: "0.9rem",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                     opacity: 0.8,
//                   }}
//                 >
//                   Welcome back! 👋
//                 </Typography>
//               </Box>
              
//               <Zoom in={isLoaded} timeout={1600}>
//                 <IconButton
//                   onClick={handleMenuOpen}
//                   onMouseEnter={() => setAvatarHover(true)}
//                   onMouseLeave={() => setAvatarHover(false)}
//                   size="large"
//                   sx={{
//                     background: getGradientByRole(),
//                     color: "#fff",
//                     borderRadius: "50%",
//                     width: 60,
//                     height: 60,
//                     flexShrink: 0,
//                     transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
//                     transform: avatarHover ? "scale(1.15) rotate(10deg)" : "scale(1)",
//                     boxShadow: avatarHover 
//                       ? "0 16px 40px rgba(0,0,0,0.2)" 
//                       : "0 8px 24px rgba(0,0,0,0.15)",
//                     "&::before": {
//                       content: '""',
//                       position: "absolute",
//                       inset: -2,
//                       borderRadius: "50%",
//                       background: getGradientByRole(),
//                       opacity: avatarHover ? 0.3 : 0,
//                       transition: "opacity 0.3s ease",
//                       animation: avatarHover ? "pulse 2s infinite" : "none",
//                     },
//                     "@keyframes pulse": {
//                       "0%, 100%": { transform: "scale(1)", opacity: 0.3 },
//                       "50%": { transform: "scale(1.2)", opacity: 0.1 },
//                     },
//                   }}
//                   aria-label="profile menu"
//                 >
//                   <Avatar
//                     sx={{
//                       bgcolor: "transparent",
//                       color: "#fff",
//                       width: 36,
//                       height: 36,
//                       fontWeight: "bold",
//                       fontSize: 18,
//                     }}
//                   >
//                     {initial || <PersonIcon />}
//                   </Avatar>
//                 </IconButton>
//               </Zoom>

//               <Menu
//                 anchorEl={anchorEl}
//                 open={Boolean(anchorEl)}
//                 onClose={handleMenuClose}
//                 TransitionComponent={Grow}
//                 transformOrigin={{ vertical: "top", horizontal: "right" }}
//                 anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//                 PaperProps={{
//                   sx: {
//                     bgcolor: HEADER_BG,
//                     color: TEXT_PRIMARY,
//                     minWidth: 200,
//                     border: `2px solid ${BORDER_COLOR}`,
//                     borderRadius: 3,
//                     boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
//                     mt: 1,
//                     overflow: "visible",
//                     "&::before": {
//                       content: '""',
//                       position: "absolute",
//                       top: -8,
//                       right: 20,
//                       width: 16,
//                       height: 16,
//                       bgcolor: HEADER_BG,
//                       border: `2px solid ${BORDER_COLOR}`,
//                       borderBottom: "none",
//                       borderRight: "none",
//                       transform: "rotate(45deg)",
//                     },
//                   },
//                 }}
//               >
//                 <MenuItem
//                   onClick={handleProfileOpen}
//                   sx={{
//                     py: 1.5,
//                     px: 2,
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       bgcolor: "#F8F9FA",
//                       transform: "translateX(4px)",
//                       color: ACCENT_COLOR,
//                     },
//                   }}
//                 >
//                   <AccountIcon sx={{ mr: 2, fontSize: 20 }} />
//                   View Profile
//                 </MenuItem>
//                 <Divider sx={{ my: 0.5 }} />
//                 <MenuItem
//                   onClick={handleLogoutClick}
//                   sx={{
//                     py: 1.5,
//                     px: 2,
//                     color: "#EF4444",
//                     transition: "all 0.3s ease",
//                     "&:hover": {
//                       bgcolor: "#FEF2F2",
//                       color: "#DC2626",
//                       transform: "translateX(4px)",
//                     },
//                   }}
//                 >
//                   <LogoutIcon sx={{ mr: 2, fontSize: 20 }} />
//                   Logout
//                 </MenuItem>
//               </Menu>
//             </Box>
//           </Fade>
//         </Box>
//       </Slide>

//       {/* Enhanced Profile Dialog */}
//       <Dialog
//         open={profileOpen}
//         onClose={handleProfileClose}
//         maxWidth="sm"
//         fullWidth
//         TransitionComponent={Zoom}
//         transitionDuration={400}
//         PaperProps={{
//           sx: {
//             background: `linear-gradient(135deg, ${HEADER_BG} 0%, #FEF9E7 100%)`,
//             color: TEXT_PRIMARY,
//             borderRadius: 4,
//             p: 0,
//             position: "relative",
//             boxShadow: "0 32px 64px rgba(0, 0, 0, 0.15)",
//             border: `2px solid ${BORDER_COLOR}`,
//             overflow: "hidden",
//             "&::before": {
//               content: '""',
//               position: "absolute",
//               top: 0,
//               left: 0,
//               right: 0,
//               height: 6,
//               background: getGradientByRole(),
//             },
//           },
//         }}
//       >
//         <DialogTitle
//           sx={{
//             fontWeight: 700,
//             textAlign: "center",
//             position: "relative",
//             color: TEXT_PRIMARY,
//             py: 3,
//             fontSize: "1.5rem",
//             background: `linear-gradient(135deg, transparent 0%, ${ACCENT_COLOR}05 100%)`,
//           }}
//         >
//           User Profile
//           <IconButton
//             aria-label="close"
//             onClick={handleProfileClose}
//             sx={{
//               position: "absolute",
//               right: 16,
//               top: 16,
//               color: TEXT_SECONDARY,
//               transition: "all 0.3s ease",
//               "&:hover": {
//                 bgcolor: "#F3F4F6",
//                 transform: "rotate(90deg) scale(1.1)",
//                 color: "#EF4444",
//               },
//             }}
//           >
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ textAlign: "center", py: 4, px: 4 }}>
//           <Zoom in={profileOpen} timeout={600}>
//             <Avatar
//               sx={{
//                 background: getGradientByRole(),
//                 color: "#fff",
//                 width: 100,
//                 height: 100,
//                 mx: "auto",
//                 mb: 3,
//                 fontWeight: "bold",
//                 fontSize: 36,
//                 boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
//                 border: "4px solid #fff",
//                 transition: "all 0.3s ease",
//                 "&:hover": {
//                   transform: "scale(1.05)",
//                 },
//               }}
//             >
//               {initial || <PersonIcon fontSize="large" />}
//             </Avatar>
//           </Zoom>

//           <Fade in={profileOpen} timeout={800}>
//             <Box>
//               <Typography 
//                 variant="h5" 
//                 gutterBottom 
//                 sx={{ 
//                   color: TEXT_PRIMARY, 
//                   fontWeight: 700,
//                   mb: 3,
//                   background: getGradientByRole(),
//                   backgroundClip: "text",
//                   WebkitBackgroundClip: "text",
//                   WebkitTextFillColor: "transparent",
//                 }}
//               >
//                 {user?.name || user?.username || "N/A"}
//               </Typography>

//               <Box sx={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "center" }}>
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: "100%" }}>
//                   <EmailIcon sx={{ color: ACCENT_COLOR, fontSize: 20 }} />
//                   <Typography variant="body1" sx={{ color: TEXT_SECONDARY, fontWeight: 500 }}>
//                     {user?.email || "N/A"}
//                   </Typography>
//                 </Box>

//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: "100%" }}>
//                   <BadgeIcon sx={{ color: ACCENT_COLOR, fontSize: 20 }} />
//                   <Chip
//                     label={user?.role || "N/A"}
//                     size="medium"
//                     sx={{
//                       background: getGradientByRole(),
//                       color: "#fff",
//                       fontWeight: 600,
//                       px: 2,
//                     }}
//                   />
//                 </Box>

//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: "100%" }}>
//                   <FingerprintIcon sx={{ color: ACCENT_COLOR, fontSize: 20 }} />
//                   <Typography variant="body2" sx={{ color: TEXT_SECONDARY, fontFamily: "monospace" }}>
//                     ID: {user?._id?.slice(-8) || "N/A"}
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>
//           </Fade>
//         </DialogContent>

//         <DialogActions sx={{ justifyContent: "center", pb: 4, px: 4 }}>
//           <Button
//             variant="contained"
//             onClick={handleProfileClose}
//             sx={{
//               minWidth: 140,
//               background: getGradientByRole(),
//               color: "#fff",
//               fontWeight: 700,
//               py: 1.5,
//               px: 4,
//               borderRadius: 3,
//               textTransform: "none",
//               fontSize: "1rem",
//               boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//               transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//               "&:hover": {
//                 transform: "translateY(-2px)",
//                 boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
//               },
//             }}
//           >
//             Close Profile
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// };

// export default AppTitle;

import React, { useState, useEffect } from "react";
import {
  Box, Typography, Avatar, IconButton, Menu, MenuItem, Dialog, DialogTitle,
  DialogContent, DialogActions, Button, Fade, Zoom, Slide, Grow, Chip, Divider
} from "@mui/material";
import {
  Person as PersonIcon, Close as CloseIcon, AccountCircle as AccountIcon,
  Email as EmailIcon, Badge as BadgeIcon, Fingerprint as FingerprintIcon,
  ExitToApp as LogoutIcon
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../mocks/API";

const AppTitle = ({ user, onLogout, palette }) => {
  const {
    HEADER_BG, ACCENT_COLOR, TEXT_PRIMARY,
    TEXT_SECONDARY, BORDER_COLOR,
  } = palette;

  const [anchorEl, setAnchorEl] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [avatarHover, setAvatarHover] = useState(false);

  // ---- MAIN TITLE STATE ----
  const [title, setTitle] = useState("WeSuccess");
  const role = (user?.role || "").toLowerCase();

  // Determine user display name
  let displayName = "";
  if (role === "admin") {
    // Company admin case (session might contain username, not name)
    displayName = user?.username || user?.name || user?.email || "Admin";
  } else {
    // Everyone else: Prefer name, then username, then email as fallback
    displayName = user?.name || user?.username || user?.email || "N/A";
  }

  // Set avatar initial letter
  const initial =
    displayName?.[0]?.toUpperCase() || null;

  // Set dynamic title on mount or when user changes
  useEffect(() => {
    let ignore = false; // used for stale closure protection
    // Agency role: fetch agency name
    if (role.includes("insurance")) {
      // Async function to fetch agency
      const fetchAgency = async () => {
        try {
          const res = await fetch(
            `${USER_ENDPOINTS.INSURANCE}/getInsuranceAgencyById/${user?.companyId}`
          );
          if (!res.ok) throw new Error("API call failed");
          const agency = await res.json();
          if (!ignore && agency?.name) setTitle(agency.name);
          else if (!ignore) setTitle("HealthSecure");
        } catch {
          if (!ignore) setTitle("HealthSecure"); // fallback
        }
      };
      fetchAgency();
    } else if (role.includes("hospital")) {
      setTitle("Apollo Clinic");
    } else {
      setTitle("WeSuccess");
    }
    return () => { ignore = true; };
    // Run whenever user/role changes
  }, [user, role]);

  // Animation trigger on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Menu and Dialog Handlers
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleProfileOpen = () => { setProfileOpen(true); handleMenuClose(); };
  const handleProfileClose = () => setProfileOpen(false);
  const handleLogoutClick = () => { handleMenuClose(); onLogout(); };

  // Enhanced gradient backgrounds for different roles
  const getGradientByRole = () => {
    if (role.includes("insurance"))
      return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    if (role.includes("hospital"))
      return "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)";
    return `linear-gradient(135deg, ${ACCENT_COLOR} 0%, #FFD234 100%)`;
  };

  return (
    <>
      <Slide direction="down" in={isLoaded} timeout={800}>
        <Box
          sx={{
            top: 0,
            left: 0,
            right: 0,
            background: `linear-gradient(135deg, ${HEADER_BG} 0%, #FEF9E7 100%)`,
            minHeight: 90,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: { xs: 2, sm: 3, md: 4 },
            py: 2,
            borderBottom: `2px solid ${BORDER_COLOR}`,
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            backdropFilter: "blur(10px)",
            position: "relative",
            overflow: "hidden"
          }}
        >

          {/* Left Side - Logo and Title */}
          <Fade in={isLoaded} timeout={1000}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, zIndex: 1 }}>
              <Zoom in={isLoaded} timeout={1200}>
                <Avatar
                  sx={{
                    background: getGradientByRole(),
                    color: "#fff",
                    width: 56,
                    height: 56,
                    fontWeight: "bold",
                    fontSize: 24,
                    border: `3px solid #fff`,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "scale(1.1) rotate(5deg)",
                      boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  {title.substring(0, 1)}
                </Avatar>
              </Zoom>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    background: getGradientByRole(),
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    lineHeight: 1.2,
                    mb: 0.5,
                    fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                    letterSpacing: "-0.02em",
                    transition: "all 0.3s ease",
                  }}
                >
                  {title}
                </Typography>
                <Chip
                  label={user?.role || "Company Admin"}
                  size="small"
                  sx={{
                    background: getGradientByRole(),
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    height: 24,
                    "& .MuiChip-label": { px: 1.5 }
                  }}
                />
              </Box>
            </Box>
          </Fade>

          {/* Right Side - User Info */}
          <Fade in={isLoaded} timeout={1400}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 1, sm: 2 },
                flexShrink: 0,
                minWidth: 0,
                zIndex: 1,
              }}
            >
              <Box
                sx={{
                  textAlign: "right",
                  display: { xs: "none", md: "block" },
                  minWidth: 0,
                  maxWidth: 200,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 700,
                    color: TEXT_PRIMARY,
                    lineHeight: 1.2,
                    fontSize: { md: "1.1rem" },
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {displayName}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 500,
                    color: TEXT_SECONDARY,
                    lineHeight: 1.2,
                    fontSize: "0.9rem",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    opacity: 0.8,
                  }}
                >
                  Welcome back! 👋
                </Typography>
              </Box>

              <Zoom in={isLoaded} timeout={1600}>
                <IconButton
                  onClick={handleMenuOpen}
                  onMouseEnter={() => setAvatarHover(true)}
                  onMouseLeave={() => setAvatarHover(false)}
                  size="large"
                  sx={{
                    background: getGradientByRole(),
                    color: "#fff",
                    borderRadius: "50%",
                    width: 60,
                    height: 60,
                    flexShrink: 0,
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform: avatarHover
                      ? "scale(1.15) rotate(10deg)"
                      : "scale(1)",
                    boxShadow: avatarHover
                      ? "0 16px 40px rgba(0,0,0,0.2)"
                      : "0 8px 24px rgba(0,0,0,0.15)",
                  }}
                  aria-label="profile menu"
                >
                  <Avatar
                    sx={{
                      bgcolor: "transparent",
                      color: "#fff",
                      width: 36,
                      height: 36,
                      fontWeight: "bold",
                      fontSize: 18,
                    }}
                  >
                    {initial || <PersonIcon />}
                  </Avatar>
                </IconButton>
              </Zoom>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                TransitionComponent={Grow}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                PaperProps={{
                  sx: {
                    bgcolor: HEADER_BG,
                    color: TEXT_PRIMARY,
                    minWidth: 200,
                    border: `2px solid ${BORDER_COLOR}`,
                    borderRadius: 3,
                    boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
                    mt: 1,
                    overflow: "visible",
                  },
                }}
              >
                <MenuItem
                  onClick={handleProfileOpen}
                  sx={{
                    py: 1.5,
                    px: 2,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#F8F9FA",
                      color: ACCENT_COLOR,
                    },
                  }}
                >
                  <AccountIcon sx={{ mr: 2, fontSize: 20 }} />
                  View Profile
                </MenuItem>
                <Divider sx={{ my: 0.5 }} />
                <MenuItem
                  onClick={handleLogoutClick}
                  sx={{
                    py: 1.5,
                    px: 2,
                    color: "#EF4444",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#FEF2F2",
                      color: "#DC2626",
                    },
                  }}
                >
                  <LogoutIcon sx={{ mr: 2, fontSize: 20 }} />
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Fade>
        </Box>
      </Slide>

      {/* Enhanced Profile Dialog */}
      <Dialog
        open={profileOpen}
        onClose={handleProfileClose}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Zoom}
        transitionDuration={400}
        PaperProps={{
          sx: {
            background: `linear-gradient(135deg, ${HEADER_BG} 0%, #FEF9E7 100%)`,
            color: TEXT_PRIMARY,
            borderRadius: 4,
            p: 0,
            position: "relative",
            boxShadow: "0 32px 64px rgba(0, 0, 0, 0.15)",
            border: `2px solid ${BORDER_COLOR}`,
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: getGradientByRole(),
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            textAlign: "center",
            position: "relative",
            color: TEXT_PRIMARY,
            py: 3,
            fontSize: "1.5rem",
            background: `linear-gradient(135deg, transparent 0%, ${ACCENT_COLOR}05 100%)`,
          }}
        >
          User Profile
          <IconButton
            aria-label="close"
            onClick={handleProfileClose}
            sx={{
              position: "absolute",
              right: 16,
              top: 16,
              color: TEXT_SECONDARY,
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor: "#F3F4F6",
                transform: "rotate(90deg) scale(1.1)",
                color: "#EF4444",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ textAlign: "center", py: 4, px: 4 }}>
          <Zoom in={profileOpen} timeout={600}>
            <Avatar
              sx={{
                background: getGradientByRole(),
                color: "#fff",
                width: 100,
                height: 100,
                mx: "auto",
                mb: 3,
                fontWeight: "bold",
                fontSize: 36,
                boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
                border: "4px solid #fff",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                },
              }}
            >
              {initial || <PersonIcon fontSize="large" />}
            </Avatar>
          </Zoom>

          <Fade in={profileOpen} timeout={800}>
            <Box>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  color: TEXT_PRIMARY,
                  fontWeight: 700,
                  mb: 3,
                  background: getGradientByRole(),
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {displayName}
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "center" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: "100%" }}>
                  <EmailIcon sx={{ color: ACCENT_COLOR, fontSize: 20 }} />
                  <Typography variant="body1" sx={{ color: TEXT_SECONDARY, fontWeight: 500 }}>
                    {user?.email || "N/A"}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: "100%" }}>
                  <BadgeIcon sx={{ color: ACCENT_COLOR, fontSize: 20 }} />
                  <Chip
                    label={user?.role || "N/A"}
                    size="medium"
                    sx={{
                      background: getGradientByRole(),
                      color: "#fff",
                      fontWeight: 600,
                      px: 2,
                    }}
                  />
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: "100%" }}>
                  <FingerprintIcon sx={{ color: ACCENT_COLOR, fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: TEXT_SECONDARY, fontFamily: "monospace" }}>
                    ID: {(user?._id || user?.id || "N/A").slice(-8)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Fade>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", pb: 4, px: 4 }}>
          <Button
            variant="contained"
            onClick={handleProfileClose}
            sx={{
              minWidth: 140,
              background: getGradientByRole(),
              color: "#fff",
              fontWeight: 700,
              py: 1.5,
              px: 4,
              borderRadius: 3,
              textTransform: "none",
              fontSize: "1rem",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
              },
            }}
          >
            Close Profile
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AppTitle;
