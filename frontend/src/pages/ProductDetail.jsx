import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Select,
  MenuItem,
  Button,
  IconButton,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useLocation } from "react-router-dom";

const ProductDetail = () => {
  const location = useLocation();
  const { product } = location.state || {};

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product?.size);
  const [mainImage, setMainImage] = useState(product?.image || "");

  const [zoomStyle, setZoomStyle] = useState({});

  const allSizes = ["S", "M", "L", "XL"];

  if (!product) {
    return (
      <Typography sx={{ p: 4, textAlign: "center" }}>
        Product not found. Please go back to the collection page.
      </Typography>
    );
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: "scale(1)", transformOrigin: "center" });
  };

  return (
    <Box sx={{ p: { xs: 2, md: 6 }, bgcolor: "#fafafa" }}>
      <Grid container spacing={4}>
        {/* Left Section – Images */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            {/* Thumbnails Column */}
            <Grid
              item
              xs={2.5}
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
                alignItems: "center",
              }}
            >
              {[product.image, product.image, product.image].map(
                (img, index) => (
                  <Box
                    key={index}
                    component="img"
                    src={img}
                    alt={`thumbnail-${index}`}
                    onClick={() => setMainImage(img)}
                    sx={{
                      width: "80px",
                      height: "100px",
                      objectFit: "cover",
                      transition: "0.3s",
                      "&:hover": { transform: "scale(1.05)" },
                      cursor: "pointer",
                    }}
                  />
                )
              )}
            </Grid>

            {/* Main Image with Hover Zoom */}
            <Grid item xs={9.5} sx={{ overflow: "hidden" }}>
              <Box
                component="img"
                src={mainImage}
                alt={product.name}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                sx={{
                  width: "100%",
                  height: "550px",
                  objectFit: "cover",
                  transition: "transform 0.2s ease",
                  cursor: "zoom-in",
                  ...zoomStyle,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        {/* Right Section – Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" fontWeight="bold">
            {product.name}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 1 }}>
            Handpicked by Swap Fashions
          </Typography>
          <Typography
            variant="h6"
            sx={{ mt: 1, display: "flex", alignItems: "center" }}
          >
            <Typography component="span" color="#003B33" fontWeight={600}>
              ₹{product.price.toLocaleString()}
            </Typography>
            <Typography
              component="span"
              sx={{
                textDecoration: "line-through",
                ml: 1,
                color: "gray",
                fontSize: 16,
              }}
            >
              ₹{product.oldPrice.toLocaleString()}
            </Typography>
            <Typography
              component="span"
              color="green"
              sx={{ ml: 1, fontWeight: 600 }}
            >
              {Math.round(
                ((product.oldPrice - product.price) / product.oldPrice) * 100
              )}
              % OFF
            </Typography>
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Size:
          </Typography>
          <Select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            sx={{ minWidth: 120, mb: 2 }}
          >
            {allSizes.map((size) => (
              <MenuItem
                key={size}
                value={size}
                disabled={size !== product.size} // Optional: disable unavailable sizes
              >
                {size}
              </MenuItem>
            ))}
          </Select>

          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <IconButton onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <RemoveIcon />
            </IconButton>
            <Typography variant="body1" sx={{ mx: 2 }}>
              {quantity}
            </Typography>
            <IconButton onClick={() => setQuantity(quantity + 1)}>
              <AddIcon />
            </IconButton>
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#003B33",
              "&:hover": { backgroundColor: "#004c3a" },
              mb: 2,
              width: "100%",
              height: 48,
            }}
          >
            BUY IT NOW
          </Button>
          <Button
            variant="outlined"
            sx={{
              width: "100%",
              height: 48,
              borderColor: "#003B33",
              color: "#003B33",
              "&:hover": { backgroundColor: "#003B33", color: "#fff" },
            }}
          >
            ADD TO CART
          </Button>

          <Typography variant="body2" sx={{ mt: 3, color: "gray" }}>
            Estimated delivery:{" "}
            <strong>Friday 17 October - Monday 20 October</strong>
          </Typography>
          <Typography
            variant="caption"
            sx={{ mt: 2, display: "block", color: "gray" }}
          >
            Disclaimer: Swap Fashions is not affiliated with "{product.name}".
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductDetail;
