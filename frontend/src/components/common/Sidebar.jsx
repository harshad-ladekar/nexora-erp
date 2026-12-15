
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from '@mui/material';

import {
  DashboardOutlined,
  PeopleAltOutlined,
  Inventory2Outlined,
  PointOfSaleOutlined,
  ShoppingCartOutlined,
  WarehouseOutlined,
  LocalShippingOutlined,
  AssessmentOutlined,
  SettingsOutlined,
} from '@mui/icons-material';

import { NavLink } from 'react-router-dom';

const drawerWidth = 245;

const menuGroups = [
  {
    heading: 'WORKSPACE',
    items: [
      { title: 'Dashboard', path: '/dashboard', icon: <DashboardOutlined /> },
    ],
  },
  {
    heading: 'MANAGEMENT',
    items: [
      { title: 'Customers', path: '/customers', icon: <PeopleAltOutlined /> },
      { title: 'Products', path: '/products', icon: <Inventory2Outlined /> },
      { title: 'Sales', path: '/sales', icon: <PointOfSaleOutlined /> },
      { title: 'Purchases', path: '/purchases', icon: <ShoppingCartOutlined /> },
      { title: 'Inventory', path: '/inventory', icon: <WarehouseOutlined /> },
      { title: 'Suppliers', path: '/suppliers', icon: <LocalShippingOutlined /> },
    ],
  },
  {
    heading: 'ANALYTICS',
    items: [
      { title: 'Reports', path: '/reports', icon: <AssessmentOutlined /> },
    ],
  },
];

function Sidebar({ mobileOpen, onClose, variant = 'permanent' }) {
  const isPermanent = variant === 'permanent';

  return (
    <Drawer
      variant={variant}
      open={isPermanent || mobileOpen}
      onClose={onClose}
      sx={{
        width: isPermanent ? drawerWidth : 'auto',
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          position: isPermanent ? 'relative' : 'fixed',
          height: '100vh',
          borderRight: '1px solid #E8EBEF',
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ px: 3, py: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '9px',
              backgroundColor: '#16845B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            N
          </Box>

          <Box>
            <Typography fontSize={19} fontWeight={800} color="#202938">
              NEXORA
            </Typography>
            <Typography fontSize={10} color="#89929E" letterSpacing={1.2}>
              ENTERPRISE ERP
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: '#EDF0F2' }} />

        <Box sx={{ flexGrow: 1, py: 2, overflowY: 'auto' }}>
          {menuGroups.map((group) => (
            <Box key={group.heading} sx={{ mb: 2 }}>
              <Typography
                sx={{
                  px: 3,
                  py: 1,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 1.1,
                  color: '#9AA3AE',
                }}
              >
                {group.heading}
              </Typography>

              <List disablePadding sx={{ px: 1.5 }}>
                {group.items.map((item) => (
                  <ListItemButton
                    key={item.path}
                    component={NavLink}
                    to={item.path}
                    onClick={onClose}
                    sx={{
                      minHeight: 42,
                      borderRadius: '6px',
                      mb: 0.5,
                      px: 1.5,
                      color: '#667085',
                      '& .MuiListItemIcon-root': {
                        color: 'inherit',
                        minWidth: 36,
                      },
                      '& .MuiSvgIcon-root': {
                        fontSize: 20,
                      },
                      '&.active': {
                        backgroundColor: '#EAF5EF',
                        color: '#16845B',
                        fontWeight: 700,
                      },
                      '&:hover': {
                        backgroundColor: '#F5F7F8',
                      },
                    }}
                  >
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText
                      primary={item.title}
                      primaryTypographyProps={{
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    />
                  </ListItemButton>
                ))}
              </List>
            </Box>
          ))}
        </Box>

        <Divider sx={{ borderColor: '#EDF0F2' }} />

        <List sx={{ px: 1.5, py: 1 }}>
          <ListItemButton
            component={NavLink}
            to="/settings"
            onClick={onClose}
            sx={{
              borderRadius: '6px',
              minHeight: 42,
              color: '#667085',
              '& .MuiListItemIcon-root': {
                color: 'inherit',
                minWidth: 36,
              },
              '&.active': {
                backgroundColor: '#EAF5EF',
                color: '#16845B',
              },
            }}
          >
            <ListItemIcon><SettingsOutlined /></ListItemIcon>
            <ListItemText
              primary="Settings"
              primaryTypographyProps={{ fontSize: 13, fontWeight: 600 }}
            />
          </ListItemButton>
        </List>

        <Box sx={{ px: 2.5, py: 2 }}>
          <Typography fontSize={11} color="#98A1AC">
            Nexora ERP · Version 1.0.0
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}

export default Sidebar;
