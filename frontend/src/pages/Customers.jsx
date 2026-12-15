
import { useEffect, useMemo, useState } from 'react';

import {
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  InputAdornment,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Alert,
  Avatar,
  Grid,
} from '@mui/material';

import {
  Add,
  Search,
  Refresh,
  PeopleAltOutlined,
  PersonOutlined,
  PersonOffOutlined,
  LocationOnOutlined,
} from '@mui/icons-material';

import { getCustomers } from '../services/customerService';
import CustomerDialog from '../components/common/CustomerDialog';

const GREEN = '#16845B';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getCustomers();

      const customerList = Array.isArray(data)
        ? data
        : Array.isArray(data?.content)
          ? data.content
          : [];

      setCustomers(customerList);
    } catch (err) {
      console.error('Customer fetch error:', err);
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to load customers.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const value = search.toLowerCase().trim();

    return customers.filter((customer) =>
      [
        customer.customerCode,
        customer.name,
        customer.email,
        customer.phone,
        customer.city,
        customer.state,
      ].some((field) =>
        String(field ?? '').toLowerCase().includes(value)
      )
    );
  }, [customers, search]);

  const activeCount = customers.filter(
    (customer) => customer.active
  ).length;

  const inactiveCount = customers.length - activeCount;

  const summaryCards = [
    {
      title: 'Total Customers',
      value: customers.length,
      icon: <PeopleAltOutlined />,
      color: '#16845B',
      background: '#E8F5EF',
    },
    {
      title: 'Active Customers',
      value: activeCount,
      icon: <PersonOutlined />,
      color: '#2563EB',
      background: '#EFF6FF',
    },
    {
      title: 'Inactive Customers',
      value: inactiveCount,
      icon: <PersonOffOutlined />,
      color: '#D97706',
      background: '#FFF7ED',
    },
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', minWidth: 0 }}>

      {/* Header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3, width: '100%' }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} color="#202938">
            Customers
          </Typography>

          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Manage and monitor your business customers.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchCustomers}
            disabled={loading}
            sx={{ textTransform: 'none', borderRadius: 2 }}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setDialogOpen(true)}
            sx={{
              backgroundColor: GREEN,
              textTransform: 'none',
              borderRadius: 2,
              boxShadow: 'none',
              '&:hover': { backgroundColor: '#116B49', boxShadow: 'none' },
            }}
          >
            Add Customer
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3, width: '100%' }}>
        {summaryCards.map((item) => (
          <Grid item xs={12} sm={4} key={item.title}>
            <Card
              elevation={0}
              sx={{
                p: 2.5,
                height: '100%',
                border: '1px solid #E8EAED',
                borderRadius: 2.5,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: item.background,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </Avatar>

                <Box>
                  <Typography variant="body2" color="text.secondary">
                    {item.title}
                  </Typography>

                  <Typography variant="h5" fontWeight={700} color="#202938">
                    {item.value}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Customer Table */}
      <Card
        elevation={0}
        sx={{
          width: '100%',
          minWidth: 0,
          border: '1px solid #E8EAED',
          borderRadius: 2.5,
          overflow: 'hidden',
        }}
      >
        {/* Table Toolbar */}
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography fontWeight={700} color="#202938">
              Customer List
            </Typography>
            <Typography variant="caption" color="text.secondary">
              View and search all registered customers.
            </Typography>
          </Box>

          <TextField
            size="small"
            placeholder="Search customers..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{
              width: { xs: '100%', sm: 320 },
              '& .MuiOutlinedInput-root': { borderRadius: 2 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" p={6}>
            <CircularProgress sx={{ color: GREEN }} />
          </Box>
        ) : (
          <TableContainer sx={{ width: '100%' }}>
            <Table sx={{ minWidth: 850 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#F8FAFC' }}>
                  {[
                    'Customer',
                    'Customer Code',
                    'Email',
                    'Phone',
                    'Location',
                    'Status',
                  ].map((heading) => (
                    <TableCell
                      key={heading}
                      sx={{
                        fontWeight: 700,
                        color: '#64748B',
                        whiteSpace: 'nowrap',
                        py: 2,
                      }}
                    >
                      {heading}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <TableRow key={customer.id} hover>
                      <TableCell sx={{ py: 2 }}>
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                          <Avatar
                            sx={{
                              width: 36,
                              height: 36,
                              bgcolor: '#E8F5EF',
                              color: GREEN,
                              fontSize: 14,
                              fontWeight: 700,
                            }}
                          >
                            {(customer.name || 'C').charAt(0).toUpperCase()}
                          </Avatar>

                          <Typography fontWeight={600} variant="body2">
                            {customer.name || '-'}
                          </Typography>
                        </Stack>
                      </TableCell>

                      <TableCell>{customer.customerCode || '-'}</TableCell>
                      <TableCell>{customer.email || '-'}</TableCell>
                      <TableCell>{customer.phone || '-'}</TableCell>

                      <TableCell>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <LocationOnOutlined
                            sx={{ fontSize: 17, color: 'text.secondary' }}
                          />
                          <Typography variant="body2">
                            {customer.city || '-'}
                          </Typography>
                        </Stack>
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={customer.active ? 'Active' : 'Inactive'}
                          color={customer.active ? 'success' : 'default'}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">
                        {search
                          ? 'No matching customers found.'
                          : 'No customers available yet.'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Box
          sx={{
            px: 2,
            py: 1.5,
            borderTop: '1px solid #E8EAED',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Showing {filteredCustomers.length} of {customers.length} customers
          </Typography>
        </Box>
      </Card>

      <CustomerDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSuccess={fetchCustomers}
      />
    </Box>
  );
}

export default Customers;
