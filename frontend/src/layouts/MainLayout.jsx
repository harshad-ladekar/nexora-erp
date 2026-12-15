
import { useState } from 'react';

import {
  Box,
  Toolbar,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import { Outlet } from 'react-router-dom';

import Sidebar from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';

function MainLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMenuClick = () => {
    setMobileOpen((previous) => !previous);
  };

  const handleClose = () => {
    setMobileOpen(false);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Sidebar */}
      <Sidebar
        variant={isMobile ? 'temporary' : 'permanent'}
        mobileOpen={mobileOpen}
        onClose={handleClose}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: 0,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Navbar */}
        <Navbar onMenuClick={handleMenuClick} />

        <Toolbar />

        {/* Workspace */}
        <Box
          sx={{
            flexGrow: 1,
            width: '100%',
            minWidth: 0,
            boxSizing: 'border-box',
            backgroundColor: '#F5F6F8',
            px: {
              xs: 1.5,
              sm: 2,
              md: 2.5,
            },
            py: {
              xs: 2,
              sm: 2.5,
              md: 3,
            },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default MainLayout;
