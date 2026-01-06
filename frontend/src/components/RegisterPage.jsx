import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Data:", formData);
    // Add your API call here
  };

  return (
    <Box
      sx={{
        px: 10,
        py: 6,
        bgcolor: "#f7f7f7",
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Breadcrumb */}
      <Typography sx={{ mb: 3, color: "gray" }}>
        <span
          style={{
            cursor: "pointer",
            textDecoration: "none",
            color: "#0a3d35",
          }}
          onClick={() => navigate("/")}
        >
          HOME
        </span>{" "}
        | CREATE ACCOUNT
      </Typography>

      {/* Page Title */}
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mb: 4, color: "#333", textAlign: "center" }}
      >
        MY ACCOUNT
      </Typography>

      {/* Flex container for two boxes */}
      <Box
        sx={{
          display: "flex",
          gap: 4,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {/* Left Box - Register Form */}
        <Box
          sx={{
            bgcolor: "#fff",
            p: 4,
            borderRadius: 2,
            boxShadow: 1,
            width: "400px",
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            REGISTER
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              name="firstName"
              label="First Name"
              variant="outlined"
              sx={{ mb: 2 }}
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              name="lastName"
              label="Last Name"
              variant="outlined"
              sx={{ mb: 2 }}
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              name="email"
              label="Email"
              variant="outlined"
              sx={{ mb: 2 }}
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              name="password"
              label="Password"
              type="password"
              variant="outlined"
              sx={{ mb: 2 }}
              value={formData.password}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              variant="outlined"
              sx={{ mb: 2 }}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                bgcolor: "#0a3d35",
                "&:hover": { bgcolor: "#0c463d" },
                width: "100%",
                py: 1,
                fontWeight: "bold",
                mb: 1,
              }}
            >
              CREATE ACCOUNT
            </Button>
          </Box>
        </Box>

        {/* Right Box - Already have account */}
        <Box
          sx={{
            bgcolor: "#fff",
            p: 4,
            borderRadius: 2,
            boxShadow: 1,
            width: "400px",
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            ALREADY REGISTERED?
          </Typography>
          <Typography sx={{ mb: 3, color: "gray" }}>
            If you already have an account, please login to access your orders
            and profile information.
          </Typography>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#0a3d35",
              "&:hover": { bgcolor: "#0c463d" },
              width: "100%",
              py: 1,
              fontWeight: "bold",
            }}
            onClick={() => navigate("/account/login")}
          >
            SIGN IN
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
