
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Snackbar,
} from '@mui/material';

import {
  EmailOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  DashboardRounded,
  Inventory2Outlined,
  PeopleAltOutlined,
  TrendingUpRounded,
} from '@mui/icons-material';

import { loginUser } from '../services/authService';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const features = [
    { icon: <DashboardRounded />, title: 'Dashboard' },
    { icon: <PeopleAltOutlined />, title: 'Customers' },
    { icon: <Inventory2Outlined />, title: 'Inventory' },
    { icon: <TrendingUpRounded />, title: 'Reports' },
  ];

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const response = await loginUser(email, password);

      localStorage.setItem('token', response.token);

      setSuccessMessage(
        'Login successful! Welcome to Nexora ERP.'
      );

      setSuccess(true);

      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Invalid email or password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#F4F6FA',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, md: 4 },
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 1050,
          minHeight: 610,
          display: 'flex',
          overflow: 'hidden',
          borderRadius: 3,
          border: '1px solid #E8ECF2',
          boxShadow: '0 12px 45px rgba(23,43,77,0.08)',
        }}
      >
        {/* LEFT BRAND PANEL */}

        <Box
          sx={{
            width: '48%',
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 5,
            color: '#FFFFFF',
            background:
              'linear-gradient(150deg, #172B4D 0%, #234C82 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              width: 320,
              height: 320,
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '50%',
              right: -120,
              top: 150,
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              width: 230,
              height: 230,
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '50%',
              right: -75,
              top: 195,
            }}
          />

          <Box position="relative" zIndex={1}>
            <Typography variant="h4" fontWeight={800}>
              Nexora
              <span style={{ color: '#60A5FA' }}>.</span>
            </Typography>

            <Typography
              fontSize={11}
              letterSpacing={2}
              color="#B9CBE2"
              mt={0.5}
            >
              BUSINESS MANAGEMENT SYSTEM
            </Typography>
          </Box>

          <Box position="relative" zIndex={1}>
            <Typography
              variant="h3"
              fontWeight={700}
              lineHeight={1.25}
              mb={2}
            >
              Everything your business needs.
            </Typography>

            <Typography
              color="#CBD5E1"
              lineHeight={1.8}
              fontSize={14}
              mb={4}
            >
              Manage your business operations from one
              centralized workspace.
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 2,
              }}
            >
              {features.map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    p: 1.8,
                    borderRadius: 2,
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {item.icon}

                  <Typography fontSize={13} fontWeight={500}>
                    {item.title}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Typography
            fontSize={12}
            color="#9FB3CD"
            position="relative"
          >
            © 2026 Nexora ERP. All rights reserved.
          </Typography>
        </Box>

        {/* RIGHT LOGIN PANEL */}

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: { xs: 3, sm: 5, md: 6 },
            background: '#FFFFFF',
          }}
        >
          <Box width="100%" maxWidth={370}>
            <Box mb={4}>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  display: { xs: 'flex', md: 'none' },
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#EAF1FF',
                  color: '#2563EB',
                  borderRadius: 2,
                  mb: 2,
                }}
              >
                <DashboardRounded />
              </Box>

              <Typography
                variant="h4"
                fontWeight={700}
                color="#172B4D"
                mb={1}
              >
                Welcome back
              </Typography>

              <Typography color="#718096" fontSize={14}>
                Sign in to access your Nexora workspace.
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleLogin}>
              <Typography fontSize={13} fontWeight={600} mb={1}>
                Email Address
              </Typography>

              <TextField
                fullWidth
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading || success}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    background: '#FAFBFD',
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography
                fontSize={13}
                fontWeight={600}
                mt={2.5}
                mb={1}
              >
                Password
              </Typography>

              <TextField
                fullWidth
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading || success}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    background: '#FAFBFD',
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        edge="end"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword
                          ? <VisibilityOffOutlined />
                          : <VisibilityOutlined />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={loading || success}
                sx={{
                  mt: 3.5,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: 15,
                  fontWeight: 600,
                  background: '#2563EB',
                  boxShadow: 'none',
                  '&:hover': {
                    background: '#1D4ED8',
                    boxShadow: 'none',
                  },
                }}
              >
                {loading
                  ? 'Verifying credentials...'
                  : success
                    ? 'Login Successful'
                    : 'Sign In'}
              </Button>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Typography
              textAlign="center"
              color="#8492A6"
              fontSize={12}
            >
              Secure business workspace · Nexora ERP
            </Typography>
          </Box>
        </Box>
      </Card>

      {/* SUCCESS NOTIFICATION */}

      <Snackbar
        open={success}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{ mt: 2, mr: 2 }}
      >
        <Alert
          severity="success"
          variant="filled"
          sx={{
            width: '100%',
            borderRadius: 2,
            fontWeight: 500,
          }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Login;
