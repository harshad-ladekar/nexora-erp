
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Avatar,
  Stack,
  Chip,
} from '@mui/material';

import {
  PeopleAltOutlined,
  Inventory2Outlined,
  ShoppingCartOutlined,
  CurrencyRupeeOutlined,
  ArrowUpward,
  ArrowForward,
} from '@mui/icons-material';

const stats = [
  {
    title: 'Total Customers',
    value: '1,248',
    change: '+12.5%',
    icon: <PeopleAltOutlined />,
    color: '#16845B',
    bg: '#E8F5EF',
  },
  {
    title: 'Total Products',
    value: '856',
    change: '+8.2%',
    icon: <Inventory2Outlined />,
    color: '#3478C8',
    bg: '#EAF2FC',
  },
  {
    title: 'Total Sales',
    value: '₹2,45,800',
    change: '+15.3%',
    icon: <ShoppingCartOutlined />,
    color: '#C58A27',
    bg: '#FBF3E5',
  },
  {
    title: 'Total Revenue',
    value: '₹8,42,500',
    change: '+10.8%',
    icon: <CurrencyRupeeOutlined />,
    color: '#8056B5',
    bg: '#F1EBF8',
  },
];

const transactions = [
  { id: '#INV-1024', customer: 'Rahul Sharma', date: '09 Dec 2026', amount: '₹12,500', status: 'Paid' },
  { id: '#INV-1023', customer: 'Priya Enterprises', date: '08 Dec 2026', amount: '₹8,400', status: 'Pending' },
  { id: '#INV-1022', customer: 'Amit Traders', date: '08 Dec 2026', amount: '₹15,200', status: 'Paid' },
  { id: '#INV-1021', customer: 'Shree Industries', date: '07 Dec 2026', amount: '₹6,800', status: 'Overdue' },
];

function Dashboard() {
  return (
    <Box>
      {/* Page Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} color="#202938">
            Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Welcome back! Here's what's happening in your business.
          </Typography>
        </Box>

        <Button
          variant="contained"
          sx={{
            backgroundColor: '#16845B',
            textTransform: 'none',
            borderRadius: 2,
            px: 2.5,
            '&:hover': { backgroundColor: '#116B49' },
          }}
        >
          + Create Invoice
        </Button>
      </Box>

      {/* Statistics */}
      <Grid container spacing={2.5}>
        {stats.map((item) => (
          <Grid item xs={12} sm={6} lg={3} key={item.title}>
            <Card
              elevation={0}
              sx={{
                border: '1px solid #E8EAED',
                borderRadius: 2.5,
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography color="text.secondary" variant="body2">
                    {item.title}
                  </Typography>
                  <Avatar sx={{ bgcolor: item.bg, color: item.color, width: 42, height: 42 }}>
                    {item.icon}
                  </Avatar>
                </Stack>

                <Typography variant="h5" fontWeight={700} mt={2} color="#202938">
                  {item.value}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={0.5} mt={1}>
                  <ArrowUpward sx={{ fontSize: 15, color: '#16845B' }} />
                  <Typography variant="caption" color="#16845B" fontWeight={600}>
                    {item.change}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    vs last month
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Lower Section */}
      <Grid container spacing={2.5} mt={0.2}>
        <Grid item xs={12} lg={8}>
          <Card elevation={0} sx={{ border: '1px solid #E8EAED', borderRadius: 2.5 }}>
            <CardContent sx={{ p: 2.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box>
                  <Typography fontWeight={700}>Recent Transactions</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Latest invoice activity
                  </Typography>
                </Box>
                <Button
                  endIcon={<ArrowForward />}
                  sx={{ textTransform: 'none', color: '#16845B' }}
                >
                  View All
                </Button>
              </Stack>

              {transactions.map((transaction) => (
                <Stack
                  key={transaction.id}
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  sx={{
                    py: 2,
                    borderBottom: '1px solid #F0F1F3',
                  }}
                >
                  <Box>
                    <Typography fontWeight={600} variant="body2">
                      {transaction.customer}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {transaction.id} · {transaction.date}
                    </Typography>
                  </Box>

                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Typography fontWeight={600} variant="body2">
                      {transaction.amount}
                    </Typography>
                    <Chip
                      label={transaction.status}
                      size="small"
                      color={
                        transaction.status === 'Paid'
                          ? 'success'
                          : transaction.status === 'Pending'
                          ? 'warning'
                          : 'error'
                      }
                      variant="outlined"
                    />
                  </Stack>
                </Stack>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card elevation={0} sx={{ border: '1px solid #E8EAED', borderRadius: 2.5 }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography fontWeight={700} mb={0.5}>
                Quick Actions
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Commonly used operations
              </Typography>

              <Stack spacing={1.5} mt={3}>
                {['Add New Customer', 'Add New Product', 'Create Sales Order', 'View Reports'].map(
                  (action) => (
                    <Button
                      key={action}
                      variant="outlined"
                      fullWidth
                      sx={{
                        justifyContent: 'space-between',
                        textTransform: 'none',
                        color: '#344054',
                        borderColor: '#E5E7EB',
                        py: 1.2,
                        '&:hover': {
                          borderColor: '#16845B',
                          color: '#16845B',
                        },
                      }}
                    >
                      {action}
                      <ArrowForward sx={{ fontSize: 17 }} />
                    </Button>
                  )
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;
