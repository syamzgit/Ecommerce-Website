import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [forgot, setForgot] = useState(false);
  const navigate = useNavigate();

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
        >
          HOME
        </span>{" "}
        | ACCOUNT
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
        }}
      >
        {/* Left Box */}
        <Box
          sx={{
            bgcolor: "#fff",
            p: 4,
            borderRadius: 2,
            boxShadow: 1,
            width: "400px",
          }}
        >
          {!forgot ? (
            <>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                LOGIN
              </Typography>
              <TextField
                fullWidth
                label="Email"
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <Button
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
                SIGN IN
              </Button>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "right",
                  mt: 1,
                  color: "gray",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
                onClick={() => setForgot(true)}
              >
                Forgot your password?
              </Typography>
            </>
          ) : (
            <>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                Reset your password
              </Typography>
              <Typography sx={{ mb: 2, color: "gray" }}>
                We will send you an email to reset your password.
              </Typography>
              <TextField
                fullWidth
                label="Email"
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <Button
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
                SUBMIT
              </Button>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "right",
                  mt: 1,
                  color: "gray",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
                onClick={() => setForgot(false)}
              >
                Cancel
              </Typography>
            </>
          )}
        </Box>

        {/* Right Box */}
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
            NEW CUSTOMER?
          </Typography>
          <Typography sx={{ mb: 3, color: "gray" }}>
            Registering for this site allows you to access your order status and
            history. We’ll get a new account set up for you in no time.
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
            onClick={() => navigate("/account/register")}
          >
            CREATE AN ACCOUNT
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
