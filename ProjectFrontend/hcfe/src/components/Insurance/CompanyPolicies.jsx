// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Typography,
//   CircularProgress,
//   Alert,
//   Paper,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Divider,
//   Stack,
//   Chip,
//   Container,
//   Avatar,
//   Fade,
//   Slide,
//   Zoom,
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   IconButton,
//   Tooltip,
//   Card,
//   CardContent,
//   CardActions,
//   Grid,
//   Collapse,
//   LinearProgress,
//   Snackbar,
//   Badge,
//   useTheme,
//   keyframes
// } from "@mui/material";
// import {
//   ExpandMore as ExpandMoreIcon,
//   Business as BusinessIcon,
//   Add as AddIcon,
//   LocalOffer as PackageIcon,
//   DateRange as DateIcon,
//   MonetizationOn as PriceIcon,
//   CheckCircle as CheckIcon,
//   Close as CloseIcon,
//   Policy as PolicyIcon,
//   Savings as SavingsIcon,
//   Timeline as TimelineIcon,
//   Security as SecurityIcon,
//   LocalHospital as MedicalIcon
// } from "@mui/icons-material";
// import { USER_ENDPOINTS } from "../../mocks/API";

// function parseDate(date) {
//   if (!date) return null;
//   if (typeof date === "string") return new Date(date);
//   if (date.$date) return new Date(date.$date);
//   return new Date(date);
// }

// const fadeInUp = keyframes`
//   from {
//     opacity: 0;
//     transform: translateY(30px);
//   }
//   to {
//     opacity: 1;
//     transform: translateY(0);
//   }
// `;

// const slideInRight = keyframes`
//   from {
//     opacity: 0;
//     transform: translateX(-20px);
//   }
//   to {
//     opacity: 1;
//     transform: translateX(0);
//   }
// `;

// const pulseGlow = keyframes`
//   0% {
//     box-shadow: 0 0 5px rgba(25, 118, 210, 0.3);
//   }
//   50% {
//     box-shadow: 0 0 20px rgba(25, 118, 210, 0.6);
//   }
//   100% {
//     box-shadow: 0 0 5px rgba(25, 118, 210, 0.3);
//   }
// `;

// export default function CompanyPolicyPackages() {
//   const theme = useTheme();
//   const [agencyId, setAgencyId] = useState(null);
//   const [companyIds, setCompanyIds] = useState([]);
//   const [companies, setCompanies] = useState([]);
//   const [packagesCache, setPackagesCache] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [openAddDialog, setOpenAddDialog] = useState(false);
//   const [addingCompany, setAddingCompany] = useState(false);
//   const [newCompany, setNewCompany] = useState({
//     companyId: '',
//     partnershipStartDate: '',
//     partnershipEndDate: ''
//   });
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
//   const [expandedAccordion, setExpandedAccordion] = useState(false);
//   const [visibleCompanies, setVisibleCompanies] = useState(new Set());

//   // Get agencyId from session
//   useEffect(() => {
//     try {
//       const userJSON = sessionStorage.getItem("user");
//       if (!userJSON) {
//         setError("User info not found in session storage.");
//         return;
//       }
//       const user = JSON.parse(userJSON);
//       if (!user.companyId) {
//         setError("Agency ID not found in user session info.");
//         return;
//       }
//       setAgencyId(user.companyId);
//     } catch {
//       setError("Failed to parse user session info.");
//     }
//   }, []);

//   // Fetch companyIds for agencyId
//   useEffect(() => {
//     if (!agencyId) return;

//     const fetchCompanyIds = async () => {
//       setLoading(true);
//       setError(null);
//       setCompanyIds([]);
//       setCompanies([]);
//       try {
//         const url = `${USER_ENDPOINTS.INSURANCE}/${agencyId}/company-ids`;
//         const { data } = await axios.get(url);
//         if (Array.isArray(data) && data.length > 0) {
//           setCompanyIds(data);
//         } else {
//           setError("No company IDs found for the agency.");
//         }
//       } catch {
//         setError("Failed to fetch company IDs.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCompanyIds();
//   }, [agencyId]);

//   // Fetch company details for each companyId
//   useEffect(() => {
//     if (companyIds.length === 0) return;
    
//     const fetchCompanies = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const companyDataPromises = companyIds.map(async (id) => {
//           const url = `${USER_ENDPOINTS.INSURANCE}/companies/${id}`;
//           const { data } = await axios.get(url);
//           return data;
//         });
//         const results = await Promise.all(companyDataPromises);
//         setCompanies(results);
        
//         // Animate companies appearance
//         results.forEach((_, index) => {
//           setTimeout(() => {
//             setVisibleCompanies(prev => new Set([...prev, index]));
//           }, index * 200);
//         });
//       } catch {
//         setError("Failed to fetch company details.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCompanies();
//   }, [companyIds]);

//   // Fetch package details for policies
// useEffect(() => {
//   if (companies.length === 0 || !agencyId) return;
//   
//   const fetchPackages = async () => {
//     const fetchPromises = [];

//     companies.forEach(company => {
//       const agencyPartnership = (company.agencies || []).find(a => a.agencyId === agencyId);
//       if (agencyPartnership?.policiesProvided?.length) {
//         agencyPartnership.policiesProvided.forEach(policy => {
//           if (policy.policyId) {
//             // Fetch policy details to get packages
//             const policyPromise = axios
//               .get(`${USER_ENDPOINTS.HOSPITAL}/policy/${policy.policyId}`)
//               .then(({ data }) => {
//                 // Defensive check for policy packages
//                 const pkgs = (data && Array.isArray(data.packages)) ? data.packages : [];
//                 const cacheKey = `policy_${policy.policyId}`;
//                 return { key: cacheKey, data: pkgs };
//               })
//               .catch(() => null);
//             
//             fetchPromises.push(policyPromise);
//           }
//         });
//       }
//     });

//     if (fetchPromises.length === 0) return;

//     try {
//       const results = await Promise.all(fetchPromises);
//       const newPackages = results.reduce((acc, item) => {
//         if (item && item.key && item.data) {
//           acc[item.key] = item.data;
//         }
//         return acc;
//       }, {});
//       
//       if (Object.keys(newPackages).length > 0) {
//         setPackagesCache(prev => ({ ...prev, ...newPackages }));
//       }
//     } catch (error) {
//       console.error("Error fetching packages:", error);
//     }
//   };

//   fetchPackages();
// }, [companies, agencyId]);


//   const handleAddCompany = async () => {
//     if (!newCompany.companyId || !newCompany.partnershipStartDate || !newCompany.partnershipEndDate) {
//       setSnackbar({
//         open: true,
//         message: 'Please fill all required fields',
//         severity: 'error'
//       });
//       return;
//     }

//     setAddingCompany(true);
//     try {
//       const companyData = {
//         companyId: newCompany.companyId,
//         partnershipStartDate: { $date: new Date(newCompany.partnershipStartDate).toISOString() },
//         partnershipEndDate: { $date: new Date(newCompany.partnershipEndDate).toISOString() }
//       };

//       await axios.put(`${USER_ENDPOINTS.INSURANCE}/addCompany/${agencyId}`, companyData);
      
//       setSnackbar({
//         open: true,
//         message: 'Company added successfully!',
//         severity: 'success'
//       });
      
//       setOpenAddDialog(false);
//       setNewCompany({ companyId: '', partnershipStartDate: '', partnershipEndDate: '' });
      
//       // Refresh company list
//       const url = `${USER_ENDPOINTS.INSURANCE}/${agencyId}/company-ids`;
//       const { data } = await axios.get(url);
//       if (Array.isArray(data)) {
//         setCompanyIds(data);
//       }
//     } catch (error) {
//       setSnackbar({
//         open: true,
//         message: 'Failed to add company. Please try again.',
//         severity: 'error'
//       });
//     } finally {
//       setAddingCompany(false);
//     }
//   };

//   const renderPackageCard = (pkg, index) => {
//     if (!pkg) return null;

//     return (
//       <Zoom in timeout={600 + index * 100} key={pkg.packageId || index}>
//         <Card 
//           sx={{
//             mb: 2,
//             background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
//             border: '1px solid',
//             borderColor: 'primary.light',
//             borderRadius: 3,
//             overflow: 'hidden',
//             transition: 'all 0.3s ease-in-out',
//             animation: `${fadeInUp} 0.8s ease-out`,
//             '&:hover': {
//               transform: 'translateY(-8px)',
//               boxShadow: theme.shadows[12],
//               animation: `${pulseGlow} 2s infinite`,
//             }
//           }}
//         >
//           <CardContent sx={{ pb: 1 }}>
//             <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
//               <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                 <PackageIcon />
//               </Avatar>
//               <Box flex={1}>
//                 <Typography variant="h6" sx={{ 
//                   fontWeight: 600,
//                   background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
//                   backgroundClip: 'text',
//                   WebkitBackgroundClip: 'text',
//                   WebkitTextFillColor: 'transparent'
//                 }}>
//                   {pkg.name || "Unnamed Package"}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   ID: {pkg.packageId}
//                 </Typography>
//               </Box>
//             </Stack>

//             <Typography variant="body2" color="text.secondary" paragraph>
//               {pkg.description || "No description available."}
//             </Typography>

//             {pkg.pricing && (
//               <Box sx={{ mb: 2 }}>
//                 <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
//                   <Chip
//                     icon={<PriceIcon />}
//                     label={`₹${pkg.pricing.offerPrice}`}
//                     color="success"
//                     sx={{ fontWeight: 600 }}
//                   />
//                   {pkg.pricing.mrp > pkg.pricing.offerPrice && (
//                     <>
//                       <Typography
//                         variant="body2"
//                         sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
//                       >
//                         ₹{pkg.pricing.mrp}
//                       </Typography>
//                       <Chip
//                         icon={<SavingsIcon />}
//                         label={`${pkg.pricing.discount}% OFF`}
//                         color="error"
//                         size="small"
//                       />
//                     </>
//                   )}
//                 </Stack>
//               </Box>
//             )}

//             {pkg.eligibility && (
//               <Chip
//                 label={`Eligibility: ${pkg.eligibility}`}
//                 variant="outlined"
//                 color="info"
//                 size="small"
//                 sx={{ mb: 2 }}
//               />
//             )}

//             {pkg.testsIncluded && Array.isArray(pkg.testsIncluded) && pkg.testsIncluded.length > 0 && (
//               <Box sx={{ mb: 2 }}>
//                 <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <MedicalIcon fontSize="small" />
//                   Tests Included:
//                 </Typography>
//                 <Stack direction="row" flexWrap="wrap" gap={1}>
//                   {pkg.testsIncluded.map((test, idx) => (
//                     <Slide key={idx} direction="right" in timeout={800 + idx * 100}>
//                       <Chip
//                         label={test}
//                         size="small"
//                         color="primary"
//                         variant="outlined"
//                         sx={{ 
//                           animation: `${slideInRight} 0.6s ease-out ${idx * 0.1}s both`,
//                         }}
//                       />
//                     </Slide>
//                   ))}
//                 </Stack>
//               </Box>
//             )}

//             {pkg.features && Array.isArray(pkg.features) && pkg.features.length > 0 && (
//               <Box>
//                 <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <CheckIcon fontSize="small" />
//                   Features:
//                 </Typography>
//                 <Stack spacing={1}>
//                   {pkg.features.map((feature, idx) => (
//                     <Fade key={idx} in timeout={1000 + idx * 100}>
//                       <Typography
//                         variant="body2"
//                         sx={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: 1,
//                           color: 'text.secondary'
//                         }}
//                       >
//                         <CheckIcon fontSize="small" color="success" />
//                         {feature}
//                       </Typography>
//                     </Fade>
//                   ))}
//                 </Stack>
//               </Box>
//             )}
//           </CardContent>
//         </Card>
//       </Zoom>
//     );
//   };

//   const renderPolicySection = (policy, companyIndex) => {
//     const policyPackages = packagesCache[`policy_${policy.policyId}`] || [];

//     return (
//       <Fade in timeout={800 + companyIndex * 200} key={policy.policyId}>
//         <Paper
//           elevation={3}
//           sx={{
//             p: 3,
//             mb: 3,
//             background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//             color: 'white',
//             borderRadius: 4,
//             position: 'relative',
//             overflow: 'hidden',
//             '&::before': {
//               content: '""',
//               position: 'absolute',
//               top: 0,
//               left: 0,
//               right: 0,
//               bottom: 0,
//               background: 'rgba(255,255,255,0.1)',
//               transform: 'skewY(-2deg)',
//               transformOrigin: 'top left'
//             }
//           }}
//         >
//           <Box sx={{ position: 'relative', zIndex: 1 }}>
//             <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
//               <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
//                 <PolicyIcon sx={{ color: 'white' }} />
//               </Avatar>
//               <Box>
//                 <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
//                   Policy ID: {policy.policyId}
//                 </Typography>
//                 <Badge 
//                   badgeContent={policyPackages.length} 
//                   color="warning"
//                   sx={{ '& .MuiBadge-badge': { fontSize: '0.75rem', minWidth: '20px', height: '20px' } }}
//                 >
//                   <Chip
//                     icon={<PackageIcon />}
//                     label="Packages Available"
//                     sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
//                   />
//                 </Badge>
//               </Box>
//             </Stack>

//             {policyPackages.length > 0 ? (
//               <Grid container spacing={2}>
//                 {policyPackages.map((pkg, index) => (
//                   <Grid item xs={12} md={6} lg={4} key={pkg.packageId || index}>
//                     {renderPackageCard(pkg, index)}
//                   </Grid>
//                 ))}
//               </Grid>
//             ) : (
//               <Box sx={{ textAlign: 'center', py: 4 }}>
//                 <PackageIcon sx={{ fontSize: 60, opacity: 0.5, mb: 2 }} />
//                 <Typography variant="h6" sx={{ opacity: 0.8 }}>
//                   No packages available for this policy
//                 </Typography>
//               </Box>
//             )}
//           </Box>
//         </Paper>
//       </Fade>
//     );
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       <Fade in timeout={600}>
//         <Box sx={{ textAlign: 'center', mb: 6 }}>
//           <Typography 
//             variant="h3" 
//             gutterBottom 
//             sx={{ 
//               fontWeight: 700,
//               background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
//               backgroundClip: 'text',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//               mb: 2
//             }}
//           >
//             Company Policies & Packages
//           </Typography>
//           <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
//             Manage your insurance partnerships and explore available packages
//           </Typography>
          
//           <Zoom in timeout={800}>
//             <Button
//               variant="contained"
//               size="large"
//               startIcon={<AddIcon />}
//               onClick={() => setOpenAddDialog(true)}
//               sx={{
//                 px: 4,
//                 py: 1.5,
//                 borderRadius: 3,
//                 background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
//                 boxShadow: theme.shadows[8],
//                 '&:hover': {
//                   transform: 'translateY(-2px)',
//                   boxShadow: theme.shadows[12],
//                 }
//               }}
//             >
//               Add New Company Partnership
//             </Button>
//           </Zoom>
//         </Box>
//       </Fade>

//       {loading && (
//         <Fade in>
//           <Box sx={{ textAlign: "center", my: 8 }}>
//             <CircularProgress size={60} thickness={4} />
//             <Typography variant="h6" sx={{ mt: 3, fontWeight: 500 }}>
//               Loading your data...
//             </Typography>
//             <LinearProgress sx={{ mt: 2, maxWidth: 300, mx: 'auto' }} />
//           </Box>
//         </Fade>
//       )}

//       {error && (
//         <Slide direction="down" in>
//           <Alert 
//             severity="error" 
//             sx={{ 
//               mb: 4, 
//               borderRadius: 3,
//               '& .MuiAlert-icon': { fontSize: '1.5rem' }
//             }}
//           >
//             <Typography variant="body1" sx={{ fontWeight: 500 }}>
//               {error}
//             </Typography>
//           </Alert>
//         </Slide>
//       )}

//       {!loading && !error && companies.length === 0 && (
//         <Fade in timeout={1000}>
//           <Paper 
//             sx={{ 
//               p: 6, 
//               textAlign: 'center',
//               background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
//               borderRadius: 4
//             }}
//           >
//             <BusinessIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
//             <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
//               No Companies Found
//             </Typography>
//             <Typography variant="body1" color="text.secondary">
//               Start by adding your first company partnership using the button above.
//             </Typography>
//           </Paper>
//         </Fade>
//       )}

//       {!loading && companies.map((company, companyIndex) => {
//         const agencyPartnership = (company.agencies || []).find(a => a.agencyId === agencyId);
//         const policies = agencyPartnership?.policiesProvided || [];
//         const isVisible = visibleCompanies.has(companyIndex);

//         return (
//           <Fade in={isVisible} timeout={800} key={company.id || company.companyId}>
//             <Accordion 
//               expanded={expandedAccordion === companyIndex}
//               onChange={(_, isExpanded) => setExpandedAccordion(isExpanded ? companyIndex : false)}
//               sx={{ 
//                 mb: 4,
//                 borderRadius: 3,
//                 overflow: 'hidden',
//                 boxShadow: theme.shadows[6],
//                 '&:before': { display: 'none' },
//                 '&.Mui-expanded': {
//                   margin: '0 0 32px 0',
//                   boxShadow: theme.shadows[12],
//                 }
//               }}
//             >
//               <AccordionSummary 
//                 expandIcon={<ExpandMoreIcon />}
//                 sx={{
//                   background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                   color: 'white',
//                   minHeight: 80,
//                   '& .MuiAccordionSummary-content': { alignItems: 'center' },
//                   '&:hover': {
//                     background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
//                   }
//                 }}
//               >
//                 <Stack direction="row" alignItems="center" spacing={3}>
//                   <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 60, height: 60 }}>
//                     <BusinessIcon sx={{ fontSize: 30 }} />
//                   </Avatar>
//                   <Box>
//                     <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
//                       {company.name || `Company ${company.id || company.companyId}`}
//                     </Typography>
//                     <Stack direction="row" spacing={2}>
//                       <Chip
//                         icon={<PolicyIcon />}
//                         label={`${policies.length} Policies`}
//                         sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
//                       />
//                       <Chip
//                         icon={<TimelineIcon />}
//                         label="Active Partnership"
//                         sx={{ bgcolor: 'rgba(76,175,80,0.8)', color: 'white' }}
//                       />
//                     </Stack>
//                   </Box>
//                 </Stack>
//               </AccordionSummary>

//               <AccordionDetails sx={{ p: 4, bgcolor: 'grey.50' }}>
//                 <Collapse in={expandedAccordion === companyIndex} timeout={600}>
//                   <Box>
//                     {company.description && (
//                       <Fade in timeout={1000}>
//                         <Paper sx={{ p: 3, mb: 4, borderRadius: 3, bgcolor: 'white' }}>
//                           <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
//                             {company.description}
//                           </Typography>
//                         </Paper>
//                       </Fade>
//                     )}

//                     {agencyPartnership ? (
//                       policies.length > 0 ? (
//                         policies.map(policy => renderPolicySection(policy, companyIndex))
//                       ) : (
//                         <Fade in>
//                           <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
//                             <SecurityIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
//                             <Typography variant="h6" gutterBottom>
//                               No policies provided by this agency partnership
//                             </Typography>
//                           </Paper>
//                         </Fade>
//                       )
//                     ) : (
//                       <Fade in>
//                         <Alert severity="info" sx={{ borderRadius: 3 }}>
//                           <Typography variant="body1">
//                             No partnership found for this agency.
//                           </Typography>
//                         </Alert>
//                       </Fade>
//                     )}
//                   </Box>
//                 </Collapse>
//               </AccordionDetails>
//             </Accordion>
//           </Fade>
//         );
//       })}

//       {/* Add Company Dialog */}
//       <Dialog 
//         open={openAddDialog} 
//         onClose={() => setOpenAddDialog(false)}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{
//           sx: { borderRadius: 3 }
//         }}
//       >
//         <DialogTitle sx={{ pb: 1 }}>
//           <Stack direction="row" alignItems="center" spacing={2}>
//             <Avatar sx={{ bgcolor: 'primary.main' }}>
//               <AddIcon />
//             </Avatar>
//             <Typography variant="h5" sx={{ fontWeight: 600 }}>
//               Add Company Partnership
//             </Typography>
//           </Stack>
//         </DialogTitle>
        
//         <DialogContent sx={{ pt: 3 }}>
//           <Stack spacing={3}>
//             <TextField
//               label="Company ID"
//               fullWidth
//               value={newCompany.companyId}
//               onChange={(e) => setNewCompany(prev => ({ ...prev, companyId: e.target.value }))}
//               required
//               variant="outlined"
//             />
//             <TextField
//               label="Partnership Start Date"
//               type="date"
//               fullWidth
//               value={newCompany.partnershipStartDate}
//               onChange={(e) => setNewCompany(prev => ({ ...prev, partnershipStartDate: e.target.value }))}
//               required
//               InputLabelProps={{ shrink: true }}
//             />
//             <TextField
//               label="Partnership End Date"
//               type="date"
//               fullWidth
//               value={newCompany.partnershipEndDate}
//               onChange={(e) => setNewCompany(prev => ({ ...prev, partnershipEndDate: e.target.value }))}
//               required
//               InputLabelProps={{ shrink: true }}
//             />
//           </Stack>
//         </DialogContent>
        
//         <DialogActions sx={{ p: 3, pt: 2 }}>
//           <Button 
//             onClick={() => setOpenAddDialog(false)}
//             variant="outlined"
//             sx={{ borderRadius: 2 }}
//           >
//             Cancel
//           </Button>
//           <Button 
//             onClick={handleAddCompany}
//             variant="contained"
//             disabled={addingCompany}
//             startIcon={addingCompany ? <CircularProgress size={16} /> : <AddIcon />}
//             sx={{ 
//               borderRadius: 2,
//               background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)'
//             }}
//           >
//             {addingCompany ? 'Adding...' : 'Add Company'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//       >
//         <Alert 
//           onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
//           severity={snackbar.severity}
//           sx={{ borderRadius: 2 }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Stack,
  Chip,
  Container,
  Avatar,
  Fade,
  Slide,
  Zoom,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  CardActions,
  Grid,
  Collapse,
  LinearProgress,
  Snackbar,
  Badge,
  useTheme,
  keyframes
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Business as BusinessIcon,
  Add as AddIcon,
  LocalOffer as PackageIcon,
  DateRange as DateIcon,
  MonetizationOn as PriceIcon,
  CheckCircle as CheckIcon,
  Close as CloseIcon,
  Policy as PolicyIcon,
  Savings as SavingsIcon,
  Timeline as TimelineIcon,
  Security as SecurityIcon,
  LocalHospital as MedicalIcon
} from "@mui/icons-material";
import { USER_ENDPOINTS } from "../../mocks/API";

function parseDate(date) {
  if (!date) return null;
  if (typeof date === "string") return new Date(date);
  if (date.$date) return new Date(date.$date);
  return new Date(date);
}

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const pulseGlow = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(25, 118, 210, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(25, 118, 210, 0.6);
  }
  100% {
    box-shadow: 0 0 5px rgba(25, 118, 210, 0.3);
  }
`;

export default function CompanyPolicyPackages() {
  const theme = useTheme();
  const [agencyId, setAgencyId] = useState(null);
  const [companyIds, setCompanyIds] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [packagesCache, setPackagesCache] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [addingCompany, setAddingCompany] = useState(false);
  const [newCompany, setNewCompany] = useState({
    companyId: '',
    partnershipStartDate: '',
    partnershipEndDate: ''
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [expandedAccordion, setExpandedAccordion] = useState(false);
  const [visibleCompanies, setVisibleCompanies] = useState(new Set());

  // Get agencyId from session
  useEffect(() => {
    try {
      const userJSON = sessionStorage.getItem("user");
      if (!userJSON) {
        setError("User info not found in session storage.");
        return;
      }
      const user = JSON.parse(userJSON);
      if (!user.companyId) {
        setError("Agency ID not found in user session info.");
        return;
      }
      setAgencyId(user.companyId);
    } catch {
      setError("Failed to parse user session info.");
    }
  }, []);

  // Fetch companyIds for agencyId
  useEffect(() => {
    if (!agencyId) return;

    const fetchCompanyIds = async () => {
      setLoading(true);
      setError(null);
      setCompanyIds([]);
      setCompanies([]);
      try {
        const url = `${USER_ENDPOINTS.INSURANCE}/${agencyId}/company-ids`;
        const { data } = await axios.get(url);
        if (Array.isArray(data) && data.length > 0) {
          setCompanyIds(data);
        } else {
          setError("No company IDs found for the agency.");
        }
      } catch {
        setError("Failed to fetch company IDs.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyIds();
  }, [agencyId]);

  // Fetch company details for each companyId
  useEffect(() => {
    if (companyIds.length === 0) return;
    
    const fetchCompanies = async () => {
      setLoading(true);
      setError(null);
      try {
        const companyDataPromises = companyIds.map(async (id) => {
          const url = `${USER_ENDPOINTS.INSURANCE}/companies/${id}`;
          const { data } = await axios.get(url);
          return data;
        });
        const results = await Promise.all(companyDataPromises);
        setCompanies(results);
        
        // Animate companies appearance
        results.forEach((_, index) => {
          setTimeout(() => {
            setVisibleCompanies(prev => new Set([...prev, index]));
          }, index * 200);
        });
      } catch {
        setError("Failed to fetch company details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, [companyIds]);

  // Fetch package details for policies
useEffect(() => {
  if (companies.length === 0 || !agencyId) return;
  
  const fetchPackages = async () => {
    const fetchPromises = [];

    companies.forEach(company => {
      const agencyPartnership = (company.agencies || []).find(a => a.agencyId === agencyId);
      if (agencyPartnership?.policiesProvided?.length) {
        agencyPartnership.policiesProvided.forEach(policy => {
          if (policy.policyId) {
            // Fetch policy details to get packages
            const policyPromise = axios
              .get(`${USER_ENDPOINTS.HOSPITAL}/policy/${policy.policyId}`)
              .then(({ data }) => {
                // Defensive check for policy packages
                const pkgs = (data && Array.isArray(data.packages)) ? data.packages : [];
                const cacheKey = `policy_${policy.policyId}`;
                return { key: cacheKey, data: pkgs };
              })
              .catch(() => null);
            
            fetchPromises.push(policyPromise);
          }
        });
      }
    });

    if (fetchPromises.length === 0) return;

    try {
      const results = await Promise.all(fetchPromises);
      const newPackages = results.reduce((acc, item) => {
        if (item && item.key && item.data) {
          acc[item.key] = item.data;
        }
        return acc;
      }, {});
      
      if (Object.keys(newPackages).length > 0) {
        setPackagesCache(prev => ({ ...prev, ...newPackages }));
      }
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  fetchPackages();
}, [companies, agencyId]);


  const handleAddCompany = async () => {
    if (!newCompany.companyId || !newCompany.partnershipStartDate || !newCompany.partnershipEndDate) {
      setSnackbar({
        open: true,
        message: 'Please fill all required fields',
        severity: 'error'
      });
      return;
    }

    setAddingCompany(true);
    try {
      // Fix: Send dates as ISO string format directly, not wrapped in $date object
      const companyData = {
        companyId: newCompany.companyId,
        partnershipStartDate: new Date(newCompany.partnershipStartDate).toISOString(),
        partnershipEndDate: new Date(newCompany.partnershipEndDate).toISOString()
      };

      await axios.put(`${USER_ENDPOINTS.INSURANCE}/addCompany/${agencyId}`, companyData);
      
      setSnackbar({
        open: true,
        message: 'Company added successfully!',
        severity: 'success'
      });
      
      setOpenAddDialog(false);
      setNewCompany({ companyId: '', partnershipStartDate: '', partnershipEndDate: '' });
      
      // Refresh company list
      const url = `${USER_ENDPOINTS.INSURANCE}/${agencyId}/company-ids`;
      const { data } = await axios.get(url);
      if (Array.isArray(data)) {
        setCompanyIds(data);
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to add company. Please try again.',
        severity: 'error'
      });
    } finally {
      setAddingCompany(false);
    }
  };

  const renderPackageCard = (pkg, index) => {
    if (!pkg) return null;

    return (
      <Zoom in timeout={600 + index * 100} key={pkg.packageId || index}>
        <Card 
          sx={{
            mb: 2,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            border: '1px solid',
            borderColor: 'primary.light',
            borderRadius: 3,
            overflow: 'hidden',
            transition: 'all 0.3s ease-in-out',
            animation: `${fadeInUp} 0.8s ease-out`,
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: theme.shadows[12],
              animation: `${pulseGlow} 2s infinite`,
            }
          }}
        >
          <CardContent sx={{ pb: 1 }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                <PackageIcon />
              </Avatar>
              <Box flex={1}>
                <Typography variant="h6" sx={{ 
                  fontWeight: 600,
                  background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  {pkg.name || "Unnamed Package"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ID: {pkg.packageId}
                </Typography>
              </Box>
            </Stack>

            <Typography variant="body2" color="text.secondary" paragraph>
              {pkg.description || "No description available."}
            </Typography>

            {pkg.pricing && (
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                  <Chip
                    icon={<PriceIcon />}
                    label={`₹${pkg.pricing.offerPrice}`}
                    color="success"
                    sx={{ fontWeight: 600 }}
                  />
                  {pkg.pricing.mrp > pkg.pricing.offerPrice && (
                    <>
                      <Typography
                        variant="body2"
                        sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
                      >
                        ₹{pkg.pricing.mrp}
                      </Typography>
                      <Chip
                        icon={<SavingsIcon />}
                        label={`${pkg.pricing.discount}% OFF`}
                        color="error"
                        size="small"
                      />
                    </>
                  )}
                </Stack>
              </Box>
            )}

            {pkg.eligibility && (
              <Chip
                label={`Eligibility: ${pkg.eligibility}`}
                variant="outlined"
                color="info"
                size="small"
                sx={{ mb: 2 }}
              />
            )}

            {pkg.testsIncluded && Array.isArray(pkg.testsIncluded) && pkg.testsIncluded.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <MedicalIcon fontSize="small" />
                  Tests Included:
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {pkg.testsIncluded.map((test, idx) => (
                    <Slide key={idx} direction="right" in timeout={800 + idx * 100}>
                      <Chip
                        label={test}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ 
                          animation: `${slideInRight} 0.6s ease-out ${idx * 0.1}s both`,
                        }}
                      />
                    </Slide>
                  ))}
                </Stack>
              </Box>
            )}

            {pkg.features && Array.isArray(pkg.features) && pkg.features.length > 0 && (
              <Box>
                <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckIcon fontSize="small" />
                  Features:
                </Typography>
                <Stack spacing={1}>
                  {pkg.features.map((feature, idx) => (
                    <Fade key={idx} in timeout={1000 + idx * 100}>
                      <Typography
                        variant="body2"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          color: 'text.secondary'
                        }}
                      >
                        <CheckIcon fontSize="small" color="success" />
                        {feature}
                      </Typography>
                    </Fade>
                  ))}
                </Stack>
              </Box>
            )}
          </CardContent>
        </Card>
      </Zoom>
    );
  };

  const renderPolicySection = (policy, companyIndex) => {
    const policyPackages = packagesCache[`policy_${policy.policyId}`] || [];

    return (
      <Fade in timeout={800 + companyIndex * 200} key={policy.policyId}>
        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 3,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 4,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(255,255,255,0.1)',
              transform: 'skewY(-2deg)',
              transformOrigin: 'top left'
            }
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
                <PolicyIcon sx={{ color: 'white' }} />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                  Policy ID: {policy.policyId}
                </Typography>
                <Badge 
                  badgeContent={policyPackages.length} 
                  color="warning"
                  sx={{ '& .MuiBadge-badge': { fontSize: '0.75rem', minWidth: '20px', height: '20px' } }}
                >
                  <Chip
                    icon={<PackageIcon />}
                    label="Packages Available"
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                  />
                </Badge>
              </Box>
            </Stack>

            {policyPackages.length > 0 ? (
              <Grid container spacing={2}>
                {policyPackages.map((pkg, index) => (
                  <Grid item xs={12} md={6} lg={4} key={pkg.packageId || index}>
                    {renderPackageCard(pkg, index)}
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <PackageIcon sx={{ fontSize: 60, opacity: 0.5, mb: 2 }} />
                <Typography variant="h6" sx={{ opacity: 0.8 }}>
                  No packages available for this policy
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      </Fade>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={600}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2
            }}
          >
            Company Policies & Packages
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Manage your insurance partnerships and explore available packages
          </Typography>
          
          <Zoom in timeout={800}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => setOpenAddDialog(true)}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                boxShadow: theme.shadows[8],
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: theme.shadows[12],
                }
              }}
            >
              Add New Company Partnership
            </Button>
          </Zoom>
        </Box>
      </Fade>

      {loading && (
        <Fade in>
          <Box sx={{ textAlign: "center", my: 8 }}>
            <CircularProgress size={60} thickness={4} />
            <Typography variant="h6" sx={{ mt: 3, fontWeight: 500 }}>
              Loading your data...
            </Typography>
            <LinearProgress sx={{ mt: 2, maxWidth: 300, mx: 'auto' }} />
          </Box>
        </Fade>
      )}

      {error && (
        <Slide direction="down" in>
          <Alert 
            severity="error" 
            sx={{ 
              mb: 4, 
              borderRadius: 3,
              '& .MuiAlert-icon': { fontSize: '1.5rem' }
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {error}
            </Typography>
          </Alert>
        </Slide>
      )}

      {!loading && !error && companies.length === 0 && (
        <Fade in timeout={1000}>
          <Paper 
            sx={{ 
              p: 6, 
              textAlign: 'center',
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              borderRadius: 4
            }}
          >
            <BusinessIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
              No Companies Found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Start by adding your first company partnership using the button above.
            </Typography>
          </Paper>
        </Fade>
      )}

      {!loading && companies.map((company, companyIndex) => {
        const agencyPartnership = (company.agencies || []).find(a => a.agencyId === agencyId);
        const policies = agencyPartnership?.policiesProvided || [];
        const isVisible = visibleCompanies.has(companyIndex);

        return (
          <Fade in={isVisible} timeout={800} key={company.id || company.companyId}>
            <Accordion 
              expanded={expandedAccordion === companyIndex}
              onChange={(_, isExpanded) => setExpandedAccordion(isExpanded ? companyIndex : false)}
              sx={{ 
                mb: 4,
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: theme.shadows[6],
                '&:before': { display: 'none' },
                '&.Mui-expanded': {
                  margin: '0 0 32px 0',
                  boxShadow: theme.shadows[12],
                }
              }}
            >
              <AccordionSummary 
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  minHeight: 80,
                  '& .MuiAccordionSummary-content': { alignItems: 'center' },
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                  }
                }}
              >
                <Stack direction="row" alignItems="center" spacing={3}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 60, height: 60 }}>
                    <BusinessIcon sx={{ fontSize: 30 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                      {company.name || `Company ${company.id || company.companyId}`}
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <Chip
                        icon={<PolicyIcon />}
                        label={`${policies.length} Policies`}
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                      />
                      <Chip
                        icon={<TimelineIcon />}
                        label="Active Partnership"
                        sx={{ bgcolor: 'rgba(76,175,80,0.8)', color: 'white' }}
                      />
                    </Stack>
                  </Box>
                </Stack>
              </AccordionSummary>

              <AccordionDetails sx={{ p: 4, bgcolor: 'grey.50' }}>
                <Collapse in={expandedAccordion === companyIndex} timeout={600}>
                  <Box>
                    {company.description && (
                      <Fade in timeout={1000}>
                        <Paper sx={{ p: 3, mb: 4, borderRadius: 3, bgcolor: 'white' }}>
                          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                            {company.description}
                          </Typography>
                        </Paper>
                      </Fade>
                    )}

                    {agencyPartnership ? (
                      policies.length > 0 ? (
                        policies.map(policy => renderPolicySection(policy, companyIndex))
                      ) : (
                        <Fade in>
                          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
                            <SecurityIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                            <Typography variant="h6" gutterBottom>
                              No policies provided by this agency partnership
                            </Typography>
                          </Paper>
                        </Fade>
                      )
                    ) : (
                      <Fade in>
                        <Alert severity="info" sx={{ borderRadius: 3 }}>
                          <Typography variant="body1">
                            No partnership found for this agency.
                          </Typography>
                        </Alert>
                      </Fade>
                    )}
                  </Box>
                </Collapse>
              </AccordionDetails>
            </Accordion>
          </Fade>
        );
      })}

      {/* Add Company Dialog */}
      <Dialog 
        open={openAddDialog} 
        onClose={() => setOpenAddDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3 }
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: 'primary.main' }}>
              <AddIcon />
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Add Company Partnership
            </Typography>
          </Stack>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={3}>
            <TextField
              label="Company ID"
              fullWidth
              value={newCompany.companyId}
              onChange={(e) => setNewCompany(prev => ({ ...prev, companyId: e.target.value }))}
              required
              variant="outlined"
            />
            <TextField
              label="Partnership Start Date"
              type="date"
              fullWidth
              value={newCompany.partnershipStartDate}
              onChange={(e) => setNewCompany(prev => ({ ...prev, partnershipStartDate: e.target.value }))}
              required
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Partnership End Date"
              type="date"
              fullWidth
              value={newCompany.partnershipEndDate}
              onChange={(e) => setNewCompany(prev => ({ ...prev, partnershipEndDate: e.target.value }))}
              required
              InputLabelProps={{ shrink: true }}
            />
          </Stack>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button 
            onClick={() => setOpenAddDialog(false)}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleAddCompany}
            variant="contained"
            disabled={addingCompany}
            startIcon={addingCompany ? <CircularProgress size={16} /> : <AddIcon />}
            sx={{ 
              borderRadius: 2,
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)'
            }}
          >
            {addingCompany ? 'Adding...' : 'Add Company'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
          severity={snackbar.severity}
          sx={{ borderRadius: 2 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}