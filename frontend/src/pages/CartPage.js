import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Paper,
  Grid,
  IconButton,
  Divider,
  Badge,
} from "@mui/material";
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  ShoppingBag as ShoppingBagIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
//import Header from "./components/Header"; // Import your header component

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "8 Seconds Black Shirt",
      size: "2XL",
      price: 1299.0,
      quantity: 1,
      originalPrice: 3000.0, // For savings calculation
    },
  ]);

  const [specialInstructions, setSpecialInstructions] = useState("");

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalSavings = cartItems.reduce(
    (sum, item) => sum + (item.originalPrice - item.price) * item.quantity,
    0
  );

  const cartItemsCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Header with white cart icon */}
      {/* <Header cartItemsCount={cartItemsCount} /> */}

      {/* Cart Content */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{ textAlign: "center", mb: 4, fontWeight: "bold" }}
        >
          YOUR CART
        </Typography>

        <Grid container spacing={4}>
          {/* Cart Items Section */}
          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                border: "1px solid #e0e0e0",
                backgroundColor: "white",
              }}
            >
              {/* Table Header */}
              <Grid
                container
                sx={{
                  py: 2,
                  borderBottom: "1px solid #e0e0e0",
                  fontWeight: "bold",
                  display: { xs: "none", md: "flex" },
                }}
              >
                <Grid item xs={5}>
                  <Typography variant="subtitle1">PRODUCT</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">PRICE</Typography>
                </Grid>
                <Grid item xs={2}>
                  <Typography variant="subtitle1">QUANTITY</Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography variant="subtitle1">TOTAL</Typography>
                </Grid>
              </Grid>

              {/* Cart Items */}
              {cartItems.map((item) => (
                <Box key={item.id}>
                  <Grid container alignItems="center" sx={{ py: 3 }}>
                    {/* Product Info */}
                    <Grid item xs={12} md={5}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            width: 80,
                            height: 80,
                            backgroundColor: "#f0f0f0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 1,
                          }}
                        >
                          <Typography variant="body2" color="textSecondary">
                            IMG
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {item.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            Size: {item.size}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ display: { md: "none" }, fontWeight: "bold" }}
                          >
                            Rs. {item.price.toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Price - Hidden on mobile */}
                    <Grid
                      item
                      xs={2}
                      sx={{ display: { xs: "none", md: "block" } }}
                    >
                      <Typography variant="body1">
                        Rs. {item.price.toFixed(2)}
                      </Typography>
                    </Grid>

                    {/* Quantity */}
                    <Grid item xs={6} md={2}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <IconButton
                          size="small"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          sx={{ border: "1px solid #e0e0e0" }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography
                          sx={{ mx: 1, minWidth: "20px", textAlign: "center" }}
                        >
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          sx={{ border: "1px solid #e0e0e0" }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Grid>

                    {/* Total and Remove */}
                    <Grid item xs={6} md={3}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: {
                            xs: "flex-end",
                            md: "space-between",
                          },
                          gap: 1,
                        }}
                      >
                        <Typography variant="body1" fontWeight="bold">
                          Rs. {(item.price * item.quantity).toFixed(2)}
                        </Typography>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <IconButton
                            size="small"
                            onClick={() => removeItem(item.id)}
                            color="error"
                          >
                            <DeleteIcon />
                          </IconButton>
                          <Typography
                            variant="body2"
                            color="error"
                            sx={{ display: { xs: "none", md: "block" } }}
                          >
                            Remove
                          </Typography>
                        </Box>
                      </Box>
                      <Typography
                        variant="body2"
                        color="error"
                        sx={{
                          display: { xs: "block", md: "none" },
                          textAlign: "right",
                          mt: 1,
                        }}
                      >
                        Remove
                      </Typography>
                    </Grid>
                  </Grid>
                  <Divider />
                </Box>
              ))}

              {/* Special Instructions */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  SPECIAL INSTRUCTIONS FOR SELLER
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="Special instructions for seller"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  variant="outlined"
                />
              </Box>
            </Paper>
          </Grid>

          {/* Order Summary Section */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                border: "1px solid #e0e0e0",
                backgroundColor: "white",
                position: "sticky",
                top: 20,
              }}
            >
              <Typography variant="h6" gutterBottom fontWeight="bold">
                ORDER SUMMARY
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography>SUBTOTAL</Typography>
                  <Typography fontWeight="bold">
                    RS. {subtotal.toFixed(2)}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography color="success.main">You're saving:</Typography>
                  <Typography color="success.main" fontWeight="bold">
                    Rs. {totalSavings.toFixed(2)}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ mt: 2, fontStyle: "italic" }}
                >
                  Tax included and shipping calculated at checkout
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Coupon Section */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                  ADD A COUPON
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Coupon code"
                  variant="outlined"
                  size="small"
                  sx={{ mb: 1 }}
                />
                <Typography variant="body2" color="textSecondary">
                  COUPON code will work on checkout page
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Action Buttons */}
              <Button
                fullWidth
                variant="contained"
                sx={{
                  py: 1.5,
                  mb: 2,
                  backgroundColor: "black",
                  color: "white",
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#333",
                  },
                }}
                onClick={() => navigate("/checkout")}
              >
                PROCEED TO CHECKOUT
              </Button>

              <Button
                fullWidth
                variant="outlined"
                sx={{
                  py: 1.5,
                  borderColor: "black",
                  color: "black",
                  fontWeight: "bold",
                  "&:hover": {
                    borderColor: "#333",
                    backgroundColor: "rgba(0,0,0,0.04)",
                  },
                }}
                onClick={() => navigate("/")}
              >
                CONTINUE SHOPPING
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CartPage;
