import React, { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  useTheme,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CloseIcon from "@mui/icons-material/Close";

// const HEADER_BG = "#FFFFFF"; // White background
// const ACCENT_COLOR = "#FFD700"; // Yellow accent
// const TEXT_PRIMARY = "#000000"; // Black text
// const TEXT_SECONDARY = "#666666"; // Gray text
// const BORDER_COLOR = "#E0E0E0"; // Light gray border
const HEADER_BG = "#FEFCE8";        // Very light yellow background
const ACCENT_COLOR = "#EAB308";     // Golden yellow accent
const TEXT_PRIMARY = "#1C1917";     // Dark brown text
const TEXT_SECONDARY = "#78716C";   // Medium brown text
const BORDER_COLOR = "#FEF3C7"; 

const AppTitle = ({ user, onLogout }) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleProfileOpen = () => {
    setProfileOpen(true);
    handleMenuClose();
  };
  const handleProfileClose = () => setProfileOpen(false);
  const handleLogout = () => {
    handleMenuClose();
    onLogout();
  };

  const initial =
    user?.name?.[0]?.toUpperCase() ||
    user?.fullName?.[0]?.toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    null;

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          bgcolor: HEADER_BG,
          minHeight: 90,
          width: "96%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, sm: 3, md: 4 },
          py: 2,
          borderBottom: `1px solid ${BORDER_COLOR}`,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        {/* Left Side - Logo and Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Logo Circle */}
          <Avatar
            sx={{
              bgcolor: ACCENT_COLOR,
              color: TEXT_PRIMARY,
              width: 48,
              height: 48,
              fontWeight: "bold",
              fontSize: 20,
              border: `2px solid ${ACCENT_COLOR}`,
            }}
          >
            We
          </Avatar>
          
          {/* Title and Subtitle */}
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 1000,
                color: TEXT_PRIMARY,
                lineHeight: 2,
                mb:0.5,
                fontSize:{ md: "3.25rem" },
                minHeight:30
              }}
            >
                WeSuccess
            </Typography>
          </Box>
        </Box>

        {/* Right Side - User Info */}
        <Box sx={{ 
          display: "flex", 
          alignItems: "center", 
          gap: { xs: 1, sm: 2 },
          flexShrink: 0,
          minWidth: 0,
        }}>
          {/* User Info Text */}
          <Box sx={{ 
            textAlign: "right", 
            display: { xs: "none", md: "block" },
            minWidth: 0,
            maxWidth: 200,
          }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: TEXT_PRIMARY,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                fontSize:{md : "1.5rem"},
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
                {user?.name || user?.fullName || "System User"} 
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: TEXT_PRIMARY,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.role || "User"}
            </Typography>
          </Box>

          {/* Avatar */}
          <IconButton
            onClick={handleMenuOpen}
            size="large"
            sx={{
              bgcolor: "#6366F1",
              color: HEADER_BG,
              "&:hover": { bgcolor: "#5B5CF6" },
              borderRadius: "50%",
              width: 54,
              height: 54,
              flexShrink: 0,
            }}
            aria-label="profile menu"
          >
            <Avatar
              sx={{
                bgcolor: "transparent",
                color: HEADER_BG,
                width: 80,
                height: 80,
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              {initial || <PersonIcon />}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                bgcolor: HEADER_BG,
                color: TEXT_PRIMARY,
                minWidth: 180,
                border: `1px solid ${BORDER_COLOR}`,
                borderRadius: 2,
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                mt: 1,
              },
            }}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem 
              onClick={handleProfileOpen}
              sx={{
                py: 1.5,
                "&:hover": {
                  bgcolor: "#F8F9FA",
                },
              }}
            >
              View Profile
            </MenuItem>
            <MenuItem
              onClick={handleLogout}
              sx={{ 
                py: 1.5,
                color: "#EF4444",
                "&:hover": {
                  bgcolor: "#FEF2F2",
                  color: "#DC2626",
                },
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Profile Dialog */}
      <Dialog
        open={profileOpen}
        onClose={handleProfileClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: HEADER_BG,
            color: TEXT_PRIMARY,
            borderRadius: 3,
            p: 0,
            position: "relative",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          },
        }}
      >
        <DialogTitle
          sx={{ 
            fontWeight: 600, 
            textAlign: "center", 
            position: "relative",
            color: TEXT_PRIMARY,
            py: 3,
            borderBottom: `1px solid ${BORDER_COLOR}`,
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
              "&:hover": {
                bgcolor: "#F3F4F6",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", py: 4, px: 4 }}>
          <Avatar
            sx={{
              bgcolor: "#6366F1",
              color: HEADER_BG,
              width: 72,
              height: 72,
              mx: "auto",
              mb: 3,
              fontWeight: "bold",
              fontSize: 28,
            }}
          >
            {initial || <PersonIcon />}
          </Avatar>
          <Typography variant="h6" gutterBottom sx={{ color: TEXT_PRIMARY, fontWeight: 600 }}>
            {user?.name || user?.fullName || "N/A"}
          </Typography>
          <Typography variant="body2" sx={{ color: TEXT_SECONDARY, mb: 1 }} gutterBottom>
            Email: {user?.email || "N/A"}
          </Typography>
          <Typography variant="body2" sx={{ color: TEXT_SECONDARY, mb: 1 }} gutterBottom>
            Role: {user?.role || "N/A"}
          </Typography>
          <Typography variant="body2" sx={{ color: TEXT_SECONDARY }}>
            ID: {user?._id || "N/A"}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 4 }}>
          <Button
            variant="contained"
            onClick={handleProfileClose}
            sx={{ 
              minWidth: 120,
              bgcolor: ACCENT_COLOR,
              color: TEXT_PRIMARY,
              fontWeight: 600,
              py: 1.5,
              px: 4,
              borderRadius: 2,
              "&:hover": {
                bgcolor: "#FFC107",
              },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AppTitle;