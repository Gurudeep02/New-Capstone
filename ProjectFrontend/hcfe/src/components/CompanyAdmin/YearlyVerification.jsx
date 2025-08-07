// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   Grid,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TextField,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Button,
//   Checkbox,
//   Chip,
//   Alert,
//   CircularProgress,
//   InputAdornment,
// } from '@mui/material';
// import {
//   Search,
//   FilterList,
//   Send,
//   People,
//   TrendingUp,
//   TrendingDown,
//   CheckCircle,
//   Cancel,
// } from '@mui/icons-material';
// import { USER_ENDPOINTS } from '../../mocks/API';

// // Helper: get 'utilized' from packageCoverages[0].utilized
// const extractUtilizedFromHealthCard = (healthCard) => {
//   if (
//     healthCard &&
//     Array.isArray(healthCard.packageCoverages) &&
//     healthCard.packageCoverages.length > 0
//   ) {
//     return !!healthCard.packageCoverages[0].utilized;
//   }
//   return false;
// };

// const YearlyVerification = () => {
//   const [employees, setEmployees] = useState([]);
//   const [filteredEmployees, setFilteredEmployees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [filter, setFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedEmployees, setSelectedEmployees] = useState([]);
//   const [notificationSent, setNotificationSent] = useState(false);

//   // Normalize & enrich employees with healthcard info
//   const normalizeAndEnrichEmployees = async (employeesData) => {
//     // Normalize
//     const normalizedEmployees = employeesData.map(emp => ({
//       ...emp,
//       employeeId: emp.id || emp._id || 'N/A',
//       employeeName:
//         emp.name ||
//         emp.employeeName ||
//         (emp.firstName ? emp.firstName + ' ' + (emp.lastName || '') : 'N/A'),
//       department: emp.department || emp.dept || 'N/A',
//       email: emp.email || emp.emailAddress || 'N/A',
//       utilized: false, // Will be overwritten with packageCoverages[0].utilized
//       healthCard: null,
//       status: 'Unknown',
//     }));

//     // Enrich
//     const withHealthCards = await Promise.all(
//       normalizedEmployees.map(async (employee) => {
//         try {
//           const healthCardResponse = await fetch(
//             `${USER_ENDPOINTS.COMPANY}/getHealthCardbyEmployeeId/${encodeURIComponent(employee.employeeId)}`,
//             { method: 'GET', headers: { 'Content-Type': 'application/json' } }
//           );
//           if (!healthCardResponse.ok) {
//             return { ...employee, healthCard: null, utilized: false, status: 'No Health Card' };
//           }
//           const healthCardData = await healthCardResponse.json();
//           const utilized = extractUtilizedFromHealthCard(healthCardData);
//           const cardStatus =
//             healthCardData?.status ||
//             healthCardData?.cardStatus ||
//             healthCardData?.healthCardStatus ||
//             'Active';
//           return {
//             ...employee,
//             healthCard: healthCardData,
//             utilized,
//             status: cardStatus,
//           };
//         } catch (e) {
//           console.error('Error fetching health card for', employee.employeeId, e);
//           return { ...employee, utilized: false, status: 'Error', healthCard: null };
//         }
//       })
//     );
//     return withHealthCards;
//   };

//   // Fetch all employees
//   const fetchEmployees = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch(`${USER_ENDPOINTS.EMPLOYEE}/getAllEmployees`, {
//         method: 'GET',
//         headers: { 'Content-Type': 'application/json' },
//       });
//       if (!response.ok) throw new Error('Failed to fetch employees');
//       const employeesData = await response.json();

//       const enriched = await normalizeAndEnrichEmployees(employeesData);
//       setEmployees(enriched);
//       setFilteredEmployees(enriched);
//     } catch (err) {
//       console.error('Error fetching employees:', err);
//       setEmployees([]);
//       setFilteredEmployees([]);
//       alert('Failed to fetch employees. Please try again later.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch filtered by utilization (calls same healthcard mapping logic)
//   const fetchUtilizedEmployees = async (utilized) => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         `${USER_ENDPOINTS.COMPANY}/getUtilizedEmployee/${utilized}`,
//         { method: 'GET', headers: { 'Content-Type': 'application/json' } }
//       );
//       if (!response.ok) throw new Error('Utilized API failed');
//       const data = await response.json();
//       const enriched = await normalizeAndEnrichEmployees(data);
//       setEmployees(enriched);
//       setFilteredEmployees(enriched);
//     } catch (err) {
//       console.error('Error fetching utilized employees:', err);
//       // Fallback: filter local cache
//       setFilteredEmployees(employees.filter(emp => emp.utilized === utilized));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilterChange = (event) => {
//     const filterType = event.target.value;
//     setFilter(filterType);
//     setSelectedEmployees([]); // Clear selection
//     if (filterType === 'all') {
//       fetchEmployees();
//     } else if (filterType === 'utilized') {
//       fetchUtilizedEmployees(true);
//     } else if (filterType === 'not-utilized') {
//       fetchUtilizedEmployees(false);
//     }
//   };

//   const handleSearch = (event) => {
//     const term = event.target.value.toLowerCase();
//     setSearchTerm(term);
//     if (!term) {
//       setFilteredEmployees(employees);
//       return;
//     }
//     const filtered = employees.filter(emp =>
//       (emp.employeeName && emp.employeeName.toLowerCase().includes(term)) ||
//       (emp.employeeId && emp.employeeId.toLowerCase().includes(term)) ||
//       (emp.department && emp.department.toLowerCase().includes(term)) ||
//       (emp.email && emp.email.toLowerCase().includes(term))
//     );
//     setFilteredEmployees(filtered);
//   };

//   const toggleEmployeeSelection = (employeeId) => {
//     setSelectedEmployees(prev =>
//       prev.includes(employeeId)
//         ? prev.filter(id => id !== employeeId)
//         : [...prev, employeeId]
//     );
//   };

//   const handleSelectAll = (event) => {
//     if (event.target.checked) {
//       const nonUtilized = filteredEmployees
//         .filter(emp => !emp.utilized)
//         .map(emp => emp.employeeId);
//       setSelectedEmployees(nonUtilized);
//     } else {
//       setSelectedEmployees([]);
//     }
//   };

//   const sendNotifications = async () => {
//     const nonUtilizedSelected = selectedEmployees.filter(id => {
//       const employee = employees.find(emp => emp.employeeId === id);
//       return employee && !employee.utilized;
//     });

//     if (nonUtilizedSelected.length === 0) {
//       alert('Please select employees who have not utilized their health cards.');
//       return;
//     }

//     try {
//       const response = await fetch('/api/notifications/send', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           employeeIds: nonUtilizedSelected,
//           type: 'health_card_utilization_reminder',
//           message: 'Please utilize your health card benefits for the current year.'
//         })
//       });
//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//       await response.json();
//       setNotificationSent(true);
//       setTimeout(() => setNotificationSent(false), 3000);
//       setSelectedEmployees([]);
//     } catch (error) {
//       console.error('Error sending notifications:', error);
//       alert('Failed to send notifications. Please try again later.');
//     }
//   };

//   useEffect(() => {
//     fetchEmployees();
//     // eslint-disable-next-line
//   }, []);

//   const utilizationStats = {
//     total: employees.length,
//     utilized: employees.filter(emp => emp.utilized).length,
//     notUtilized: employees.filter(emp => !emp.utilized).length
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       {/* Header */}
//       <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" component="h1" gutterBottom color='black'>
//           Yearly Health Card Verification
//         </Typography>
//         <Typography variant="body1" color="text.secondary">
//           Monitor and manage employee health card utilization
//         </Typography>
//       </Box>


//       {/* Controls */}
//       <Paper sx={{ p: 2, mb: 3 }}>
//         <Grid container spacing={2} alignItems="center">
//           <Grid item xs={12} md={6}>
//             <TextField
//               fullWidth
//               variant="outlined"
//               placeholder="Search by name, ID, or department..."
//               value={searchTerm}
//               onChange={handleSearch}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search />
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </Grid>
//           <Grid item xs={12} md={3}>
//             <FormControl fullWidth>
//               <InputLabel>Filter</InputLabel>
//               <Select
//                 value={filter}
//                 label="Filter"
//                 onChange={handleFilterChange}
//                 startAdornment={<FilterList sx={{ mr: 1 }} />}
//               >
//                 <MenuItem value="all">All Employees</MenuItem>
//                 <MenuItem value="utilized">Utilized Only</MenuItem>
//                 <MenuItem value="not-utilized">Not Utilized Only</MenuItem>
//               </Select>
//             </FormControl>
//           </Grid>
//           <Grid item xs={12} md={3}>
//             <Button
//               fullWidth
//               variant="contained"
//               color="warning"
//               startIcon={<Send />}
//               onClick={sendNotifications}
//               disabled={selectedEmployees.length === 0}
//               sx={{ py: 1.5 }}
//             >
//               Send Notifications ({selectedEmployees.length})
//             </Button>
//           </Grid>
//         </Grid>
//       </Paper>

//       {/* Notification Success Message */}
//       {notificationSent && (
//         <Alert severity="success" sx={{ mb: 3 }}>
//           Notifications sent successfully to selected employees!
//         </Alert>
//       )}

//       {/* Employee Table */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell padding="checkbox">
//                 <Checkbox
//                   indeterminate={
//                     selectedEmployees.length > 0 &&
//                     selectedEmployees.length < filteredEmployees.filter(emp => !emp.utilized).length
//                   }
//                   checked={
//                     filteredEmployees.filter(emp => !emp.utilized).length > 0 &&
//                     selectedEmployees.length === filteredEmployees.filter(emp => !emp.utilized).length
//                   }
//                   onChange={handleSelectAll}
//                 />
//               </TableCell>
//               <TableCell>Employee ID</TableCell>
//               <TableCell>Employee Name</TableCell>
//               <TableCell>Department</TableCell>
//               <TableCell>Email</TableCell>
//               <TableCell>Utilized</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center">
//                   <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
//                     <CircularProgress />
//                     <Typography sx={{ ml: 2 }}>Loading employees...</Typography>
//                   </Box>
//                 </TableCell>
//               </TableRow>
//             ) : filteredEmployees.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center">
//                   <Typography color="text.secondary" sx={{ py: 4 }}>
//                     {searchTerm ? "No employees found matching your search" : "No employees found"}
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filteredEmployees.map((employee) => (
//                 <TableRow key={employee.employeeId} hover>
//                   <TableCell padding="checkbox">
//                     <Checkbox
//                       checked={selectedEmployees.includes(employee.employeeId)}
//                       onChange={() => toggleEmployeeSelection(employee.employeeId)}
//                       disabled={employee.utilized}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <Typography variant="body2" fontWeight="medium">
//                       {employee.employeeId}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography variant="body2">
//                       {employee.employeeName}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography variant="body2" color="text.secondary">
//                       {employee.department}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Typography variant="body2" color="text.secondary">
//                       {employee.email}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Chip
//                       icon={employee.utilized ? <CheckCircle /> : <Cancel />}
//                       label={employee.utilized ? 'Yes' : 'No'}
//                       color={employee.utilized ? 'success' : 'error'}
//                       variant="outlined"
//                       size="small"
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <Chip
//                       label={employee.status}
//                       color={employee.status === 'Active' || employee.status === 'active' ? 'success'
//                         : employee.status === 'No Health Card' ? 'error' : 'default'}
//                       variant="outlined"
//                       size="small"
//                     />
//                   </TableCell>
//                   <TableCell>
//                     {/* Add any actions here if needed */}
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// };

// export default YearlyVerification;
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Checkbox,
  Chip,
  Alert,
  CircularProgress,
  InputAdornment,
  Fade,
  Slide,
  Zoom,
  Grow,
  Collapse,
  Avatar,
  IconButton,
  Tooltip,
  LinearProgress,
  Stack,
} from '@mui/material';
import {
  Search,
  FilterList,
  Send,
  People,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Cancel,
  HealthAndSafety,
  Notifications,
  Email,
  Dashboard,
  Person,
  Business,
  Refresh,
} from '@mui/icons-material';
import { USER_ENDPOINTS } from '../../mocks/API';

// Helper: get 'utilized' from packageCoverages[0].utilized
const extractUtilizedFromHealthCard = (healthCard) => {
  if (
    healthCard &&
    Array.isArray(healthCard.packageCoverages) &&
    healthCard.packageCoverages.length > 0
  ) {
    return !!healthCard.packageCoverages[0].utilized;
  }
  return false;
};

const YearlyVerification = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [notificationSent, setNotificationSent] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Normalize & enrich employees with healthcard info
  const normalizeAndEnrichEmployees = async (employeesData) => {
    // Normalize
    const normalizedEmployees = employeesData.map(emp => ({
      ...emp,
      employeeId: emp.id || emp._id || 'N/A',
      employeeName:
        emp.name ||
        emp.employeeName ||
        (emp.firstName ? emp.firstName + ' ' + (emp.lastName || '') : 'N/A'),
      department: emp.department || emp.dept || 'N/A',
      email: emp.email || emp.emailAddress || 'N/A',
      utilized: false, // Will be overwritten with packageCoverages[0].utilized
      healthCard: null,
      status: 'Unknown',
    }));

    // Enrich
    const withHealthCards = await Promise.all(
      normalizedEmployees.map(async (employee) => {
        try {
          const healthCardResponse = await fetch(
            `${USER_ENDPOINTS.COMPANY}/getHealthCardbyEmployeeId/${encodeURIComponent(employee.employeeId)}`,
            { method: 'GET', headers: { 'Content-Type': 'application/json' } }
          );
          if (!healthCardResponse.ok) {
            return { ...employee, healthCard: null, utilized: false, status: 'No Health Card' };
          }
          const healthCardData = await healthCardResponse.json();
          const utilized = extractUtilizedFromHealthCard(healthCardData);
          const cardStatus =
            healthCardData?.status ||
            healthCardData?.cardStatus ||
            healthCardData?.healthCardStatus ||
            'Active';
          return {
            ...employee,
            healthCard: healthCardData,
            utilized,
            status: cardStatus,
          };
        } catch (e) {
          console.error('Error fetching health card for', employee.employeeId, e);
          return { ...employee, utilized: false, status: 'Error', healthCard: null };
        }
      })
    );
    return withHealthCards;
  };

  // Fetch all employees
  const fetchEmployees = async () => {
    setLoading(true);
    setShowStats(false);
    try {
      const response = await fetch(`${USER_ENDPOINTS.EMPLOYEE}/getAllEmployees`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Failed to fetch employees');
      const employeesData = await response.json();

      const enriched = await normalizeAndEnrichEmployees(employeesData);
      setEmployees(enriched);
      setFilteredEmployees(enriched);
      setTimeout(() => setShowStats(true), 500);
    } catch (err) {
      console.error('Error fetching employees:', err);
      setEmployees([]);
      setFilteredEmployees([]);
      alert('Failed to fetch employees. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch filtered by utilization (calls same healthcard mapping logic)
  const fetchUtilizedEmployees = async (utilized) => {
    setLoading(true);
    setShowStats(false);
    try {
      const response = await fetch(
        `${USER_ENDPOINTS.COMPANY}/getUtilizedEmployee/${utilized}`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } }
      );
      if (!response.ok) throw new Error('Utilized API failed');
      const data = await response.json();
      const enriched = await normalizeAndEnrichEmployees(data);
      setEmployees(enriched);
      setFilteredEmployees(enriched);
      setTimeout(() => setShowStats(true), 500);
    } catch (err) {
      console.error('Error fetching utilized employees:', err);
      // Fallback: filter local cache
      setFilteredEmployees(employees.filter(emp => emp.utilized === utilized));
      setTimeout(() => setShowStats(true), 500);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (event) => {
    const filterType = event.target.value;
    setFilter(filterType);
    setSelectedEmployees([]); // Clear selection
    if (filterType === 'all') {
      fetchEmployees();
    } else if (filterType === 'utilized') {
      fetchUtilizedEmployees(true);
    } else if (filterType === 'not-utilized') {
      fetchUtilizedEmployees(false);
    }
  };

  const handleSearch = (event) => {
    const term = event.target.value.toLowerCase();
    setSearchTerm(term);
    if (!term) {
      setFilteredEmployees(employees);
      return;
    }
    const filtered = employees.filter(emp =>
      (emp.employeeName && emp.employeeName.toLowerCase().includes(term)) ||
      (emp.employeeId && emp.employeeId.toLowerCase().includes(term)) ||
      (emp.department && emp.department.toLowerCase().includes(term)) ||
      (emp.email && emp.email.toLowerCase().includes(term))
    );
    setFilteredEmployees(filtered);
  };

  const toggleEmployeeSelection = (employeeId) => {
    setSelectedEmployees(prev =>
      prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      const nonUtilized = filteredEmployees
        .filter(emp => !emp.utilized)
        .map(emp => emp.employeeId);
      setSelectedEmployees(nonUtilized);
    } else {
      setSelectedEmployees([]);
    }
  };

  const sendNotifications = async () => {
    const nonUtilizedSelected = selectedEmployees.filter(id => {
      const employee = employees.find(emp => emp.employeeId === id);
      return employee && !employee.utilized;
    });

    if (nonUtilizedSelected.length === 0) {
      alert('Please select employees who have not utilized their health cards.');
      return;
    }

    try {
      const response = await fetch('/api/notifications/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeIds: nonUtilizedSelected,
          type: 'health_card_utilization_reminder',
          message: 'Please utilize your health card benefits for the current year.'
        })
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      await response.json();
      setNotificationSent(true);
      setTimeout(() => setNotificationSent(false), 3000);
      setSelectedEmployees([]);
    } catch (error) {
      console.error('Error sending notifications:', error);
      alert('Failed to send notifications. Please try again later.');
    }
  };

  useEffect(() => {
    fetchEmployees();
    // eslint-disable-next-line
  }, []);

  const utilizationStats = {
    total: employees.length,
    utilized: employees.filter(emp => emp.utilized).length,
    notUtilized: employees.filter(emp => !emp.utilized).length
  };

  const utilizationPercentage = utilizationStats.total > 0 
    ? (utilizationStats.utilized / utilizationStats.total) * 100 
    : 0;

  return (
    <Box sx={{ 
      p: 3, 
      background: 'linear-gradient(135deg, #eac966ff 0%, #b89445ff 100%)',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <Fade in timeout={800}>
        <Paper 
          elevation={8} 
          sx={{ 
            p: 4, 
            mb: 4, 
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Zoom in timeout={1000}>
              <Avatar sx={{ 
                bgcolor: 'primary.main', 
                mr: 2, 
                width: 60, 
                height: 56,
                boxShadow: '0 8px 16px rgba(63,81,181,0.3)'
              }}>
                <HealthAndSafety fontSize="large" />
              </Avatar>
            </Zoom>
            <Box>
              <Typography 
                variant="h4" 
                component="h1" 
                gutterBottom 
                sx={{ 
                  color: 'primary.main',
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #b7832aff, #b08927ff)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Yearly Health Card Verification
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
                Monitor and manage employee health card utilization
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Fade>

      
      {/* Controls */}
      <Slide direction="up" in timeout={600}>
        <Paper 
          elevation={8} 
          sx={{ 
            p: 3, 
            mb: 3, 
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={5}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search by name, ID, or department..."
                value={searchTerm}
                onChange={handleSearch}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      boxShadow: '0 4px 12px rgba(63,81,181,0.15)'
                    },
                    '&.Mui-focused': {
                      boxShadow: '0 4px 12px rgba(63,81,181,0.25)'
                    }
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="primary" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Filter</InputLabel>
                <Select
                  value={filter}
                  label="Filter"
                  onChange={handleFilterChange}
                  sx={{
                    borderRadius: 2,
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      boxShadow: '0 4px 12px rgba(63,81,181,0.15)'
                    }
                  }}
                  startAdornment={<FilterList sx={{ mr: 1, color: 'primary.main' }} />}
                >
                  <MenuItem value="all">All Employees</MenuItem>
                  <MenuItem value="utilized">Utilized Only</MenuItem>
                  <MenuItem value="not-utilized">Not Utilized Only</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={fetchEmployees}
                  disabled={loading}
                  sx={{
                    bgcolor: 'primary.main',
                    color: 'white',
                    width: 56,
                    height: 56,
                    boxShadow: '0 4px 12px rgba(63,81,181,0.3)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                      transform: 'rotate(180deg)',
                      boxShadow: '0 6px 16px rgba(63,81,181,0.4)'
                    }
                  }}
                >
                  <Refresh />
                </IconButton>
              </Tooltip>
            </Grid>
            
           
          </Grid>
        </Paper>
      </Slide>

      {/* Employee Table */}
      <Fade in timeout={1000}>
        <Paper 
          elevation={8} 
          sx={{ 
            borderRadius: 3,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
          }}
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ 
                  background: 'linear-gradient(135deg, #efc55cff 0%, #c98a16ff 100%)',
                  '& .MuiTableCell-head': {
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1rem'
                  }
                }}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      indeterminate={
                        selectedEmployees.length > 0 &&
                        selectedEmployees.length < filteredEmployees.filter(emp => !emp.utilized).length
                      }
                      checked={
                        filteredEmployees.filter(emp => !emp.utilized).length > 0 &&
                        selectedEmployees.length === filteredEmployees.filter(emp => !emp.utilized).length
                      }
                      onChange={handleSelectAll}
                      sx={{ color: 'white' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Dashboard fontSize="small" />
                      <span>Employee ID</span>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Person fontSize="small" />
                      <span>Employee Name</span>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Business fontSize="small" />
                      <span>Department</span>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Email fontSize="small" />
                      <span>Email</span>
                    </Stack>
                  </TableCell>
                  <TableCell>Utilized</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 6 }}>
                        <CircularProgress size={48} thickness={4} />
                        <Typography sx={{ ml: 3, fontSize: '1.1rem', fontWeight: 500 }}>
                          Loading employees...
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : filteredEmployees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      <Box sx={{ py: 6 }}>
                        <People sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                        <Typography color="text.secondary" variant="h6" sx={{ fontWeight: 500 }}>
                          {searchTerm ? "No employees found matching your search" : "No employees found"}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredEmployees.map((employee, index) => (
                    <Grow
                      in
                      timeout={300 + index * 100}
                      key={employee.employeeId}
                    >
                      <TableRow 
                        hover
                        sx={{
                          transition: 'all 0.3s ease-in-out',
                          '&:hover': {
                            backgroundColor: 'rgba(63,81,181,0.04)',
                            transform: 'scale(1.001)'
                          }
                        }}
                      >
                        <TableCell padding="checkbox">
                          <Checkbox
                            checked={selectedEmployees.includes(employee.employeeId)}
                            onChange={() => toggleEmployeeSelection(employee.employeeId)}
                            disabled={employee.utilized}
                            sx={{
                              transition: 'all 0.2s ease-in-out',
                              '&:hover': {
                                transform: 'scale(1.1)'
                              }
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body1" fontWeight="600" color="primary.main">
                            {employee.employeeId}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar 
                              sx={{ 
                                width: 32, 
                                height: 32, 
                                mr: 2, 
                                bgcolor: 'primary.main',
                                fontSize: '0.875rem',
                                fontWeight: 600
                              }}
                            >
                              {employee.employeeName?.charAt(0)?.toUpperCase() || 'N'}
                            </Avatar>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                              {employee.employeeName}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                            {employee.department}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {employee.email}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Zoom in timeout={500}>
                            <Chip
                              icon={employee.utilized ? <CheckCircle /> : <Cancel />}
                              label={employee.utilized ? 'Yes' : 'No'}
                              color={employee.utilized ? 'success' : 'error'}
                              variant="outlined"
                              size="medium"
                              sx={{
                                fontWeight: 600,
                                transition: 'all 0.3s ease-in-out',
                                '&:hover': {
                                  transform: 'scale(1.05)',
                                  boxShadow: employee.utilized 
                                    ? '0 4px 12px rgba(76,175,80,0.3)'
                                    : '0 4px 12px rgba(244,67,54,0.3)'
                                }
                              }}
                            />
                          </Zoom>
                        </TableCell>
                        <TableCell>
                          <Zoom in timeout={700}>
                            <Chip
                              label={employee.status}
                              color={employee.status === 'Active' || employee.status === 'active' ? 'success'
                                : employee.status === 'No Health Card' ? 'error' : 'default'}
                              variant="outlined"
                              size="medium"
                              sx={{
                                fontWeight: 600,
                                transition: 'all 0.3s ease-in-out',
                                '&:hover': {
                                  transform: 'scale(1.05)'
                                }
                              }}
                            />
                          </Zoom>
                        </TableCell>
                        <TableCell>
                          {/* Add any actions here if needed */}
                        </TableCell>
                      </TableRow>
                    </Grow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Fade>
    </Box>
  );
};

export default YearlyVerification;