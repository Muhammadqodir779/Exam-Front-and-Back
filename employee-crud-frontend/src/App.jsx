import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Products from './pages/Products';
import Customers from './pages/Customers';
import Suppliers from './pages/Suppliers';
import Orders from './pages/Orders';
import SidebarLayout from "./layout/SidebarLayout"; // 🔹 yangi layout
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Home sahifasi sidebar’siz */}
        <Route path="/" element={<Home />} />

        {/* SidebarLayout ichida ishlaydigan CRUD sahifalar */}
        <Route element={<SidebarLayout />}>
          <Route path="/employees" element={<Employees />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/products" element={<Products />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/orders" element={<Orders />} />
          {/* keyinchalik product, customer, supplier, order ham shu joyga qo‘shiladi */}
        </Route>
      </Routes>
      <ToastContainer position="top-right" />
    </Router>
  );
};

export default App;
