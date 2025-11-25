import React from "react";
import { Link, Outlet } from "react-router-dom";
import {
  Box,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import ApartmentIcon from "@mui/icons-material/Apartment";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AssignmentIcon from "@mui/icons-material/Assignment";

const menuItems = [
  { text: "Employees", path: "/employees", icon: <WorkIcon /> },
  { text: "Departments", path: "/departments", icon: <ApartmentIcon /> },
  { text: "Products", path: "/products", icon: <ShoppingCartIcon /> },
  { text: "Customers", path: "/customers", icon: <PeopleIcon /> },
  { text: "Suppliers", path: "/suppliers", icon: <LocalShippingIcon /> },
  { text: "Orders", path: "/orders", icon: <AssignmentIcon /> },
];

const SidebarLayout = () => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            background: "linear-gradient(180deg, #1565c0, #0d47a1)",
            color: "white",
          },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            py: 3,
            fontWeight: "bold",
            borderBottom: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          Bakery Admin
        </Typography>

        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton component={Link} to={item.path}>
                {item.icon}
                <ListItemText
                  primary={item.text}
                  sx={{ ml: 2, color: "white" }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          background:
            "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%)",
          minHeight: "100vh",
        }}
      >
        {/* Outlet — bu yerda sahifalar yuklanadi */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default SidebarLayout;
