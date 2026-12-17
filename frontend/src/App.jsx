
import { Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Login from './pages/Login';
import ProtectedRoute from './utils/ProtectedRoute';





function Products() {
  return <h1>Product Management</h1>;
}

function Sales() {
  return <h1>Sales Management</h1>;
}

function Purchases() {
  return <h1>Purchase Management</h1>;
}

function Inventory() {
  return <h1>Inventory Management</h1>;
}

function Suppliers() {
  return <h1>Supplier Management</h1>;
}

function Reports() {
  return <h1>Reports</h1>;
}

function Settings() {
  return <h1>Settings</h1>;
}

function App() {
  return (
    <Routes>
     <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute>
      <MainLayout />
    </ProtectedRoute>}>
      
      
        
        <Route path="/products" element={<Products />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customers" element={<Customers />} />
       
      </Route>

      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}

export default App;
