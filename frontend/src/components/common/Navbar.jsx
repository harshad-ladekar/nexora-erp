
import { useState } from 'react';

import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Avatar,
  Typography,
  Badge,
  useMediaQuery,
  useTheme,
  Breadcrumbs,
  Menu,
  MenuItem,
  Divider
} from '@mui/material';

import {
  MenuOutlined,
  SearchOutlined,
  NotificationsNoneOutlined,
  KeyboardArrowDown,
  HomeOutlined
} from '@mui/icons-material';

import { useLocation, Link } from 'react-router-dom';

const pageNames = {
  dashboard: 'Dashboard',
  customers: 'Customers',
  products: 'Products',
  sales: 'Sales',
  purchases: 'Purchases',
  inventory: 'Inventory',
  suppliers: 'Suppliers',
  reports: 'Reports',
  settings: 'Settings'
};

function Navbar({ onMenuClick }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  const [anchorEl, setAnchorEl] = useState(null);

  const currentPage =
    pageNames[location.pathname.split('/')[1]] || 'Dashboard';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: '#FFFFFF',
        color: '#202938',
        borderBottom: '1px solid #E8EBEF',
        zIndex: theme.zIndex.drawer - 1
      }}
    >
      <Toolbar
        sx={{
          minHeight: '70px !important',
          px: { xs: 2, md: 3 },
          gap: 2
        }}
      >

        {/* Mobile Menu */}
        {isMobile && (
          <IconButton onClick={onMenuClick}>
            <MenuOutlined />
          </IconButton>
        )}

        {/* Breadcrumb */}
        <Breadcrumbs separator="/" sx={{ flexGrow: 1 }}>
          <Link
            to="/dashboard"
            style={{
              display: 'flex',
              alignItems: 'center',
              color: '#98A2B3',
              textDecoration: 'none'
            }}
          >
            <HomeOutlined fontSize="small" />
          </Link>

          <Typography
            fontSize={14}
            fontWeight={600}
            color="#202938"
          >
            {currentPage}
          </Typography>
        </Breadcrumbs>

        {/* Search */}
        {!isMobile && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#F7F8FA',
              border: '1px solid #EAECF0',
              borderRadius: '6px',
              px: 1.5,
              width: 250,
              height: 38
            }}
          >
            <SearchOutlined sx={{ color: '#98A2B3', fontSize: 20 }} />

            <InputBase
              placeholder="Search..."
              sx={{
                ml: 1,
                flex: 1,
                fontSize: 13
              }}
            />
          </Box>
        )}

        {/* Notifications */}
        <IconButton>
          <Badge badgeContent={3} color="success">
            <NotificationsNoneOutlined sx={{ fontSize: 22 }} />
          </Badge>
        </IconButton>

        <Divider orientation="vertical" flexItem sx={{ my: 2 }} />

        {/* Profile */}
        <Box
          onClick={(event) => setAnchorEl(event.currentTarget)}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            cursor: 'pointer'
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              backgroundColor: '#EAF5EF',
              color: '#16845B',
              fontSize: 13,
              fontWeight: 700
            }}
          >
            AD
          </Avatar>

          {!isMobile && (
            <>
              <Box>
                <Typography fontSize={12} fontWeight={700}>
                  Admin User
                </Typography>
                <Typography fontSize={10} color="#98A2B3">
                  Administrator
                </Typography>
              </Box>

              <KeyboardArrowDown sx={{ color: '#98A2B3' }} />
            </>
          )}
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>
            My Profile
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            Account Settings
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setAnchorEl(null)}>
            Logout
          </MenuItem>
        </Menu>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
