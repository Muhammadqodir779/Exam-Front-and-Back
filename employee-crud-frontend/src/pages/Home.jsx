import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(120deg, #bbdefb 0%, #90caf9 50%, #64b5f6 100%)",
        color: "#0d47a1",
        textAlign: "center",
        px: 2,
      }}
    >
      <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
        Welcome to Bakery Admin Panel
      </Typography>
      <Typography variant="h6" sx={{ mb: 4, maxWidth: 600 }}>
        Manage employees, departments, products, customers, suppliers, and
        orders — all from one dashboard.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        size="large"
        component={Link}
        to="/employees"
      >
        Get Started
      </Button>
    </Box>
  );
};

export default Home;
